/// <reference types="vite/client" />
// Tela do mapa de situação dentro do LS Projetos: monta a marcação, o estado, o painel, a prévia e o arrasto
// na primeira vez que a tela abre. O kit carrega este arquivo só quando a pessoa escolhe o mapa na entrada.
import type { Buscar, Indice } from '../nucleo/base.ts';
import { ligarAnimacao } from './animacao.ts';
import { ligarArrasto, FATOR_ZOOM } from './arrasto.ts';
import { caixaDoDetalheNaTela, criarEstado, type Estado } from './estado.ts';
import { ligarGavetas } from './gavetas.ts';
import { idMapa, MARCACAO_MAPA } from './marcacao.ts';
import { montarPainel } from './painel.ts';
import { criarPonte, type TelaDoMapa, type WorkerLike } from './ponte.ts';
import { desenharEscolha, desenharSvg } from './previa.ts';
import './estilo.css';

// só os arquivos de base/ do próprio site; o KML nunca sai do navegador
const buscar: Buscar = async (caminho) => {
  const r = await fetch(new URL(`base/${caminho}`, new URL(import.meta.env.BASE_URL, location.origin)));
  if (!r.ok) throw new Error(`${caminho}: ${r.status}`);
  return r.json();
};

let voltar: () => void = () => {};

// o cálculo roda num Web Worker (a página não congela); sem Worker (navegador antigo, testes) roda na página
function criarCalculo(): TelaDoMapa {
  if (typeof Worker === 'undefined') return criarEstado(buscar);
  try {
    const w = new Worker(new URL('./trabalhador-mapa.ts', import.meta.url), { type: 'module' });
    return criarPonte(w as unknown as WorkerLike);
  } catch {
    return criarEstado(buscar);
  }
}

function montar(raiz: HTMLElement): void {
  raiz.innerHTML = MARCACAO_MAPA;
  raiz.querySelector<HTMLButtonElement>('.logo')!.addEventListener('click', () => voltar());
  const $ = (id: string) => document.getElementById(idMapa(id))!;
  const estado = criarCalculo();
  const palco = $('palco');
  const vista = ligarArrasto(palco, estado);
  const gavetas = ligarGavetas($('doca'));
  const painel = montarPainel(estado, vista, FATOR_ZOOM, raiz, gavetas.fechar);

  // movimento: cartão das etapas, traço ao abrir e fio nos ajustes (sem movimento se a pessoa pediu menos)
  const menosMovimento = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animacao = ligarAnimacao(raiz, menosMovimento);
  estado.aoEtapa((x) => animacao.etapa(x));

  // a prévia só é refeita quando muda o que ela mostra; devolve o SVG novo quando trocou
  let mostrado: unknown = null;
  function mostrarPrevia(e: Estado): SVGSVGElement | null {
    palco.classList.toggle('ocupado', e.ocupado);
    const fonte = e.desenho ?? (e.arquivo && !e.obra ? e.candidatos : null);
    if (fonte === mostrado) return null;
    mostrado = fonte;
    let svg: SVGSVGElement | null = null;
    if (e.desenho) {
      svg = desenharSvg(e.desenho);
      svg.classList.add('desenho');
      svg.setAttribute('aria-label', 'Prévia do mapa de situação');
    } else if (e.arquivo && !e.obra) {
      svg = desenharEscolha(e.arquivo, e.candidatos, (p) => void estado.escolherObra(p));
      svg.classList.add('escolha');
      svg.setAttribute('aria-label', 'Rota do arquivo: escolha o ponto da obra');
    }
    // a proporção da prancha vem do quadro (o painel põe); o "Solte o KMZ aqui" fica por baixo do palco
    if (svg) {
      svg.setAttribute('role', 'img');
      palco.replaceChildren(svg);
    } else palco.replaceChildren();
    return svg;
  }

  let arquivoAberto: Estado['arquivo'] = null;
  let automaticaAntes = false;

  estado.aoMudar((e) => {
    // arquivo novo: as gavetas abertas eram do anterior
    // (na rota automática o arquivo muda a cada escolha da gaveta Rota: ela fica aberta)
    if (e.arquivo !== arquivoAberto) {
      if (!e.automatica || !automaticaAntes) gavetas.fechar();
      arquivoAberto = e.arquivo;
    }
    automaticaAntes = e.automatica !== null;
    painel.mostrar(e);
    const svgNovo = mostrarPrevia(e);
    animacao.mudou({ ocupado: e.ocupado, aviso: e.aviso, desenho: e.desenho, detalhe: caixaDoDetalheNaTela(e) }, svgNovo);
  });
  painel.mostrar(estado.ler());

  // data da base no cabeçalho e no rodapé
  void (async () => {
    try {
      const indice = (await buscar('indice.json')) as Indice;
      const data = indice.data.split('-').reverse().join('/');
      $('base-data').textContent = `Base do Ceará de ${data}`;
      $('credito-data').textContent = `Base de ${data}.`;
    } catch {
      // sem a data: o aviso de carga aparece quando abrir um arquivo
    }
  })();
}

/** Mostra a tela do mapa em `raiz` (monta só na primeira vez). `aoVoltar`: o logo da barra foi clicado. */
export function abrirTelaMapa(raiz: HTMLElement, aoVoltar: () => void): void {
  voltar = aoVoltar;
  if (raiz.dataset.montada !== 'sim') {
    montar(raiz);
    raiz.dataset.montada = 'sim';
  }
  raiz.hidden = false;
  // foco no botão de abrir arquivo que estiver à vista: Escolher arquivo (prancha vazia) ou Trocar (topo)
  const comArquivo = raiz.classList.contains('m-com-arquivo');
  raiz.querySelector<HTMLButtonElement>(`#${idMapa(comArquivo ? 'abrir' : 'escolher')}`)?.focus();
}
