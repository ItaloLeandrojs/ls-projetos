// Grupo "Desenhos e memorial" do painel da SOP (T7 da fase 2): CAD geral, croqui e memorial. A lógica fica no núcleo
// (sop-cad.ts, sop-croqui.ts, memorial-sop.ts, sop-kml.ts); aqui só o desenho e o estado do grupo (imagens soltas,
// "pavimentada" por rodovia e os avisos do último clique de cada botão). O painel (painel-sop.ts) cria uma vez e chama
// `elemento` a cada desenho.
import type { DxfGeo } from '../nucleo/dxf.ts';
import { gravarDocx, lerImagem } from '../nucleo/docx.ts';
import { numeroDoNome } from '../nucleo/figuras.ts';
import { montarMemorialSop, nomeDoMemorialSop } from '../nucleo/memorial-sop.ts';
import { dadosVazios, type DadosObra, type Empresa, type Imagem, type Responsavel } from '../nucleo/obra.ts';
import { cadGeralSop } from '../nucleo/sop-cad.ts';
import { nomeDaSinalizacao, preencherDetalhamento, preencherSinalizacao, valoresDaSinalizacao, valoresDoDetalhamento } from '../nucleo/sop-detalhamento.ts';
import { corteComVermelho, corteSemVermelho, type CorteTravessia } from '../nucleo/sop-travessia.ts';
import { carimboDoDxf, nomeDaFotoDoCroqui, preencherCroqui, valoresDoCroqui, type ExtraCroqui } from '../nucleo/sop-croqui.ts';
import { caboDaOcupacao, kmlFotoCroqui, kmzFigurasSop } from '../nucleo/sop-kml.ts';
import type { OcupacaoSop, PosteSop, RotuloPoste } from '../nucleo/sop.ts';
import type { Aviso, Pt, Rede } from '../nucleo/tipos.ts';
import type { SoltoSop } from '../nucleo/zip-sop.ts';
import { montarZip } from '../nucleo/zip.ts';
import { pavimentadaDaMalha } from '../regras/sop.ts';
import type { ArquivoGuardado } from './guardados-sop.ts';
import { blocoAviso, botaoTrocar, h, lerBytes, zona, zonaVarios, type Filho } from './painel.ts';
import { criarTravessia } from './painel-sop-travessia.ts';

/** O que vem dos dados da obra (Parte 2) e o memorial precisa além da ocupação. */
export interface KitParaSop { dados: DadosObra; empresa: Empresa | null; rt: Responsavel | null }

export interface DepsDesenhos {
  baixar: (nome: string, bytes: Uint8Array) => void;
  /** Os bytes do DXF aberto no passo 2 (null: rede de KML ou nada aberto). */
  dxfBytes?: () => Uint8Array | null;
  /** O DXF aberto, já lido (os textos dão o carimbo do croqui). */
  dxf?: () => DxfGeo | null;
  /** Dados da obra, empresa e responsável técnico; sem isso o memorial sai com tudo [PREENCHER]. */
  kit?: () => KitParaSop;
  uc: () => Pt | null;
  /** Redesenha o painel. */
  atualizar: () => void;
  /** A largura da plataforma digitada agora para a rodovia (m). O botão clicado logo depois de digitar ainda é o do desenho antigo. */
  plataformaAtual?: (rodovia: string) => number | null;
  /** A data do processo agora (AAAA-MM-DD, só se válida), pelo mesmo motivo. */
  dataAtual?: () => string | null;
  /** Guarda o modelo do croqui no navegador (null apaga). */
  guardarCroqui: (a: ArquivoGuardado | null) => void;
  /** Guarda o modelo do detalhamento da travessia no navegador (null apaga). */
  guardarDetalhamento: (a: ArquivoGuardado | null) => void;
  /** O JPG do croqui entra em `soltos` com papel ocupacao-jpg (tira os anteriores). */
  soltarFotoCroqui: (f: File) => void;
  tirarFotoCroqui: () => void;
}

/** O que muda a cada desenho do painel. */
export interface EntradaDesenhos {
  os: string | null; o: OcupacaoSop | null; rede: Rede | null; postes: PosteSop[];
  /** largura da plataforma digitada para a rodovia da ocupação (m) */
  plataforma: number | null;
  /** AAAA-MM-DD, só quando é um dia que existe */
  data: string | null;
  /** itens vermelhos da obra (ocupação e postes): com eles o memorial sai sem assinatura */
  vermelhosDaObra: string[];
  croqui: ArquivoGuardado | null;
  /** o modelo do detalhamento da travessia guardado */
  detalhamento: ArquivoGuardado | null;
  /** rótulos dos postes no DXF por id do poste (altura do poste e proposta da amarração) */
  rotulos: Map<string, RotuloPoste>;
  /** a foto do croqui (o primeiro solto com papel ocupacao-jpg) */
  foto: SoltoSop | null;
}

/** As duas partes que a aba SOP põe em seções separadas: o grupo Desenhos e memorial e o bloco da Travessia (null fora da travessia). */
export interface PartesDesenhos {
  desenhos: HTMLElement; travessia: HTMLElement | null; travessiaVermelha: boolean;
  /** a seção Zona urbana: a caixinha e as fotos com legenda, que saem na seção 8 do memorial */
  urbana: Filho[]; urbanaResumo: string;
}

export interface Desenhos {
  elemento(e: EntradaDesenhos): PartesDesenhos;
  /** O vão (c.L) do corte da travessia, o mesmo da prancha; null fora da travessia ou sem corte. */
  vaoDaTravessia(e: Pick<EntradaDesenhos, 'o' | 'rede' | 'postes' | 'plataforma' | 'rotulos'>): number | null;
  limpar(): void;
}

const EMPRESA_VAZIA: Empresa = { nome: '', cnpj: '', endereco: '', municipio: '', telefone: '', email: '', logo: null };
const RT_VAZIO: Responsavel = { nome: '', registro: '', rnp: '', email: '', assinatura: null };
const enc = new TextEncoder();
const mensagem = (e: unknown): string => (e instanceof Error ? e.message : String(e));
const dataBr = (iso: string): string => iso.split('-').reverse().join('/');
const dataDe = (iso: string): Date => { const [a, m, d] = iso.split('-').map(Number); return new Date(a, m - 1, d); };
const aviso = (codigo: string, texto: string, comoCorrigir: string, nivel: Aviso['nivel'] = 'amarelo'): Aviso => ({ nivel, codigo, texto, comoCorrigir });

const TEXTO_ZWCAD = 'Depois: abra no ZWCAD, salve como DWG e plote em PDF.';
const TEXTO_WORD = 'Depois: abra no Word, confira os [PREENCHER] e salve em PDF.';

interface ImagemSolta { nome: string; bytes: Uint8Array; img: Imagem | null }
type Botao = 'cad' | 'kml' | 'croqui' | 'kmz' | 'memorial' | 'detalhamento' | 'sinalizacao';
const PAV_DE_VALOR: Record<string, boolean | null> = { sim: true, nao: false, 'nao-sei': null };

export function criarDesenhosSop(d: DepsDesenhos): Desenhos {
  let imagens: ImagemSolta[] = [];
  // zona urbana (Italo, 18/12): a caixinha e as fotos anexadas, cada uma com a legenda digitada
  let urbana = false;
  let fotosUrbanas: (ImagemSolta & { legenda: string })[] = [];
  const pavimentada: Record<string, boolean | null> = {}; // a escolha da tela, por rodovia; sem chave = o que a malha diz
  // o que o último clique de cada botão deixou: avisos, erro e o "baixei"
  const avisos: Partial<Record<Botao, Aviso[]>> = {};
  const erros: Partial<Record<Botao, string>> = {};
  const feitos: Partial<Record<Botao, string>> = {};
  const travessia = criarTravessia(() => d.atualizar());
  const comeco = (b: Botao): void => { avisos[b] = []; delete erros[b]; delete feitos[b]; };
  const entregar = (b: Botao, nome: string, bytes: Uint8Array): void => { d.baixar(nome, bytes); feitos[b] = `Baixei ${nome}.`; };
  const rodar = (b: Botao, f: () => void): void => {
    comeco(b);
    try { f(); } catch (e) { erros[b] = mensagem(e); }
    d.atualizar();
  };

  function soltarImagens(fs: File[]): void {
    void Promise.all(fs.map(async (f) => { const bytes = await lerBytes(f); return { nome: f.name, bytes, img: lerImagem(bytes) }; })).then((novas) => {
      const nomes = new Set(novas.map((n) => n.nome));
      imagens = [...imagens.filter((i) => !nomes.has(i.nome)), ...novas];
      d.atualizar();
    }, () => { erros.memorial = 'Não consegui ler as imagens soltas. Tente de novo.'; d.atualizar(); });
  }

  function soltarUrbanas(fs: File[]): void {
    void Promise.all(fs.map(async (f) => { const bytes = await lerBytes(f); return { nome: f.name, bytes, img: lerImagem(bytes), legenda: '' }; })).then((novas) => {
      const nomes = new Set(novas.map((n) => n.nome));
      fotosUrbanas = [...fotosUrbanas.filter((i) => !nomes.has(i.nome)), ...novas];
      d.atualizar();
    }, () => { erros.memorial = 'Não consegui ler as fotos da zona urbana. Tente de novo.'; d.atualizar(); });
  }

  function urbanaEl(): Filho[] {
    const caixa = h('input', { type: 'checkbox', 'data-foco': 'sop:urbana', onchange: (ev) => { urbana = (ev.target as HTMLInputElement).checked; d.atualizar(); } });
    caixa.checked = urbana;
    return [
      h('label', { class: 'confirma-solta' }, caixa, 'Obra em zona urbana'),
      urbana ? h('p', { class: 'ajuda' }, 'As fotos saem no memorial, na seção 8 (Fotos da região), numeradas depois da última figura e com a legenda que você escrever. Sem legenda sai "Foto da região 1", "2"...') : null,
      urbana ? zonaVarios('Solte aqui as fotos da região da obra (JPG ou PNG)', '.jpg,.jpeg,.png', soltarUrbanas, 'Escolher as fotos da zona urbana') : null,
      urbana && fotosUrbanas.length
        ? h('ul', { class: 'soltos-sop' }, ...fotosUrbanas.map((f, i) => h('li', { class: f.img ? undefined : 'amarelo-txt' },
          h('code', {}, f.nome), ' ',
          f.img
            ? h('input', { type: 'text', value: f.legenda, placeholder: `Foto da região ${i + 1}`, 'aria-label': `Legenda da foto ${f.nome}`, 'data-foco': `sop:urbana-legenda:${f.nome}`,
              onchange: (ev) => { f.legenda = (ev.target as HTMLInputElement).value; } })
            : h('span', {}, 'não consegui ler esta imagem (só JPG e PNG): ela não entra no memorial'), ' ',
          h('button', { type: 'button', class: 'link', 'aria-label': `tirar ${f.nome}`, onclick: () => { fotosUrbanas = fotosUrbanas.filter((x) => x !== f); d.atualizar(); } }, 'tirar'))))
        : null,
    ];
  }

  /** Figuras 1 a 3 pelo número no nome (a primeira de cada número); o resto são fotos da região, na ordem em que foram soltas. */
  function classificar(): { figuras: Record<number, Imagem>; fotos: Imagem[]; linhas: { nome: string; texto: string; amarelo: boolean }[] } {
    const figuras: Record<number, Imagem> = {};
    const fotos: Imagem[] = [];
    const linhas = imagens.map((i) => {
      if (!i.img) return { nome: i.nome, texto: 'não consegui ler esta imagem (só JPG e PNG): ela não entra no memorial', amarelo: true };
      const n = numeroDoNome(i.nome);
      if (n !== null && n >= 1 && n <= 3) {
        if (figuras[n]) return { nome: i.nome, texto: `já há outra imagem na figura ${n}: esta não entra`, amarelo: true };
        figuras[n] = i.img;
        return { nome: i.nome, texto: `figura ${n}`, amarelo: false };
      }
      fotos.push(i.img);
      return { nome: i.nome, texto: 'foto da região', amarelo: false };
    });
    return { figuras, fotos, linhas };
  }

  /** A entrada do botão na hora do click: o clique logo depois de digitar chega ao botão do desenho antigo, e o que ele
   *  capturou no desenho (plataforma, data) pode já ter mudado; o corte digitado é lido do estado vivo por corteDe. */
  function fresco(e: EntradaDesenhos): EntradaDesenhos {
    return { ...e, plataforma: e.o && d.plataformaAtual ? d.plataformaAtual(e.o.rodovia) : e.plataforma, data: d.dataAtual ? d.dataAtual() : e.data };
  }

  const kitDados = (): KitParaSop => d.kit?.() ?? { dados: dadosVazios(), empresa: null, rt: null };

  function baixarCad(e: EntradaDesenhos, corte: CorteTravessia | null): void {
    const bytes = d.dxfBytes?.();
    if (!e.os || !e.o || !bytes) return;
    rodar('cad', () => {
      const r = cadGeralSop(e.os!, bytes, e.o!, e.postes, e.plataforma, corte);
      avisos.cad = r.avisos;
      if (r.avisos.some((a) => a.nivel === 'vermelho')) return;
      entregar('cad', r.nome, r.bytes);
    });
  }

  /** O que o croqui e o detalhamento levam além da ocupação (data, UC, cabo, plataforma, carimbo do DXF). */
  function extraCroqui(e: EntradaDesenhos): ExtraCroqui {
    const dxf = d.dxf?.() ?? null;
    return {
      data: dataBr(e.data!), uc: d.uc(), cabo: caboDaOcupacao(e.rede!, e.o!), plataforma: e.plataforma, distOrla: '', rede: e.rede!,
      carimbo: dxf ? carimboDoDxf(dxf.textos) : null,
    };
  }

  function baixarDetalhamento(e: EntradaDesenhos, c: CorteTravessia | null): void {
    // o clique logo depois de digitar chega ao botão desenhado antes do vermelho: a prancha com vermelho não sai (o redesenho desliga o botão)
    if (!e.os || !e.o || !e.rede || !e.detalhamento || !e.data || !c || corteComVermelho(c)) return;
    rodar('detalhamento', () => {
      const valores = valoresDoDetalhamento(e.os!, e.o!, e.postes, kitDados().dados, c, extraCroqui(e));
      const r = preencherDetalhamento(e.detalhamento!.bytes, valores, c, e.o!);
      avisos.detalhamento = r.avisos;
      if (r.avisos.some((a) => a.nivel === 'vermelho')) return;
      entregar('detalhamento', r.nome, r.bytes);
    });
  }

  /** Paralelismo e ocupação sem travessia: o modelo do detalhamento inteiro, com o carimbo e a sinalização preenchidos. */
  function baixarSinalizacao(e: EntradaDesenhos): void {
    if (!e.os || !e.o || !e.rede || !e.detalhamento || !e.data) return;
    rodar('sinalizacao', () => {
      const valores = valoresDaSinalizacao(e.os!, e.o!, e.postes, kitDados().dados, extraCroqui(e));
      const r = preencherSinalizacao(e.detalhamento!.bytes, valores);
      avisos.sinalizacao = r.avisos;
      if (r.avisos.some((a) => a.nivel === 'vermelho')) return;
      entregar('sinalizacao', r.nome, r.bytes);
    });
  }

  function baixarKml(e: EntradaDesenhos): void {
    if (!e.os || !e.o || !e.rede) return;
    rodar('kml', () => {
      const kml = kmlFotoCroqui(e.os!, e.o!, e.postes, { cabo: caboDaOcupacao(e.rede!, e.o!), uc: d.uc() });
      entregar('kml', `${e.os}_CROQUI_FOTO.kml`, enc.encode(kml));
    });
  }

  function baixarCroqui(e: EntradaDesenhos): void {
    if (!e.os || !e.o || !e.rede || !e.croqui || !e.data) return;
    rodar('croqui', () => {
      const os = e.os!;
      const valores = valoresDoCroqui(os, e.o!, e.postes, kitDados().dados, extraCroqui(e));
      const lida = e.foto ? lerImagem(e.foto.bytes) : null;
      const foto = lida ? { nome: nomeDaFotoDoCroqui(os), largura: lida.largura, altura: lida.altura } : null;
      const r = preencherCroqui(e.croqui!.bytes, valores, foto);
      avisos.croqui = [...r.avisos];
      if (e.foto && !lida) {
        avisos.croqui.push(aviso('SOP_FOTO_ILEGIVEL', `O arquivo ${e.foto.nome} não é um JPG que o site consiga ler: o croqui saiu sem a foto.`, 'Salve a imagem de novo no Google Earth (Arquivo > Salvar > Salvar imagem) e solte o JPG aqui.'));
      }
      if (r.avisos.some((a) => a.nivel === 'vermelho')) return;
      const arquivos = [{ caminho: r.nome, bytes: r.bytes }, ...(foto && e.foto ? [{ caminho: foto.nome, bytes: e.foto.bytes }] : [])];
      entregar('croqui', `${os}_CROQUI.zip`, montarZip(arquivos));
    });
  }

  function baixarKmz(e: EntradaDesenhos): void {
    if (!e.os || !e.o || !e.rede) return;
    rodar('kmz', () => {
      const z = kmzFigurasSop(e.os!, e.o!, e.postes, { cabo: caboDaOcupacao(e.rede!, e.o!), uc: d.uc() });
      entregar('kmz', z.nome, z.bytes);
    });
  }

  function baixarMemorial(e: EntradaDesenhos, corte: CorteTravessia | null): void {
    if (!e.os || !e.o || !e.rede || !e.data) return;
    rodar('memorial', () => {
      const k = kitDados();
      const { figuras, fotos } = classificar();
      const doc = montarMemorialSop({
        os: e.os!, o: e.o!, postes: e.postes, dados: k.dados, empresa: k.empresa ?? EMPRESA_VAZIA, rt: k.rt ?? RT_VAZIO,
        uc: d.uc(), cabo: caboDaOcupacao(e.rede!, e.o!), plataforma: e.plataforma, pavimentada: pavimentadaDe(e.o!),
        data: dataDe(e.data!), assinar: e.vermelhosDaObra.length === 0 && !corteComVermelho(corte), figuras, fotos, corte,
        urbana: urbana ? fotosUrbanas.flatMap((f) => (f.img ? [{ imagem: f.img, legenda: f.legenda }] : [])) : null,
      });
      entregar('memorial', nomeDoMemorialSop(e.os!, e.o!.tipo), gravarDocx(doc));
    });
  }

  const pavimentadaDe = (o: OcupacaoSop): boolean | null =>
    o.rodovia in pavimentada ? pavimentada[o.rodovia] : pavimentadaDaMalha(o.trecho.pavimento);

  // uma ação: botão, motivo de estar desligado (amarelo), o que fazer depois e o que o último clique deixou
  function acao(b: Botao, foco: string, rotulo: string, motivo: string | null, ajuda: string, clicar: () => void): HTMLElement {
    return h('div', { class: 'acao-desenho' },
      h('button', { type: 'button', class: 'botao', 'data-foco': foco, disabled: motivo !== null, onclick: clicar }, rotulo),
      motivo ? h('p', { class: 'amarelo-txt', role: 'status' }, motivo) : null,
      h('p', { class: 'ajuda' }, ajuda),
      ...(avisos[b] ?? []).map(blocoAviso),
      erros[b] ? h('p', { class: 'erro', role: 'alert' }, erros[b]) : null,
      feitos[b] ? h('p', { class: 'ok', role: 'status' }, feitos[b]) : null);
  }

  function elemento(e: EntradaDesenhos): PartesDesenhos {
    const faltaBase: string[] = [];
    if (!e.os) faltaBase.push('Falta a OS do projeto');
    if (!e.o) faltaBase.push('Falta a ocupação da rodovia');
    const motivo = (extra: string[] = []): string | null => {
      const t = [...faltaBase, ...extra];
      return t.length ? `${t.join('. ')}.` : null;
    };
    const semData = e.data ? [] : ['Data inválida: escolha a data do processo em Arquivos e zip'];
    const temDxf = !!d.dxfBytes?.();
    const { linhas } = classificar();

    const modelo = e.croqui;
    const campoModelo = modelo
      ? h('div', { class: 'arquivo' },
        h('div', {}, h('div', { class: 'nome' }, 'Modelo do croqui'), h('div', { class: 'det' }, h('code', {}, modelo.nome))),
        h('div', { class: 'acoes' },
          botaoTrocar('.dxf', (f) => guardarModelo(f), 'Escolher o modelo do croqui (DXF)', 'trocar'),
          h('button', { type: 'button', class: 'link', 'aria-label': 'apagar o modelo do croqui guardado', onclick: () => d.guardarCroqui(null) }, 'apagar')))
      : zona('Solte aqui o modelo do croqui (DXF com as marcas {{...}}): fica guardado neste navegador', '.dxf', (f) => guardarModelo(f), 'Escolher o modelo do croqui (DXF)');

    const pav = e.o ? pavimentadaDe(e.o) : null;
    // um corte só por desenho: o mesmo objeto vale para o resultado, o CAD geral, o memorial e o detalhamento
    const corte = corteDe(e);
    // o CAD geral só leva o corte quando ele não tem vermelho (a mesma regra do botão do detalhamento); com vermelho sai como sem corte
    const corteCad = corteSemVermelho(corte);
    const blocoTravessia = e.o && e.o.tipo === 'travessia' ? montarBloco(e, e.o, corte, pav) : null;
    const selectPav = h('select', { 'aria-label': 'Rodovia pavimentada?', 'data-foco': 'sop:pavimentada',
      onchange: (ev) => { if (e.o) pavimentada[e.o.rodovia] = PAV_DE_VALOR[(ev.target as HTMLSelectElement).value] ?? null; d.atualizar(); } },
    h('option', { value: 'sim' }, 'sim'), h('option', { value: 'nao' }, 'não'), h('option', { value: 'nao-sei' }, 'não sei'));
    selectPav.value = pav === true ? 'sim' : pav === false ? 'nao' : 'nao-sei';
    const seletorPav = e.o ? h('div', { class: 'campo' }, h('label', {}, 'Rodovia pavimentada?'), selectPav) : null;

    const desenhos = h('div', { class: 'desenhos', 'data-desenhos': '' },
      h('p', { class: 'ajuda' }, 'Vale para a rodovia escolhida em Arquivos e zip. O que o site não sabe sai como [PREENCHER] em amarelo.'),

      h('h4', { class: 'sub-desenho' }, 'CAD geral'),
      acao('cad', 'sop:cad-geral', 'Baixar CAD geral (DXF)', motivo(temDxf ? [] : ['Falta o DXF do projeto (fase Obra, aba Projeto)']),
        `O DXF aberto na fase Obra com a faixa de domínio e as cotas acrescentadas${corteCad ? ' e o corte AA da travessia' : ''}${corte && !corteCad ? ' (sem o corte AA enquanto a travessia tiver item vermelho)' : ''}; o resto do arquivo não muda. ${TEXTO_ZWCAD}`, () => { const f = fresco(e); baixarCad(f, corteSemVermelho(corteDe(f))); }),

      h('h4', { class: 'sub-desenho' }, 'Croqui'),
      campoModelo,
      acao('kml', 'sop:croqui-kml', 'Baixar KML da foto do croqui', motivo(),
        'Abra no Google Earth, salve a imagem (Arquivo > Salvar > Salvar imagem) e solte o JPG aqui embaixo.', () => baixarKml(fresco(e))),
      zona('Solte aqui o JPG do croqui (a imagem salva no Google Earth)', '.jpg,.jpeg', (f) => d.soltarFotoCroqui(f), 'Escolher o JPG do croqui'),
      e.foto
        ? h('p', { class: 'ajuda' }, h('code', {}, e.foto.nome), ' ',
          h('button', { type: 'button', class: 'link', 'aria-label': `tirar a foto do croqui ${e.foto.nome}`, onclick: () => d.tirarFotoCroqui() }, 'tirar'))
        : null,
      acao('croqui', 'sop:croqui-baixar', 'Baixar croqui (DXF)', motivo([...(modelo ? [] : ['Falta o modelo do croqui']), ...semData]),
        `Baixa ${e.os ?? '<OS>'}_CROQUI.zip com o DXF e a foto lado a lado (não separe os dois). ${TEXTO_ZWCAD}`, () => baixarCroqui(fresco(e))),

      ...(e.o && e.o.tipo !== 'travessia' ? [
        h('h4', { class: 'sub-desenho' }, 'Sinalização'),
        campoDetalhamento(e),
        acao('sinalizacao', 'sop:sinalizacao-baixar', 'Baixar sinalização (DXF)', motivo([...(e.detalhamento ? [] : ['Falta o modelo do detalhamento']), ...semData]),
          `Sai o modelo do detalhamento inteiro com o carimbo e a sinalização preenchidos (a folha da travessia fica vazia). Abra no ZWCAD, salve como DWG e plote só a aba SINALIZAÇÃO 01 em ${(e.os ? nomeDaSinalizacao(e.os) : '<OS>_CAD_SINALIZACAO.dxf').replace('SINALIZACAO.dxf', 'SINALIZAÇÃO.pdf')}.`,
          () => baixarSinalizacao(fresco(e))),
      ] : []),

      h('h4', { class: 'sub-desenho' }, 'Memorial'),
      acao('kmz', 'sop:memorial-kmz', 'Baixar KMZ das figuras 1 a 3', motivo(),
        'Abra no Google Earth, vá a cada pasta (Figura 1, 2 e 3), salve a imagem e solte aqui embaixo com o número da figura no nome.', () => baixarKmz(e)),
      zonaVarios('Solte aqui as figuras (com o número 1, 2 ou 3 no nome) e as fotos da região', '.jpg,.jpeg,.png', soltarImagens, 'Escolher as figuras e as fotos da região'),
      linhas.length
        ? h('ul', { class: 'soltos-sop' }, ...linhas.map((l, i) => h('li', { class: l.amarelo ? 'amarelo-txt' : undefined },
          h('code', {}, l.nome), ' ', h('span', { class: l.amarelo ? undefined : 'ajuda' }, l.texto), ' ',
          h('button', { type: 'button', class: 'link', 'aria-label': `tirar ${l.nome}`, onclick: () => { imagens = imagens.filter((_, k) => k !== i); d.atualizar(); } }, 'tirar'))))
        : null,
      seletorPav,
      acao('memorial', 'sop:memorial-baixar', 'Baixar memorial (Word)', motivo(semData),
        `${TEXTO_WORD}${e.vermelhosDaObra.length ? ' Há item vermelho na ocupação: o memorial sai sem a assinatura.' : corteComVermelho(corte) ? ' Há item vermelho na travessia: o memorial sai sem a assinatura.' : ''}`, () => { const f = fresco(e); baixarMemorial(f, corteDe(f)); }));
    const urbanaResumo = urbana ? `${fotosUrbanas.length} ${fotosUrbanas.length === 1 ? 'foto' : 'fotos'}` : '';
    return { desenhos, travessia: blocoTravessia, travessiaVermelha: corteComVermelho(corte), urbana: urbanaEl(), urbanaResumo };
  }

  function corteDe(e: Pick<EntradaDesenhos, 'o' | 'rede' | 'postes' | 'plataforma' | 'rotulos'>): CorteTravessia | null {
    return e.o && e.o.tipo === 'travessia'
      ? travessia.corte({ o: e.o, rede: e.rede, postes: e.postes, plataforma: e.plataforma, pavimentada: pavimentadaDe(e.o), rotulos: e.rotulos })
      : null;
  }

  /** O bloco Travessia: campos e resultado (painel-sop-travessia.ts), o modelo do detalhamento e o botão que baixa a prancha. */
  /** O modelo do detalhamento guardado (o mesmo na travessia e na sinalização das outras ocupações). */
  function campoDetalhamento(e: EntradaDesenhos): HTMLElement {
    const modelo = e.detalhamento;
    const rotuloModelo = 'Escolher o modelo do detalhamento (DXF)';
    return modelo
      ? h('div', { class: 'arquivo' },
        h('div', {}, h('div', { class: 'nome' }, 'Modelo do detalhamento'), h('div', { class: 'det' }, h('code', {}, modelo.nome))),
        h('div', { class: 'acoes' },
          botaoTrocar('.dxf', (f) => guardarDetalhamento(f), rotuloModelo, 'trocar'),
          h('button', { type: 'button', class: 'link', 'aria-label': 'apagar o modelo do detalhamento guardado', onclick: () => d.guardarDetalhamento(null) }, 'apagar')))
      : zona('Solte aqui o modelo do detalhamento (DXF com as marcas {{...}} e os quadros): fica guardado neste navegador', '.dxf', (f) => guardarDetalhamento(f), rotuloModelo);
  }

  function montarBloco(e: EntradaDesenhos, o: OcupacaoSop, c: CorteTravessia | null, pav: boolean | null): HTMLElement {
    const modelo = e.detalhamento;
    const campoModelo = campoDetalhamento(e);
    const faltas = [
      ...(e.os ? [] : ['Falta a OS do projeto']), ...(e.o ? [] : ['Falta a ocupação da rodovia']),
      ...(modelo ? [] : ['Falta o modelo do detalhamento']),
      ...(e.data ? [] : ['Data inválida: escolha a data do processo em Arquivos e zip']),
      ...(c ? (c.avisos.some((a) => a.nivel === 'vermelho') ? ['Corrija o vermelho da travessia acima'] : []) : ['Falta o corte da travessia']),
    ];
    return h('div', { class: 'travessia-sop', 'data-travessia': '' },
      ...travessia.campos({ o, rede: e.rede, postes: e.postes, plataforma: e.plataforma, pavimentada: pav, rotulos: e.rotulos }, c),
      campoModelo,
      acao('detalhamento', 'sop:detalhamento-baixar', 'Baixar detalhamento (DXF)', faltas.length ? `${faltas.join('. ')}.` : null,
        `Abra no ZWCAD, salve como DWG, plote o modelo em ${e.os ?? '<OS>'}_CAD_DETALHAMENTO_TRAVESSIA.pdf e a aba SINALIZAÇÃO 01 em ${e.os ?? '<OS>'}_CAD_DETALHAMENTO_SINALIZAÇÃO.pdf.`,
        () => { const f = fresco(e); baixarDetalhamento(f, corteDe(f)); }));
  }

  function guardarDetalhamento(f: File): void {
    void lerBytes(f).then((bytes) => d.guardarDetalhamento({ nome: f.name, bytes }), () => { erros.detalhamento = `Não consegui ler o arquivo ${f.name}. Tente de novo.`; d.atualizar(); });
  }

  function guardarModelo(f: File): void {
    void lerBytes(f).then((bytes) => d.guardarCroqui({ nome: f.name, bytes }), () => { erros.croqui = `Não consegui ler o arquivo ${f.name}. Tente de novo.`; d.atualizar(); });
  }

  function limpar(): void {
    imagens = [];
    urbana = false;
    fotosUrbanas = [];
    travessia.limpar();
    for (const k of Object.keys(pavimentada)) delete pavimentada[k];
    for (const m of [avisos, erros, feitos] as Record<string, unknown>[]) for (const k of Object.keys(m)) delete m[k];
  }

  return { elemento, vaoDaTravessia: (e) => corteDe(e)?.L ?? null, limpar };
}
