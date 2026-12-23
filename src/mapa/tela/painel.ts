// topo, gavetas, faixa de aviso e Baixar: liga os controles ao estado e mostra o estado
import { paraDxf, nomeDoArquivo } from '../nucleo/dxf.ts';
import { MEDIDAS } from '../nucleo/medidas.ts';
import { lerLocalDaObra } from '../nucleo/coordenada.ts';
import { textoCoordenada } from '../nucleo/obra.ts';
import { RETA_AVISA } from '../nucleo/rota-automatica.ts';
import type { Canto, Pt } from '../nucleo/tipos.ts';
import type { Estado } from './estado.ts';
import { ERRO_CALCULO, type TelaDoMapa } from './ponte.ts';
import { idMapa } from './marcacao.ts';

// os elementos da tela do mapa têm ids "mapa-" (o kit usa os mesmos nomes)
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(idMapa(id)) as T;
const decimal = (v: number) => String(Number(v.toFixed(2))).replace('.', ',');
const mesmoPonto = (a: Pt | null, b: Pt) => a !== null && a[0] === b[0] && a[1] === b[1];

// raiz: a tela do mapa; soltar arquivo só vale dentro dela
export function montarPainel(estado: TelaDoMapa, vista: { aproximar(fator: number): void; marcarPonto(f: ((p: Pt) => void) | null): void }, fatorZoom: number, raiz: HTMLElement, fecharGavetas: () => void = () => {}) {
  const entrada = $<HTMLInputElement>('entrada');
  const largura = $<HTMLInputElement>('largura');
  const altura = $<HTMLInputElement>('altura');
  let nomeArquivo = '';

  async function abrir(f: File) {
    await estado.abrirArquivo(new Uint8Array(await f.arrayBuffer()));
    if (estado.ler().aviso === null) nomeArquivo = f.name;
    mostrar(estado.ler());
  }

  // arquivo: Escolher arquivo (prancha vazia), Trocar (topo) ou soltar em qualquer lugar da tela do mapa
  $('escolher').addEventListener('click', () => entrada.click());
  $('abrir').addEventListener('click', () => entrada.click());
  entrada.addEventListener('change', () => {
    const f = entrada.files?.[0];
    entrada.value = '';
    if (f) void abrir(f);
  });
  raiz.addEventListener('dragover', (ev) => {
    ev.preventDefault();
    raiz.classList.add('soltando');
  });
  raiz.addEventListener('dragleave', (ev) => {
    if (ev.relatedTarget === null || !raiz.contains(ev.relatedTarget as Node)) raiz.classList.remove('soltando');
  });
  raiz.addEventListener('drop', (ev) => {
    ev.preventDefault();
    raiz.classList.remove('soltando');
    const f = ev.dataTransfer?.files[0];
    if (f) void abrir(f);
  });

  // só a coordenada: na prancha vazia e na gaveta Rota
  for (const id of ['coord', 'coord2']) {
    const campo = $<HTMLInputElement>(id);
    const erro = $(`${id}-erro`);
    const errar = (texto: string) => {
      erro.textContent = texto;
      if (texto) campo.setAttribute('aria-invalid', 'true');
      else campo.removeAttribute('aria-invalid');
    };
    campo.addEventListener('input', () => errar(''));
    $(`${id}-form`).addEventListener('submit', (ev) => {
      ev.preventDefault();
      const r = lerLocalDaObra(campo.value);
      if ('erro' in r) {
        errar(r.erro);
        campo.focus();
        return;
      }
      errar('');
      marcando(false);
      void estado.abrirCoordenada(r.ponto);
    });
  }

  // passar por outra estrada: o próximo clique no mapa diz por onde
  function marcando(sim: boolean) {
    $('rota-dica').hidden = !sim;
    vista.marcarPonto(sim ? (p) => {
      marcando(false);
      void estado.passarPor(p);
    } : null);
    mostrarFaixa();
  }
  $('rota-passar').addEventListener('click', () => {
    marcando(true);
    fecharGavetas();
  });
  $('rota-cancelar').addEventListener('click', () => marcando(false));
  $('rota-limpar').addEventListener('click', () => void estado.limparPassagens());
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && !$('rota-dica').hidden) marcando(false);
  });
  const mostrarFaixa = () => {
    $('faixa').hidden = $('aviso').hidden && $('det-sugestao').hidden && $('rota-dica').hidden;
  };

  // ficha da obra no topo: abre a lista dos pontos do arquivo
  const ficha = $<HTMLButtonElement>('obra-ficha');
  const caixa = $('obra-lista-caixa');
  function listaAberta(aberta: boolean) {
    caixa.hidden = !aberta;
    ficha.setAttribute('aria-expanded', String(aberta));
  }
  ficha.addEventListener('click', () => listaAberta(caixa.hidden !== false));
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && !caixa.hidden) {
      listaAberta(false);
      ficha.focus();
    }
  });
  document.addEventListener('pointerdown', (ev) => {
    if (!caixa.hidden && !ficha.parentElement!.contains(ev.target as Node)) listaAberta(false);
  });

  // área
  for (const [id, f] of [['afastar', 1 / fatorZoom], ['aproximar', fatorZoom]] as const) {
    $(id).addEventListener('click', () => vista.aproximar(f));
  }
  $('proposta').addEventListener('click', () => void estado.propostaArea());
  // a área e o quadro de quando o pedido for atendido (pode haver cálculo na fila): o estado resolve
  $('centralizar').addEventListener('click', () => void estado.centralizarNaObra());
  $('desfazer').addEventListener('click', () => estado.desfazerAjustes());

  // quadro: só aceita medida que deixa área útil para o mapa
  function lerQuadro() {
    const w = Number(largura.value.replace(',', '.'));
    const h = Number(altura.value.replace(',', '.'));
    const atual = estado.ler().quadro;
    if (Number.isFinite(w) && Number.isFinite(h) && w > 2 * MEDIDAS.margem + 10 && h > MEDIDAS.margem + MEDIDAS.topo + 10) {
      if (w !== atual.w || h !== atual.h) void estado.mudarQuadro({ w, h });
    } else mostrar(estado.ler());
  }
  largura.addEventListener('change', lerQuadro);
  altura.addEventListener('change', lerQuadro);
  $<HTMLInputElement>('credito').addEventListener('change', (ev) => void estado.mudarCredito((ev.target as HTMLInputElement).checked));

  // detalhe da chegada
  $<HTMLInputElement>('det-ligado').addEventListener('change', (ev) => void estado.ligarDetalhe((ev.target as HTMLInputElement).checked));
  const cantos = [...raiz.querySelectorAll<HTMLButtonElement>(`#${idMapa('det-cantos')} button`)];
  for (const b of cantos) {
    b.addEventListener('click', () => void estado.mudarCanto(b.dataset.canto === 'auto' ? null : (b.dataset.canto as Canto)));
  }
  $('det-afastar').addEventListener('click', () => void estado.aproximarDetalhe(1 / fatorZoom));
  $('det-aproximar').addEventListener('click', () => void estado.aproximarDetalhe(fatorZoom));
  $('det-proposta').addEventListener('click', () => void estado.propostaDetalhe());
  $('det-aceitar').addEventListener('click', () => void estado.aceitarSugestao());
  $('det-recusar').addEventListener('click', () => void estado.recusarSugestao());

  $('baixar').addEventListener('click', () => {
    const { desenho } = estado.ler();
    if (!desenho) return;
    const url = URL.createObjectURL(new Blob([paraDxf(desenho) as Uint8Array<ArrayBuffer>], { type: 'application/dxf' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = nomeDoArquivo(new Date());
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  function mostrarObra(e: Estado) {
    const escolhido = e.candidatos.find((c) => mesmoPonto(e.obra, c.ponto));
    $('obra-nome').textContent = !e.arquivo
      ? 'Sem arquivo'
      : e.obra
        ? (escolhido?.rotulo ?? 'Ponto escolhido')
        : 'Escolha a obra na prévia ou na lista';
    $('obra-coord').textContent = e.obra ? textoCoordenada(e.obra) : '';
    ficha.disabled = e.candidatos.length === 0;
    if (ficha.disabled) listaAberta(false);
    $('obra-lista').replaceChildren(
      ...e.candidatos.map((c) => {
        const li = document.createElement('li');
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-pressed', String(mesmoPonto(e.obra, c.ponto)));
        b.append(c.rotulo);
        const code = document.createElement('code');
        code.textContent = textoCoordenada(c.ponto);
        b.append(code);
        b.addEventListener('click', () => {
          listaAberta(false);
          void estado.escolherObra(c.ponto);
        });
        li.append(b);
        return li;
      }),
    );
  }

  // ficha de liga e desliga; chave: o que identifica a ficha entre uma mostra e outra, para o foco ficar nela
  function fichaLiga(chave: string, texto: string, ligado: boolean, aoMudar: (v: boolean) => void, classe = 'm-ficha', titulo = '') {
    const foco = (document.activeElement as HTMLInputElement | null)?.dataset?.ficha;
    const li = document.createElement('li');
    const label = document.createElement('label');
    label.className = classe;
    if (titulo) label.title = titulo;
    const marca = document.createElement('input');
    marca.type = 'checkbox';
    marca.checked = ligado;
    marca.dataset.ficha = chave;
    marca.addEventListener('change', () => aoMudar(marca.checked));
    const span = document.createElement('span');
    span.textContent = texto;
    label.append(marca, span);
    li.append(label);
    if (chave === foco) queueMicrotask(() => marca.focus());
    return li;
  }

  // uma escolha entre várias (cidade de saída, caminho)
  function fichaEscolha(chave: string, texto: string, escolhida: boolean, aoEscolher: () => void) {
    const foco = (document.activeElement as HTMLElement | null)?.dataset?.ficha;
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'm-ficha';
    b.dataset.ficha = chave;
    b.setAttribute('aria-pressed', String(escolhida));
    b.textContent = texto;
    b.addEventListener('click', () => { if (!escolhida) aoEscolher(); });
    li.append(b);
    if (chave === foco) queueMicrotask(() => b.focus());
    return li;
  }

  const km = (m: number) => `${(m / 1000).toFixed(1).replace('.', ',')} km`;
  function mostrarRota(e: Estado) {
    const a = e.automatica;
    $('rota-auto').hidden = !a;
    $('rota-km').textContent = a ? km(a.rotas[a.rota].metros) : '';
    if (!a) {
      if (!$('rota-dica').hidden) marcando(false);
      return;
    }
    $('rota-partidas').replaceChildren(...a.partidas.map((p) =>
      fichaEscolha(`partida:${p.nome}`, p.nome, p.nome === a.partida, () => void estado.trocarPartida(p.nome))));
    $('rota-opcoes').replaceChildren(...a.rotas.map((r, i) =>
      fichaEscolha(`rota:${i}`, `${i + 1}ª: ${km(r.metros)}`, i === a.rota, () => void estado.trocarRota(i))));
    $('rota-limpar').hidden = a.passagens.length === 0;
  }

  function mostrarFichas(e: Estado) {
    const ligados = new Set(e.ligados);
    const nomes = [...new Set(e.lugaresNaJanela.map((l) => l.nome))];
    $('contagem').textContent = nomes.length ? `${nomes.filter((n) => ligados.has(n)).length}/${nomes.length}` : '';
    $('fichas').replaceChildren(
      ...nomes.map((nome) => {
        const sede = e.lugaresNaJanela.find((l) => l.nome === nome)!.tipo === 'sede';
        return fichaLiga(`lugar:${nome}`, nome, ligados.has(nome), (v) => void estado.ligarLugar(nome, v),
          sede ? 'm-ficha' : 'm-ficha m-distrito', sede ? 'Sede de município' : 'Distrito');
      }),
    );
  }

  function mostrarDetalhe(e: Estado) {
    const d = e.detalhe;
    const ligado = $<HTMLInputElement>('det-ligado');
    ligado.checked = d.ligado;
    ligado.disabled = !d.disponivel;
    $('det-sem').hidden = d.disponivel || !e.obra;
    for (const b of cantos) {
      b.disabled = !d.ligado;
      b.setAttribute('aria-pressed', String(b.dataset.canto === 'auto' ? d.automatico : !d.automatico && b.dataset.canto === d.canto));
    }
    for (const id of ['det-afastar', 'det-aproximar', 'det-proposta']) $<HTMLButtonElement>(id).disabled = !d.ligado;
    const pendente = d.ligado && d.sugestao === 'pendente';
    $('det-sugestao').hidden = !pendente;
    const botao = raiz.querySelector<HTMLElement>('[data-gaveta="detalhe"]')!;
    if (pendente) botao.dataset.pendente = 'sim';
    else delete botao.dataset.pendente;
    const desligadas = new Set(d.viradasDesligadas);
    $('det-viradas-grupo').hidden = !d.ligado || d.viradas.length === 0;
    $('det-viradas').replaceChildren(
      ...d.viradas.map((v) => fichaLiga(`virada:${v.id}`, textoCoordenada(v.ponto), !desligadas.has(v.id), (on) => void estado.ligarVirada(v.id, on))),
    );
    const refsDesligadas = new Set(d.refsDesligadas);
    $('det-refs-grupo').hidden = !d.ligado || d.refs.length === 0;
    $('det-refs').replaceChildren(
      ...d.refs.map((nome) => fichaLiga(`ref:${nome}`, nome, !refsDesligadas.has(nome), (on) => void estado.ligarRef(nome, on))),
    );
  }

  function mostrar(e: Estado) {
    raiz.classList.toggle('m-com-arquivo', e.arquivo !== null);
    $('topo-arquivo').hidden = e.arquivo === null;
    $('arquivo-nome').textContent = e.automatica ? `Rota saindo de ${e.automatica.partida}` : e.arquivo ? nomeArquivo || 'Arquivo aberto' : '';
    mostrarObra(e);
    mostrarRota(e);
    mostrarFichas(e);
    mostrarDetalhe(e);
    if (document.activeElement !== largura) largura.value = decimal(e.quadro.w);
    if (document.activeElement !== altura) altura.value = decimal(e.quadro.h);
    $<HTMLInputElement>('credito').checked = e.credito;

    // a prancha tem a proporção do quadro do desenho que está nela
    const q = e.desenho?.quadro ?? e.quadro;
    $('prancha').style.setProperty('--proporcao', String(q.w / q.h));

    const semArea = !e.janela;
    for (const id of ['afastar', 'aproximar', 'proposta', 'centralizar']) {
      $<HTMLButtonElement>(id).disabled = semArea;
    }
    $('area-km').textContent = e.janela
      ? `${decimal((e.janela.x1 - e.janela.x0) / 1000)} × ${decimal((e.janela.y1 - e.janela.y0) / 1000)} km`
      : '';
    $<HTMLButtonElement>('desfazer').disabled = Object.keys(e.ajustes).length === 0;
    $('doca').hidden = !e.desenho;
    // cálculo parado: o desenho na tela é o de antes do último pedido, não pode sair como DXF
    $<HTMLButtonElement>('baixar').disabled = !e.desenho || e.ocupado || e.aviso === ERRO_CALCULO;

    const aviso = $('aviso');
    const reta = e.automatica && e.automatica.reta > RETA_AVISA
      ? `Não achei estrada nos últimos ${Math.round(e.automatica.reta / 10) * 10} m: a rota termina em linha reta até a obra` : null;
    const avisos = [e.aviso, reta].filter((x) => x !== null);
    aviso.hidden = avisos.length === 0;
    aviso.textContent = avisos.join('. ');
    mostrarFaixa();
  }

  return { mostrar };
}
