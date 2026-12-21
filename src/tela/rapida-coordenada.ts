// Ferramenta rápida do Início: linhas de Ponto, E e N (UTM), baixa um KML que abre no lugar certo no Google Earth.
// Nada sai do computador e nada é guardado.
import { camposDeColagem, kmlDeCoordenadas, lerCampos, lerCoordenadas, nomeArquivoKml, type Campos } from '../nucleo/coordenadas.ts';
import { h } from './painel.ts';

function baixarArquivo(nome: string, texto: string): void {
  const url = URL.createObjectURL(new Blob([texto], { type: 'application/vnd.google-earth.kml+xml' }));
  const a = h('a', { href: url, download: nome });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const vazia = (): Campos => ({ nome: '', e: '', n: '' });

export function criarCoordenada(baixar: (nome: string, texto: string) => void = baixarArquivo): HTMLElement {
  let campos: Campos[] = [vazia()];
  const lista = h('div', { class: 'linhas-coord' });
  const situacao = h('p', { class: 'situacao-coord', role: 'status' }, 'Nenhum ponto lido.');
  const erros = h('ul', { class: 'erros-coord' });
  const botao = h('button', { type: 'button', class: 'botao-coord', disabled: true }, 'Baixar KML');
  const mais = h('button', { type: 'button', class: 'mais-coord' }, '+ Adicionar ponto');

  let lidos = lerCampos(campos);
  // a contagem diz também quantas linhas ficaram fora, para ninguém achar que o arquivo tem todos os pontos
  function contagem(): string {
    const n = lidos.pontos.length;
    const k = lidos.erros.length;
    const pts = n === 0 ? 'Nenhum ponto lido.' : n === 1 ? '1 ponto lido.' : `${n} pontos lidos.`;
    const fora = k === 0 ? '' : k === 1 ? ' 1 linha com problema ficou fora do arquivo (veja abaixo).' : ` ${k} linhas com problema ficaram fora do arquivo (veja abaixo).`;
    return pts + fora;
  }
  function atualizar(): void {
    lidos = lerCampos(campos);
    situacao.textContent = contagem();
    erros.replaceChildren(...lidos.erros.map((e) => h('li', {}, `Linha ${e.linha}: ${e.motivo}`)));
    botao.disabled = lidos.pontos.length === 0;
    const comErro = new Set(lidos.erros.map((e) => e.linha));
    [...lista.children].forEach((linha, i) => {
      for (const cls of ['c-e', 'c-n']) {
        const input = linha.querySelector(`.${cls}`)!;
        if (comErro.has(i + 1)) input.setAttribute('aria-invalid', 'true');
        else input.removeAttribute('aria-invalid');
      }
    });
  }

  function colar(i: number, ev: Event): void {
    // célula do Excel vem com enter no fim: sem o trim, um número só ia parar no campo E de uma linha nova
    const texto = ((ev as ClipboardEvent).clipboardData?.getData('text') ?? '').trim();
    if (!(/[\n\t]/.test(texto) || lerCoordenadas(texto).pontos.length >= 1)) return;
    ev.preventDefault();
    const novas = camposDeColagem(texto);
    if (novas.length === 0) return;
    // colou só E e N numa linha que já tinha o nome: o nome fica
    if (!novas[0].nome && campos[i].nome.trim()) novas[0] = { ...novas[0], nome: campos[i].nome };
    campos.splice(i, 1, ...novas);
    desenhar();
  }

  function linha(c: Campos, i: number): HTMLElement {
    const entrada = (cls: 'c-nome' | 'c-e' | 'c-n', chave: keyof Campos, rotulo: string, ph: string, decimal: boolean) => {
      const input = h('input', {
        type: 'text', class: cls, 'aria-label': `${rotulo} da linha ${i + 1}`, placeholder: ph,
        spellcheck: 'false', autocomplete: 'off', inputmode: decimal ? 'decimal' : undefined, value: c[chave],
      });
      input.addEventListener('input', () => { c[chave] = input.value; atualizar(); });
      input.addEventListener('paste', (ev) => colar(campos.indexOf(c), ev));
      return input;
    };
    const tira = h('button', { type: 'button', class: 'tira-coord', 'aria-label': `Tirar a linha ${i + 1}`, hidden: campos.length === 1 }, '✕');
    tira.addEventListener('click', () => {
      campos.splice(campos.indexOf(c), 1);
      if (campos.length === 0) campos.push(vazia());
      desenhar();
    });
    return h('div', { class: 'linha-coord' },
      entrada('c-nome', 'nome', 'Ponto', 'P33', false),
      entrada('c-e', 'e', 'E', '552245,74', true),
      entrada('c-n', 'n', 'N', '9588543,22', true),
      tira);
  }
  function desenhar(): void {
    lista.replaceChildren(...campos.map(linha));
    atualizar();
  }

  mais.addEventListener('click', () => {
    campos.push(vazia());
    desenhar();
    (lista.lastElementChild!.querySelector('.c-nome') as HTMLInputElement).focus();
  });
  botao.addEventListener('click', () => {
    if (lidos.pontos.length === 0) return;
    baixar(nomeArquivoKml(lidos.pontos), kmlDeCoordenadas(lidos.pontos));
    situacao.textContent = `${contagem()} Baixado: dê dois cliques no arquivo para abrir no Google Earth.`;
  });

  desenhar();
  return h('div', { class: 'ferr-rapida', 'data-rapida': 'coordenada' },
    h('h3', {}, 'Coordenada → Google Earth'),
    h('p', { class: 'ajuda-coord' }, 'Um ponto por linha, em UTM SIRGAS 2000, fuso 24 Sul. Pode colar várias linhas do Excel ou o ID do AutoCAD no primeiro campo.'),
    h('div', { class: 'cab-coord', 'aria-hidden': 'true' }, h('span', {}, 'Ponto'), h('span', {}, 'E'), h('span', {}, 'N')),
    lista,
    mais,
    h('div', { class: 'rodape-coord' }, situacao, botao),
    erros);
}
