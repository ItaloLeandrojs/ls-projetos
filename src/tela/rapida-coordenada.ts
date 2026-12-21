// Ferramenta rápida do Início: cola coordenadas UTM (uma por linha), baixa um KML que abre no lugar certo no Google Earth.
// Nada sai do computador e nada é guardado.
import { kmlDeCoordenadas, lerCoordenadas, nomeArquivoKml } from '../nucleo/coordenadas.ts';
import { h } from './painel.ts';

function baixarArquivo(nome: string, texto: string): void {
  const url = URL.createObjectURL(new Blob([texto], { type: 'application/vnd.google-earth.kml+xml' }));
  const a = h('a', { href: url, download: nome });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function criarCoordenada(baixar: (nome: string, texto: string) => void = baixarArquivo): HTMLElement {
  const caixa = h('textarea', {
    id: 'coord-earth', rows: '4', spellcheck: 'false', autocomplete: 'off',
    placeholder: 'P33  456789,12  9612345,67\nP34  456812,40  9612301,05',
  });
  const situacao = h('p', { class: 'situacao-coord', role: 'status' }, 'Nenhum ponto lido.');
  const erros = h('ul', { class: 'erros-coord' });
  const botao = h('button', { type: 'button', class: 'botao-coord', disabled: true }, 'Baixar KML');

  let lidos = lerCoordenadas('');
  function atualizar(): void {
    lidos = lerCoordenadas(caixa.value);
    const n = lidos.pontos.length;
    situacao.textContent = n === 0 ? 'Nenhum ponto lido.' : n === 1 ? '1 ponto lido.' : `${n} pontos lidos.`;
    erros.replaceChildren(...lidos.erros.map((e) => h('li', {}, `Linha ${e.linha}: ${e.motivo}`)));
    botao.disabled = n === 0;
  }
  caixa.addEventListener('input', atualizar);
  botao.addEventListener('click', () => {
    if (lidos.pontos.length === 0) return;
    baixar(nomeArquivoKml(lidos.pontos), kmlDeCoordenadas(lidos.pontos));
    situacao.textContent += ' Baixado: dê dois cliques no arquivo para abrir no Google Earth.';
  });

  return h('div', { class: 'ferr-rapida', 'data-rapida': 'coordenada' },
    h('h3', {}, 'Coordenada → Google Earth'),
    h('label', { for: 'coord-earth' }, 'Um ponto por linha: nome, E e N (UTM SIRGAS 2000, fuso 24 Sul). Pode colar do Excel ou do ID do AutoCAD.'),
    caixa,
    h('div', { class: 'rodape-coord' }, situacao, botao),
    erros);
}
