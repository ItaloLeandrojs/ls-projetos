// @vitest-environment happy-dom
// Tela do "Orçamento parecido". Notas e desenho inventados (tests/dados/orcamento/).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { decodificarTxt, type Biblioteca, type ArquivoTxt } from '../src/orcamento/biblioteca.ts';
import { fichaDoArquivoDxf } from '../src/orcamento/ficha-dxf.ts';
import type { Ficha } from '../src/orcamento/ficha.ts';
import { lerNota, textoDaNota } from '../src/orcamento/nota.ts';
import { abrirTelaOrcamento, montarTela, type DepsTela } from '../src/orcamento/tela.ts';

const dados = join(process.cwd(), 'tests', 'dados', 'orcamento');
const bytes = (n: string) => new Uint8Array(readFileSync(join(dados, n)));
const txt = (n: string): ArquivoTxt => ({ nome: n, texto: decodificarTxt(bytes(n)) });
const NOTAS = ['bt-retirada.txt', 'bt-simples.txt', 'mt-bt.txt', 'mt-trafo.txt', 'nao-e-nota.txt'].map(txt);
const fichaBT = (): Ficha => fichaDoArquivoDxf(bytes('obra-inventada.dxf'));
const pasta = (arquivos: ArquivoTxt[] = NOTAS) => ({ nome: 'Notas inventadas', arquivos });

let el: HTMLElement;
beforeEach(() => { document.body.innerHTML = '<section id="tela-orcamento"></section>'; el = document.getElementById('tela-orcamento')!; });

function montar(bib: Partial<Biblioteca> = {}, lerDxf: DepsTela['lerDxf'] = async () => fichaBT()) {
  const deps = {
    biblioteca: {
      temPasta: () => true,
      escolherPasta: vi.fn(async () => pasta()),
      pastaLembrada: vi.fn(async () => null),
      lerPastaLembrada: vi.fn(async () => pasta()),
      lerArquivos: vi.fn(async () => NOTAS),
      ...bib,
    } as Biblioteca,
    lerDxf: vi.fn(lerDxf),
    aoVoltar: vi.fn(),
  };
  montarTela(el, deps);
  return deps;
}

const botao = (rotulo: string) => [...el.querySelectorAll('button')].find((b) => b.textContent === rotulo && !b.closest('[hidden]'))!;
const esperar = (f: () => void) => vi.waitFor(f);
const escolher = async () => {
  await esperar(() => expect(botao('Escolher a pasta das notas').getAttribute('aria-disabled')).toBe('false'));
  botao('Escolher a pasta das notas').click();
  await esperar(() => expect(el.textContent).toContain('Pasta: Notas inventadas'));
};
const arquivoDxf = (nome = 'obra.dxf') => new File([bytes('obra-inventada.dxf')], nome);
function soltar(arquivo: File, onde = '.orc-soltar'): Event {
  const ev = new Event('drop', { bubbles: true, cancelable: true });
  Object.defineProperty(ev, 'dataTransfer', { value: { files: [arquivo] } });
  el.querySelector(onde)!.dispatchEvent(ev);
  return ev;
}
const artigos = () => [...el.querySelectorAll('article')];
const nomes = () => artigos().map((a) => a.querySelector('h3')!.textContent);

describe('dados inventados', () => {
  it('o DXF dá ficha BT e a nota BT parecida vem em 1º', async () => {
    expect(fichaBT()).toMatchObject({ classe: 'BT', metrosBT: 80, postesNovos: { '300/9': 2 } });
    montar();
    await escolher();
    soltar(arquivoDxf());
    await esperar(() => expect(nomes()[0]).toBe('bt-simples.txt'));
  });
});

describe('tela do orçamento parecido', () => {
  it('escolher pasta e soltar DXF mostra 3 resultados', async () => {
    montar();
    await escolher();
    soltar(arquivoDxf());
    await esperar(() => expect(artigos()).toHaveLength(3));
    expect(el.textContent).toContain('4 obras');
    expect(el.textContent).toContain('1 arquivo não lido');
    expect(el.querySelector('.orc-naolidos li')!.textContent).toBe('nao-e-nota.txt');
    expect(el.textContent).not.toContain('café');
    const nota = lerNota(txt('bt-simples.txt').texto, 'bt-simples.txt');
    expect(artigos()[0].querySelector('textarea')!.value).toBe(textoDaNota(nota.itens));
    expect(artigos()[0].textContent).toContain('Orçamento 0059000101');
    expect(artigos()[0].textContent).toContain('fase ?');
  });

  it('Ver mais mostra o resto, com a marca de tipo diferente uma vez só', async () => {
    montar();
    await escolher();
    soltar(arquivoDxf());
    await esperar(() => expect(artigos()).toHaveLength(3));
    botao('Ver mais').click();
    expect(artigos()).toHaveLength(4);
    expect(botao('Ver mais')).toBeUndefined();
    expect(artigos()[3].textContent!.match(/tipo diferente/g)).toHaveLength(1);
  });

  it('linhas não entendidas da nota aparecem como texto no resultado', async () => {
    const com = { nome: 'com-sobra.txt', texto: 'ESTRUTURA:\nS1 - 1\n<b>linha solta</b>\noutra sobra\n' };
    montar({ escolherPasta: async () => pasta([com, txt('bt-simples.txt')]) });
    await escolher();
    soltar(arquivoDxf());
    await esperar(() => expect(artigos()).toHaveLength(2));
    const de = (nome: string) => artigos().find((a) => a.querySelector('h3')!.textContent === nome)!;
    expect(de('com-sobra.txt').textContent).toContain('Linhas que não entendi (confira na nota): <b>linha solta</b>; outra sobra');
    expect(de('bt-simples.txt').textContent).not.toContain('Linhas que não entendi');
  });

  it('copiar', async () => {
    const writeText = vi.fn(async () => {});
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    montar();
    await escolher();
    soltar(arquivoDxf());
    await esperar(() => expect(artigos()).toHaveLength(3));
    const nota = artigos()[0].querySelector('.orc-nota')!;
    const texto = nota.querySelector('textarea')!;
    const copiar = nota.querySelector('button')!;
    expect(copiar.textContent).toBe('Copiar tudo');
    const original = texto.value;
    expect(original).toMatch(/^ESTRUTURA:[^]*\n\nMATERIAL:[^]*\n\nMÃO DE OBRA:/);
    texto.value = `${original}\nALTERADO - 2`;
    texto.dispatchEvent(new Event('input'));
    copiar.click();
    expect(writeText).toHaveBeenLastCalledWith(`${original}\nALTERADO - 2`);
    botao('Voltar ao original').click();
    expect(texto.value).toBe(original);
    expect(botao('Voltar ao original')).toBeUndefined();
    writeText.mockRejectedValueOnce(new Error('não'));
    copiar.click();
    await esperar(() => expect(el.textContent).toContain('Não consegui copiar sozinho: selecione o texto e use Ctrl+C.'));
  });

  it('DXF sem rede e sem poste novo: aviso, sem lista; com poste novo, lista', async () => {
    let ficha: Ficha = { ...fichaBT(), classe: 'nenhuma', postesNovos: {} };
    montar({}, async () => ficha);
    await escolher();
    soltar(arquivoDxf());
    await esperar(() => expect(el.textContent).toContain('O DXF não tem rede nova nem poste novo marcado com (1). Confira o desenho.'));
    expect(artigos()).toHaveLength(0);
    ficha = { ...ficha, postesNovos: { '300/9': 2 } };
    soltar(arquivoDxf());
    await esperar(() => expect(artigos()).toHaveLength(3));
    expect(el.textContent).not.toContain('O DXF não tem rede nova');
  });

  it('DXF antes da pasta: pede a pasta e mostra o resultado quando ela chega', async () => {
    const deps = montar();
    soltar(arquivoDxf());
    await esperar(() => expect(el.textContent).toContain('Escolha a pasta das notas no passo 1'));
    await escolher();
    expect(artigos()).toHaveLength(3);
    expect(deps.lerDxf).toHaveBeenCalledTimes(1);
  });

  it('dois DXFs: vale o último', async () => {
    const respostas: ((f: Ficha) => void)[] = [];
    montar({}, () => new Promise<Ficha>((ok) => respostas.push(ok)));
    await escolher();
    soltar(arquivoDxf('primeiro.dxf'));
    await esperar(() => expect(respostas).toHaveLength(1));
    soltar(arquivoDxf('segundo.dxf'));
    await esperar(() => expect(respostas).toHaveLength(2));
    respostas[1](fichaBT());
    await esperar(() => expect(artigos()).toHaveLength(3));
    respostas[0]({ ...fichaBT(), classe: 'nenhuma', postesNovos: {} });
    await new Promise((r) => setTimeout(r, 0));
    expect(artigos()).toHaveLength(3);
  });

  it('erro na leitura do DXF vira alerta', async () => {
    montar({}, async () => { throw new Error('x'); });
    soltar(arquivoDxf());
    await esperar(() => expect([...el.querySelectorAll('[role="alert"]')].map((a) => a.textContent))
      .toContain('Não consegui ler este DXF. Confira se é o DXF do projeto e solte de novo.'));
    expect(el.textContent).not.toContain('Lendo o DXF…');
  });

  it('arquivo solto fora da área não sai da página nem é lido', () => {
    const deps = montar();
    expect(soltar(arquivoDxf(), 'h1').defaultPrevented).toBe(true);
    expect(deps.lerDxf).not.toHaveBeenCalled();
  });

  it('pasta sumiu', async () => {
    montar({ pastaLembrada: async () => ({ nome: 'Antiga' }), lerPastaLembrada: async () => 'sumiu' });
    await esperar(() => expect(el.textContent).toContain('Não consegui abrir a pasta Antiga. Escolha a pasta de novo.'));
    expect(botao('Escolher a pasta das notas')).toBeDefined();
    expect(botao('Ler de novo')).toBeUndefined();
  });

  it('pasta sem licença: dá para escolher ou ler de novo', async () => {
    const ler = vi.fn<Biblioteca['lerPastaLembrada']>().mockResolvedValueOnce('sem-licenca').mockResolvedValue(pasta());
    montar({ pastaLembrada: async () => ({ nome: 'Notas inventadas' }), lerPastaLembrada: ler });
    await esperar(() => expect(el.textContent).toContain('Escolha a pasta de novo.'));
    expect(botao('Escolher a pasta das notas')).toBeDefined();
    botao('Ler de novo').click();
    await esperar(() => expect(el.textContent).toContain('Pasta: Notas inventadas, 4 obras'));
    expect(botao('Trocar pasta')).toBeDefined();
  });

  it('cancelar a escolha não muda nada; outra falha mostra a mensagem', async () => {
    const escolherPasta = vi.fn<Biblioteca['escolherPasta']>()
      .mockRejectedValueOnce(new DOMException('cancelou', 'AbortError'))
      .mockRejectedValueOnce(new Error('falhou'));
    montar({ escolherPasta });
    await esperar(() => expect(botao('Escolher a pasta das notas').getAttribute('aria-disabled')).toBe('false'));
    const antes = el.textContent;
    botao('Escolher a pasta das notas').click();
    botao('Escolher a pasta das notas').click();
    await new Promise((r) => setTimeout(r, 0));
    expect(escolherPasta).toHaveBeenCalledTimes(1);
    expect(el.textContent).toBe(antes);
    botao('Escolher a pasta das notas').click();
    await esperar(() => expect(el.textContent).toContain('Não consegui abrir a pasta. Escolha a pasta de novo.'));
  });

  it('pasta sem nota legível pede outra', async () => {
    montar({ escolherPasta: async () => pasta([txt('nao-e-nota.txt')]) });
    await escolher();
    expect(el.textContent).toContain('Não achei nota com ESTRUTURA');
  });

  it('sem showDirectoryPicker usa o seletor de .txt; montar de novo não duplica; Voltar chama aoVoltar', async () => {
    const deps = montar({ temPasta: () => false });
    montarTela(el, deps);
    expect(el.querySelectorAll('h1')).toHaveLength(1);
    const input = el.querySelector<HTMLInputElement>('input[accept=".txt"]')!;
    expect(input.multiple).toBe(true);
    await esperar(() => expect(input.disabled).toBe(false));
    Object.defineProperty(input, 'files', { value: [new File(['x'], 'a.txt')], configurable: true });
    input.dispatchEvent(new Event('change'));
    await esperar(() => expect(el.textContent).toContain('4 obras'));
    botao('Voltar ao início').click();
    expect(deps.aoVoltar).toHaveBeenCalledTimes(1);
  });

  it('Ler de novo sem pasta lembrada mantém a lista e os resultados e só avisa', async () => {
    montar();
    await escolher();
    soltar(arquivoDxf());
    await esperar(() => expect(artigos()).toHaveLength(3));
    botao('Ler de novo').click();
    await esperar(() => expect(el.textContent).toContain('Não consegui abrir a pasta. Escolha a pasta de novo.'));
    expect(artigos()).toHaveLength(3);
    expect(el.textContent).toContain('Pasta: Notas inventadas, 4 obras');
    expect(botao('Trocar pasta')).toBeDefined();
  });

  it('DXF solto enquanto a pasta é lida mostra "Lendo a pasta…"', async () => {
    let terminar!: (r: 'sumiu') => void;
    montar({
      pastaLembrada: async () => ({ nome: 'Antiga' }),
      lerPastaLembrada: () => new Promise((ok) => { terminar = ok; }),
    });
    soltar(arquivoDxf());
    await esperar(() => expect(el.querySelector('.orc-resultado .orc-aviso')!.textContent).toBe('Lendo a pasta…'));
    terminar('sumiu');
    await esperar(() => expect(el.querySelector('.orc-resultado .orc-aviso')!.textContent)
      .toContain('Escolha a pasta das notas no passo 1'));
  });

  it('o cabeçalho recebe foco para rolar pelo teclado', async () => {
    montar();
    await escolher();
    soltar(arquivoDxf());
    await esperar(() => expect(artigos()).toHaveLength(3));
    expect(artigos()[0].querySelector('details pre')!.getAttribute('tabindex')).toBe('0');
  });

  it('ligação trifásica traz o lembrete dos 37,5 kW; monofásica não', async () => {
    let ligacao: Ficha['ligacao'] = 3;
    montar({}, async () => ({ ...fichaBT(), ligacao }));
    soltar(arquivoDxf());
    await esperar(() => expect(el.querySelector('.orc-ficha')!.textContent).toContain('ligação trifásica'));
    expect(el.querySelector('.orc-ficha')!.textContent).not.toContain('fase ?');
    expect(el.textContent).toContain('37,5 kW');
    ligacao = 1;
    soltar(arquivoDxf());
    await esperar(() => expect(el.querySelector('.orc-ficha')!.textContent).toContain('ligação monofásica'));
    expect(el.textContent).not.toContain('37,5 kW');
  });

  it('obra nova sem trafo dito mostra "trafo ?"', async () => {
    let trafo: boolean | null = null;
    montar({}, async () => ({ ...fichaBT(), trafo }));
    soltar(arquivoDxf());
    await esperar(() => expect(el.querySelector('.orc-ficha')!.textContent).toContain('trafo ?'));
    trafo = true;
    soltar(arquivoDxf());
    await esperar(() => expect(el.querySelector('.orc-ficha')!.textContent).toContain('com trafo'));
    expect(el.querySelector('.orc-ficha')!.textContent).not.toContain('trafo ?');
  });

  it('antes de escolher a pasta diz o que escolher; depois some', async () => {
    const dica = 'Escolha a pasta da equipe com um .txt por obra. Nada sai do seu computador.';
    const visivel = () => [...el.querySelectorAll('p')].some((p) => p.textContent === dica && !p.hidden);
    montar();
    expect(visivel()).toBe(true);
    await escolher();
    expect(visivel()).toBe(false);
  });

  it('seletor de .txt com cara de botão e foco visível', () => {
    montar({ temPasta: () => false });
    const input = el.querySelector<HTMLInputElement>('input[accept=".txt"]')!;
    const rotulo = input.nextElementSibling as HTMLLabelElement;
    expect(rotulo.htmlFor).toBe(input.id);
    expect(rotulo.classList.contains('botao')).toBe(true);
    const css = readFileSync(join(process.cwd(), 'src', 'orcamento', 'orcamento.css'), 'utf8');
    expect(css).toMatch(/\.orc-seletor input\[type="file"\] \{[^}]*opacity: 0/);
    expect(css).toMatch(/\.orc-seletor input:focus-visible \+ \.botao \{[^}]*outline/);
  });
});

describe('abrirTelaOrcamento', () => {
  const comWorker = async (responder: (w: { onmessage: ((e: unknown) => void) | null; onerror: (() => void) | null }) => void,
    conferir: () => void) => {
    vi.stubGlobal('Worker', class {
      onmessage: ((e: unknown) => void) | null = null;
      onerror: (() => void) | null = null;
      postMessage() { queueMicrotask(() => responder(this)); }
      terminate() {}
    });
    try {
      abrirTelaOrcamento(el, () => {});
      soltar(arquivoDxf());
      await esperar(conferir);
    } finally {
      vi.unstubAllGlobals();
    }
  };

  it('Worker que não carrega lê na própria página', async () => {
    await comWorker((w) => w.onerror?.(), () => expect(el.textContent).toContain('DXF lido: obra.dxf'));
    expect(el.querySelector('.orc-ficha')!.textContent).toContain('80 m de cabo BT');
  });

  it('resposta do Worker com a ficha', async () => {
    const ficha = { ...fichaBT(), metrosBT: 77 };
    await comWorker((w) => w.onmessage?.({ data: { ok: true, ficha } }),
      () => expect(el.textContent).toContain('77 m de cabo BT'));
  });

  it('resposta do Worker com erro vira a mensagem', async () => {
    await comWorker((w) => w.onmessage?.({ data: { ok: false, erro: 'x' } }),
      () => expect(el.textContent).toContain('Não consegui ler este DXF.'));
  });

  it('reabrir não duplica e o Voltar usa o último aoVoltar', () => {
    const voltar = vi.fn();
    abrirTelaOrcamento(el, () => {});
    abrirTelaOrcamento(el, voltar);
    expect(el.querySelectorAll('h1')).toHaveLength(1);
    botao('Voltar ao início').click();
    expect(voltar).toHaveBeenCalledTimes(1);
  });
});

describe('valoração e mão de obra A/B', () => {
  const comTabela = () => {
    const base = txt('bt-simples.txt');
    const cod = lerNota(base.texto, 'x').itens.maoDeObra.find((i) => i.codigo)!.codigo!;
    return { cod, arquivos: [{ ...base, texto: `VALORAÇÃO: 0009999999\nCIDADE: JATI\n${base.texto}` },
      { nome: 'tabela.txt', texto: `TABELA MÃO DE OBRA A/B\nXX;1234567890;${cod};X` }] };
  };
  it('mostra a valoração, troca o código pela cidade e deixa mudar à mão', async () => {
    const { cod, arquivos } = comTabela();
    montar({ escolherPasta: vi.fn(async () => pasta(arquivos)) }, async () => ({ ...fichaBT(), cidade: 'CRATO' }));
    await escolher();
    soltar(arquivoDxf());
    await esperar(() => expect(artigos()).toHaveLength(1));
    expect(el.querySelector('.orc-naolidos')!.textContent).toBe('');
    expect(el.querySelector('.orc-valoracao')!.textContent).toContain('0009999999JATI');
    const texto = () => el.querySelector('textarea')!;
    expect(el.textContent).toContain('Mão de obra A.');
    expect(texto().value).toContain('1234567890');
    // o que já foi alterado continua quando a letra muda
    texto().value = texto().value.replace('ESTRUTURA:', 'ESTRUTURA:\nMINHA - 3');
    texto().dispatchEvent(new Event('input'));
    const s = el.querySelector<HTMLSelectElement>('#orc-letra')!;
    s.value = 'B'; s.dispatchEvent(new Event('change'));
    expect(el.textContent).toContain('Mão de obra B.');
    expect(texto().value).toContain(cod);
    expect(texto().value).not.toContain('1234567890');
    expect(texto().value).toContain('MINHA - 3');
    // obra nova: começa da nota outra vez
    soltar(arquivoDxf('outra.dxf'));
    await esperar(() => expect(el.textContent).toContain('DXF lido: outra.dxf'));
    expect(texto().value).not.toContain('MINHA - 3');
  });
  it('sem cidade não escolhe sozinho e avisa', async () => {
    montar({ escolherPasta: vi.fn(async () => pasta(comTabela().arquivos)) }, async () => ({ ...fichaBT(), cidade: null }));
    await escolher();
    soltar(arquivoDxf());
    await esperar(() => expect(artigos()).toHaveLength(1));
    expect(el.textContent).toContain('Escolha a mão de obra A ou B');
  });
});
