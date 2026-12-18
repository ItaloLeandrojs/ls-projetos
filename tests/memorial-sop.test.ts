import { describe, expect, it } from 'vitest';
import type { Malha } from '../src/nucleo/faixa.ts';
import { numBr, ocupacoesSop, postesNaFaixa } from '../src/nucleo/sop.ts';
import { corteDaTravessia } from '../src/nucleo/sop-travessia.ts';
import { caboTravessia } from '../src/regras/cabos-travessia.ts';
import { montarMemorialSop, nomeDoMemorialSop, type EntradaMemorialSop } from '../src/nucleo/memorial-sop.ts';
import { gravarDocx, textoDoDocumento, textoDoDocx, type Bloco } from '../src/nucleo/docx.ts';
import { abrirZip } from '../src/nucleo/zip.ts';
import { dadosVazios, type DadosObra, type Empresa, type Imagem, type Responsavel } from '../src/nucleo/obra.ts';
import type { OrcamentoGom } from '../src/nucleo/gom.ts';
import type { Poste, Pt, Rede, TipoRede, Vao } from '../src/nucleo/tipos.ts';

// tudo inventado: rodovia reta de oeste a leste (UTM 24S), km 10 a 12 (o trecho seguinte confirma o sentido do km)
const X0 = 400000, Y0 = 9100000;
const p = (x: number, y: number): Pt => [X0 + x, Y0 + y];
const malha: Malha = {
  tipo: 'SOP', nome: 'SOP.kml',
  linhas: [
    { nome: 'CE-999', pts: [p(0, 0), p(2000, 0)], trecho: { kmIni: 10, kmFim: 12, situacao: 'SIMPLES', pavimento: 'PAV' } },
    { nome: 'CE-999', pts: [p(2000, 0), p(3000, 0)], trecho: { kmIni: 12, kmFim: 13, situacao: 'SIMPLES', pavimento: 'PAV' } },
  ],
};
const vao = (id: string, tipo: TipoRede, pts: Pt[], vaoEtiqueta?: number): Vao =>
  ({ id, pts, camada: tipo, tipo, situacao: 'novo', motivo: '', ...(vaoEtiqueta !== undefined ? { vaoEtiqueta } : {}) });
const poste = (id: string, ponto: Pt, novo: boolean): Poste => ({ id, ponto, numero: null, novo, coordEscrita: null, etiqueta: null });

// paralelismo de 67,49 m (etiquetas de 40 e 27,49 m) a 8 m do eixo, lado direito, do km 10.263 ao km 10.324
const paralela = (tipo: TipoRede = 'BT'): Rede => ({
  origem: 'dxf',
  vaos: [vao('v1', tipo, [p(263, -8), p(300, -8)], 40), vao('v2', tipo, [p(300, -8), p(324, -8)], 27.49)],
  postes: [poste('a', p(263, -8), false), poste('b', p(300, -8), true), poste('c', p(324, -8), false)],
});
// travessia: um poste de cada lado da pista, no km 10.500
const TRAVESSIA: Rede = { origem: 'dxf', vaos: [vao('v1', 'BT', [p(500, -10), p(500, 10)])], postes: [poste('d', p(500, -10), true), poste('e', p(500, 10), false)] };
// transversal de MT: entra e sai pelo lado direito, sem cruzar o eixo
const TRANSVERSAL: Rede = { origem: 'dxf', vaos: [vao('v1', 'MT', [p(800, -5), p(800, -40)])], postes: [poste('f', p(800, -5), false), poste('g', p(800, -40), true)] };

const empresa: Empresa = { nome: 'Empresa Exemplo Ltda', cnpj: '00.000.000/0001-00', endereco: 'Rua Exemplo, 1', municipio: 'Cidade Exemplo', telefone: '(00) 0000-0000', email: 'contato@exemplo.com', logo: null };
const png: Imagem = { bytes: new Uint8Array([1, 2, 3]), tipo: 'png', largura: 40, altura: 20 };
const rt = (assinatura: Imagem | null = null): Responsavel => ({ nome: 'Beltrano Exemplo', registro: '000000', rnp: '0000000000', email: 'rt@exemplo.com', assinatura });
function dados(mudar: (d: DadosObra) => void = () => {}): DadosObra {
  const d = dadosVazios();
  d.interessado = { nome: 'Fulano de Tal', endereco: '', bairro: '', cep: '' };
  d.obra = { endereco: 'Sítio Exemplo, s/n', municipio: 'Cidade Exemplo', sed: 'SED', alimentador: 'EXE01', csi: 'X0001', dataSob: '2026-11-03', zona: 'RURAL' };
  d.rede = { caboMT: 'CAA 1/0 AWG', caboBT: 'multiplexado 3x35+1x54,6 mm²', postes: [{ altura: 12, daN: 600, quantidade: 1 }] };
  mudar(d);
  return d;
}

function entrada(r: Rede, mudar: Partial<EntradaMemorialSop> = {}, plataforma: number | null = 6): EntradaMemorialSop {
  const [o] = ocupacoesSop(r, malha);
  const { postes } = postesNaFaixa(r, o, plataforma);
  return {
    os: '0000000001', o, postes, dados: dados(), empresa, rt: rt(), uc: p(250, -60), cabo: 'AM035T', plataforma, pavimentada: true,
    data: new Date(2026, 10, 19), assinar: false, figuras: {}, fotos: [], ...mudar,
  };
}
const texto = (e: EntradaMemorialSop): string => textoDoDocumento(montarMemorialSop(e));
const juntar = (b: Bloco): string => (b.t === 'paragrafo' || b.t === 'titulo' ? b.textos.map((x) => x.texto).join('') : b.t === 'secao' ? b.texto : '');

describe('montarMemorialSop: paralelismo', () => {
  const e = entrada(paralela());
  const t = texto(e);

  it('capa: título de baixa tensão, rodovia, trecho e km da ocupação, interessado Enel e mês e ano', () => {
    expect(e.o.tipo).toBe('paralelismo');
    expect(t).toContain('MEMORIAL DESCRITIVO PARA REDE DE DISTRIBUIÇÃO DE BAIXA TENSÃO');
    expect(t).toContain('Interferência na faixa de domínio da CE-999, trecho km 10.000 - 12.000, do KM 10.263 ao KM 10.324 (paralelismo), em CIDADE EXEMPLO - CE');
    expect(t).toContain('Interessado: ENEL DISTRIBUIÇÃO CEARÁ');
    expect(t).toContain('NOVEMBRO DE 2026');
  });

  it('seções 1 a 8 na ordem dos memoriais enviados', () => {
    const secoes = montarMemorialSop(e).blocos.filter((b) => b.t === 'secao').map((b) => (b as { texto: string }).texto);
    const numeradas = secoes.filter((s) => /^\d\./.test(s)).map((s) => s.split('.')[0]);
    expect(numeradas).toEqual(['1', '2', '3', '4', '5', '6', '7', '8']);
  });

  it('dados da obra, responsável, objetivo e localização com a UC em UTM', () => {
    expect(t).toContain('Solicitante: Fulano de Tal');
    expect(t).toContain('Cidade: CIDADE EXEMPLO - CE');
    expect(t).toContain('Responsável Técnico: Beltrano Exemplo');
    expect(t).toContain('A obra tem como finalidade atender à solicitação de Fulano de Tal, Sítio Exemplo, s/n, CIDADE EXEMPLO - CE');
    expect(t).toContain('instalação de rede elétrica de baixa tensão.');
    expect(t).toContain('A obra está localizada às margens da CE-999, Sítio Exemplo, s/n, no município de CIDADE EXEMPLO - CE.');
    expect(t).toContain('X: 0400250 m E e Y: 9099940 m S, em UTM (SIRGAS 2000, fuso 24S)');
    expect(t).toContain('Figura 1: Localização da UC');
    expect(t).toContain('Figura 2: Localização da rede projetada (baixa tensão)');
    expect(t).toContain('Figura 3: Vias existentes e limites da faixa de domínio');
  });

  it('informações da interferência: trecho, item do paralelismo, faixa no trecho e características gerais', () => {
    expect(t).toContain('ASSUNTO: Interferência na faixa de domínio da CE-999, no município de CIDADE EXEMPLO - CE');
    expect(t).toContain('INTERESSADO: ENEL DISTRIBUIÇÃO CEARÁ');
    expect(t).toContain('TRECHO: km 10.000 - 12.000');
    expect(t).toContain('PARALELISMO 01 do km 10.263 ao km 10.324, lado direito da rodovia (sentido crescente)');
    expect(t).toContain('do KM 10.263 ao KM 10.324, é de 20m no lado crescente da via (lado direito) e de 20m no lado decrescente da via (lado esquerdo) totalizando 40m de um lado a outro da rodovia. A rodovia é pavimentada, com plataforma de 6 metros.');
    expect(t).toContain('380/220 V');
    expect(t).toContain('AM035T (multiplexado 3x35+1x54,6 mm²)');
    expect(t).toContain('com a instalação de 67,49 metros de rede de baixa tensão no lado direito da rodovia (sentido crescente), do km 10.263 (poste P1) ao km 10.324 (poste P3), dentro dos limites da faixa de domínio, com os postes a no mínimo 5,00 metros do bordo da pista. Este projeto não tem travessia da rodovia.');
  });

  it('justificativa técnica toda em amarelo, com a distância ao bordo e ao limite de cada poste e o motivo a preencher', () => {
    const bs = montarMemorialSop(e).blocos;
    const i = bs.findIndex((b) => juntar(b) === 'JUSTIFICATIVA TÉCNICA:');
    expect(i).toBeGreaterThan(0);
    // o título também, para o projetista ver que a seção inteira é rascunho
    const titulo = bs[i];
    expect(titulo.t === 'paragrafo' && titulo.textos.every((x) => x.amarelo && x.negrito)).toBe(true);
    const fim = bs.findIndex((b, k) => k > i && b.t === 'secao');
    const corpo = bs.slice(i + 1, fim);
    expect(corpo.length).toBeGreaterThan(0);
    for (const b of corpo) {
      expect(b.t).toBe('paragrafo');
      if (b.t === 'paragrafo') for (const x of b.textos) expect(x.amarelo, x.texto).toBe(true);
    }
    const j = corpo.map(juntar).join('\n');
    expect(j).toContain('O poste P1 (existente) fica a 5,00 metros do bordo da pista e a 12,00 metros do limite da faixa de domínio.');
    expect(j).toContain('O poste P2 (novo) fica a 5,00 metros');
    expect(j).toContain('[PREENCHER: motivo');
  });

  it('faixa de segurança: 3 m do bordo respeitados, 5 m no terreno e a conta da área com os metros da ocupação', () => {
    expect(t).toContain('o que foi respeitado em todo o projeto: o menor afastamento é de 5,00 metros, no poste P1.');
    expect(t).toContain('a altura mínima exigida é de 5 metros');
    expect(t).toContain('CNS-OMBR-MAT-19-0285-EDBR');
    expect(t).toContain('Para esse projeto temos: 67,49 metros de extensão de rede x 3 metros (largura da faixa de servidão para rede de baixa tensão), totalizando 202,47 m² de área a ser ocupada dentro dos limites da faixa de domínio.');
  });

  it('características da obra: rede, postes, quadro de distribuição e relação dos postes', () => {
    expect(t).toContain('O projeto inclui a utilização de 67,49 metros de extensão de rede de baixa tensão em cabo AM035T (multiplexado 3x35+1x54,6 mm²), em paralelismo com a CE-999.');
    expect(t).toContain('o projeto inclui a implantação de 1 poste (P2); os postes P1 e P3 são existentes.');
    expect(t).toContain('Poste a implantar (P2): 12 metros de altura e 600 daN de capacidade de carga.');
    expect(t).toContain('QUADRO DE DISTRIBUIÇÃO DE REDE COM INDICAÇÃO DA TENSÃO DE DISTRIBUIÇÃO');
    expect(t).toContain('LONGITUDINAL');
    expect(t).toContain('400263, 9099992');
    expect(t).toContain('RELAÇÃO DOS POSTES');
    expect(t).toMatch(/P2\nA implantar\nDireito\n400300, 9099992\n5,00 m/);
  });

  it('postes novos com um só em troca: a frase diz qual substitui o existente', () => {
    const postes = e.postes.map((p) => (p.nome === 'P3' ? { ...p, estado: 'TROCA' as const } : p));
    expect(texto({ ...e, postes })).toContain('o projeto inclui a implantação de 2 postes (P2 e P3), o P3 em substituição a poste existente; o poste P1 é existente.');
    const todos = e.postes.map((p) => (p.nome === 'P2' ? { ...p, estado: 'TROCA' as const } : p));
    expect(texto({ ...e, postes: todos })).toContain('o projeto inclui a implantação de 1 poste (P2), em substituição a poste existente; os postes P1 e P3 são existentes.');
  });

  it('município digitado com a UF não sai com " - CE - CE"', () => {
    const c = texto({ ...e, dados: dados((d) => { d.obra.municipio = 'Cidade Exemplo - CE'; }), empresa: { ...empresa, municipio: 'Cidade Exemplo/CE' } });
    expect(c).not.toMatch(/CE - CE|CE\/CE - CE/);
    expect(c).toContain('Cidade: CIDADE EXEMPLO - CE');
    expect(c).toContain('em CIDADE EXEMPLO - CE');
    expect(c).toContain('Fulano de Tal, Sítio Exemplo, s/n, CIDADE EXEMPLO - CE, ao acesso');
    expect(c).toContain('Cidade: Cidade Exemplo - CE');
  });

  it('sem GOM: unidades e materiais com [COLAR DO GOM] em amarelo', () => {
    expect(t).toContain('7.2 Relação de Unidades a Instalar/Retirar');
    expect(t).toContain('7.3 Relação de Materiais a Instalar/Retirar');
    const colar = montarMemorialSop(e).blocos.flatMap((b) => (b.t === 'tabela' ? b.linhas.flat(2) : [])).filter((x) => x.texto === '[COLAR DO GOM]');
    expect(colar).toHaveLength(2);
    expect(colar.every((x) => x.amarelo)).toBe(true);
  });

  it('com GOM: as unidades e os materiais do orçamento, sem [COLAR DO GOM]', () => {
    const gom: OrcamentoGom = {
      nome: 'gom.xls', os: '0000000001',
      estruturas: [{ apartado: 1, codigo: 'S2C_S', descricao: 'ESTRUTURA EXEMPLO', quantidade: 3, unidade: null }],
      materiais: [{ apartado: 1, codigo: '000001', descricao: 'CABO EXEMPLO', quantidade: 74, unidade: 'M' }, { apartado: 3, codigo: '000002', descricao: 'POSTE EXEMPLO', quantidade: 1, unidade: 'UN' }],
    };
    const g = texto({ ...e, dados: dados((d) => { d.gom = gom; }) });
    expect(g).not.toContain('[COLAR DO GOM]');
    // quantidade com 2 casas, como nos memoriais enviados; o apartado 3 numa tabela "A retirar"
    expect(g).toMatch(/S2C_S\nESTRUTURA EXEMPLO\n3,00\n7\.3/);
    expect(g).toMatch(/000001\nCABO EXEMPLO\n74,00\nM\nA retirar\nCÓDIGO\nDESCRIÇÃO\nQTDE\.\nUND\.\n000002\nPOSTE EXEMPLO\n1,00\nUN/);
  });

  it('fotos da região: duas por linha; o .docx leva as imagens e o mesmo texto', () => {
    const doc = montarMemorialSop({ ...e, fotos: [png, png, png] });
    const fotos = doc.blocos.filter((b) => b.t === 'fotos');
    expect(fotos).toHaveLength(1);
    expect(fotos[0].t === 'fotos' && fotos[0].imagens).toHaveLength(3);
    expect(textoDoDocumento(doc)).not.toContain('[PREENCHER: fotos');
    const bytes = gravarDocx(doc);
    expect(abrirZip(bytes).filter((a) => a.caminho.startsWith('word/media/'))).toHaveLength(3);
    const xml = new TextDecoder().decode(abrirZip(bytes).find((a) => a.caminho === 'word/document.xml')!.bytes);
    // 2 fotos na 1ª linha, 1 na 2ª
    const linhas = xml.split('<w:tr>').slice(1).map((l) => (l.match(/<w:drawing>/g) ?? []).length).filter((n) => n > 0);
    expect(linhas).toEqual([2, 1]);
    expect(textoDoDocx(bytes)).toBe(textoDoDocumento(doc));
  });

  it('zona urbana: a frase e as fotos anexadas como figuras depois da última, com a legenda digitada ou "Foto da região N"', () => {
    const doc = montarMemorialSop({ ...e, urbana: [{ imagem: png, legenda: 'Rua em frente à UC' }, { imagem: png, legenda: '  ' }] });
    const g = textoDoDocumento(doc);
    const ultima = Math.max(...montarMemorialSop(e).blocos.flatMap((b) => (b.t === 'figura' ? [b.numero] : [])));
    expect(g).toContain(`8. FOTOS DA REGIÃO\nA obra está em zona urbana. Abaixo, seguem as fotos da região da obra.\nFigura ${ultima + 1}: Rua em frente à UC\nFigura ${ultima + 2}: Foto da região 2`);
    expect(g).not.toContain('[PREENCHER: fotos');
    expect(abrirZip(gravarDocx(doc)).filter((a) => a.caminho.startsWith('word/media/'))).toHaveLength(2);
  });

  it('zona urbana sem foto: [PREENCHER] pedindo as fotos; fora da zona urbana, o de sempre', () => {
    expect(texto({ ...e, urbana: [] })).toContain('[PREENCHER: anexe as fotos da zona urbana no site]');
    expect(texto({ ...e, urbana: null })).toContain('[PREENCHER: fotos da região]');
    expect(texto({ ...e, urbana: null })).not.toContain('zona urbana');
  });

  it('seção 5: a rede existente na faixa (MT, BT, lado e km) ou a frase de que não há', () => {
    expect(texto({ ...e, o: { ...e.o, existentes: null } })).toContain('Não há rede de distribuição existente na faixa de domínio no trecho da obra.');
    expect(texto({ ...e, o: { ...e.o, existentes: { MT: 120.5, BT: 40, lado: 'direito', kmIni: 10.2, kmFim: 10.4 } } }))
      .toContain('Na faixa de domínio, no trecho da obra, há 120,50 metros de rede de MT existente e 40,00 metros de rede de BT existente, no lado direito da rodovia, do km 10.200 ao km 10.400.');
    expect(texto({ ...e, o: { ...e.o, existentes: { MT: 0, BT: 33, lado: 'ambos', kmIni: 10.3, kmFim: 10.3 } } }))
      .toContain('há 33,00 metros de rede de BT existente, nos dois lados da rodovia, no km 10.300.');
    // a frase fica na seção 5, antes da 6
    const t = texto({ ...e, o: { ...e.o, existentes: null } });
    expect(t.indexOf('Não há rede de distribuição existente')).toBeLessThan(t.indexOf('6. FAIXA DE SEGURANÇA'));
    expect(t.indexOf('Não há rede de distribuição existente')).toBeGreaterThan(t.indexOf('5. INFORMAÇÕES'));
  });

  it('fecho e assinatura como o memorial ambiental: com vermelho, sem imagem e com a nota', () => {
    const sem = montarMemorialSop({ ...e, rt: rt(png), assinar: false }).blocos.at(-1)!;
    expect(sem.t === 'assinatura' && sem.imagem).toBeNull();
    expect(sem.t === 'assinatura' && sem.nota).toContain('[PREENCHER: assinatura');
    const com = montarMemorialSop({ ...e, rt: rt(png), assinar: true }).blocos.at(-1)!;
    expect(com.t === 'assinatura' && com.imagem).toBe(png);
    expect(t).toContain('Cidade Exemplo-CE, novembro de 2026.');
  });

  it('sem travessão no texto', () => {
    expect(t).not.toContain('—');
  });
});

describe('montarMemorialSop: dado que o site não tem sai [PREENCHER] em amarelo, nunca zero', () => {
  const e = entrada(paralela(), { uc: null, pavimentada: null, figuras: {}, fotos: [], cabo: '', dados: dados((d) => { d.rede.caboBT = ''; d.obra.municipio = ''; }) }, null);
  const t = texto(e);

  it('plataforma, pavimento, UC, cabo, município, distâncias, figuras e fotos', () => {
    expect(t).toContain('A rodovia é [PREENCHER: pavimentada ou não pavimentada], com plataforma de [PREENCHER: largura da plataforma] metros.');
    expect(t).toContain('[PREENCHER: coordenadas da UC]');
    expect(t).toContain('[PREENCHER: cabo condutor]');
    expect(t).toContain('[PREENCHER: município] - CE');
    expect(t).toContain('com os postes a no mínimo [PREENCHER: distância ao bordo da pista] metros do bordo da pista');
    expect(t).toContain('[PREENCHER: solte a imagem da Figura 1 no site]');
    expect(t).toContain('[PREENCHER: fotos da região]');
    expect(t).not.toMatch(/plataforma de 0|a 0,00 metros|0,00 m\b/);
  });

  it('as marcas saem em amarelo', () => {
    const textos = montarMemorialSop(e).blocos.flatMap((b) => (b.t === 'paragrafo' || b.t === 'titulo' ? b.textos : b.t === 'tabela' ? b.linhas.flat(2) : []));
    const marcas = textos.filter((x) => /\[PREENCHER|\[COLAR DO GOM\]/.test(x.texto));
    expect(marcas.length).toBeGreaterThan(5);
    expect(marcas.filter((x) => !x.amarelo).map((x) => x.texto)).toEqual([]);
  });
});

describe('montarMemorialSop: travessia', () => {
  const e = entrada(TRAVESSIA);
  const t = texto(e);

  it('km único, TRAVESSIA 01, flecha e condutor a preencher (fase 3), sem PARALELISMO 01', () => {
    expect(e.o.tipo).toBe('travessia');
    expect(t).toContain('Interferência na faixa de domínio da CE-999, trecho km 10.000 - 12.000, no KM 10.500, em CIDADE EXEMPLO - CE');
    expect(t).toContain('A obra está localizada na CE-999');
    expect(t).toContain('TRAVESSIA 01 km 10.500');
    expect(t).toContain('no KM 10.500, é de 20m no lado crescente');
    expect(t).toContain('O vão entre postes na travessia é de 20,00 metros e a distância mínima dos cabos à superfície da rodovia (flecha) ficará de [PREENCHER: flecha');
    expect(t).toContain('DADOS DO CONDUTOR E TRAMO DA TRAVESSIA');
    expect(t).toContain('[PREENCHER: tração de ruptura');
    expect(t).toContain('Figura 4: Catenária da travessia');
    expect(t).toContain('[PREENCHER: solte a imagem da Figura 4 no site]');
    expect(t).not.toContain('PARALELISMO 01');
    expect(t).not.toContain('(paralelismo)');
  });

  it('faixa de segurança: 7 m na rodovia pavimentada (9 m na não pavimentada), flecha a preencher', () => {
    expect(t).toContain('na condição de travessia, é de 7 metros');
    expect(texto({ ...e, pavimentada: false })).toContain('na condição de travessia, é de 9 metros');
    expect(t).toContain('a menor distância é de [PREENCHER: flecha');
    expect(t).toContain('Para esse projeto temos: 20,00 metros de extensão de rede x 3 metros');
  });

  it('justificativa com os dois postes, a troca e o motivo da travessia a preencher', () => {
    // na travessia a relação começa pelo lado esquerdo (fase 1): P1 é o existente do lado de cima
    expect(t).toMatch(/O poste P1 \(existente\) fica a [\d,]+ metros do bordo da pista e a [\d,]+ metros do limite da faixa de domínio\./);
    expect(t).toMatch(/O poste P2 \(novo\) fica a/);
    expect(t).toContain('[PREENCHER: motivo da travessia');
  });

  it('nome do arquivo', () => {
    expect(nomeDoMemorialSop('0000000001', 'travessia')).toBe('0000000001_MEMORIAL_DESCRITIVO_TRAVESSIA.docx');
    expect(nomeDoMemorialSop('0000000001', 'paralelismo')).toBe('0000000001_MEMORIAL_DESCRITIVO_PARALELISMO.docx');
    expect(nomeDoMemorialSop('0000000001', 'transversal')).toBe('0000000001_MEMORIAL_DESCRITIVO_PARALELISMO.docx');
  });
});

describe('montarMemorialSop: transversal de média tensão', () => {
  const e = entrada(TRANSVERSAL);
  const t = texto(e);

  it('título de média tensão, 13,8 kV, servidão de 6 m e a área com os metros dentro da faixa', () => {
    expect(e.o.tipo).toBe('transversal');
    expect(t).toContain('MEMORIAL DESCRITIVO PARA REDE DE DISTRIBUIÇÃO DE MÉDIA TENSÃO');
    expect(t).toContain('13,8 kV');
    expect(t).toContain('OCUPAÇÃO 01 do km');
    expect(t).toContain('AM035T (CAA 1/0 AWG)');
    expect(t).toContain('[PREENCHER: nº de fases]');
    expect(t).toContain(`Para esse projeto temos: ${e.o.metros.toFixed(2).replace('.', ',')} metros de extensão de rede x 6 metros (largura da faixa de servidão para rede de média tensão)`);
    expect(t).toContain('TRANSVERSAL (SEM TRAVESSIA)');
    expect(t).not.toContain('PARALELISMO 01');
  });
});

describe('montarMemorialSop: travessia com o corte (T7 da fase 3)', () => {
  const base = entrada(TRAVESSIA);
  const corteCom = (cabo = caboTravessia('AM035T')) =>
    corteDaTravessia({ o: base.o, postes: base.postes, plataforma: 6, pavimentada: true, cabo, amarracao: { P1: 9.85, P2: 8.65 } })!;
  const c = corteCom();
  const t = texto({ ...base, corte: c });

  it('o corte sintético existe e tem cabo', () => {
    expect(c).not.toBeNull();
    expect(c.cabo?.codigo).toBe('AM035T');
  });
  it('sem [PREENCHER: flecha nem menor altura; os números do corte entram nas duas frases', () => {
    expect(t).not.toContain('[PREENCHER: flecha');
    expect(t).not.toContain('[PREENCHER: menor altura');
    expect(t).toContain(`(flecha) ficará de ${numBr(c.hPista)} metros`);
    expect(t).toContain(`a menor distância é de ${numBr(c.hPista)} metros`);
    expect(t).toContain(`a menor altura da rede projetada é de ${numBr(c.hTerreno)} metros`);
  });
  it('o vão do memorial é o do corte (numBr(L))', () => {
    expect(t).toContain(`O vão entre postes na travessia é de ${numBr(c.L)} metros`);
    expect(t).toContain(`Vão da travessia\n${numBr(c.L)} metros`);
  });
  it('tabela do condutor preenchida pelo cabo e pela tração do corte', () => {
    expect(t).toContain('Material\nAlumínio multiplexado isolado');
    expect(t).toContain('Código\nAM035T');
    expect(t).toContain('Formação\n3x35+1x54,6');
    expect(t).toContain('Seção nominal\n3x35+54,6 mm²');
    expect(t).toContain('Diâmetro nominal\n37 mm');
    expect(t).toContain('Tração de ruptura\n1.693 kgf');
    expect(t).toContain('Peso\n0,70 kg/m');
    expect(t).toContain(`Tração mecânica no vão da travessia\n${c.cat.tracaoKgf} kgf`);
    expect(t).not.toContain('[PREENCHER: tração de ruptura');
    expect(t).not.toContain('[PREENCHER: material');
  });
  it('cabo sem ruptura no catálogo: só o [PREENCHER: tração de ruptura] fica', () => {
    const semRuptura = corteCom({ ...caboTravessia('AM035T')!, rupturaKgf: undefined });
    const u = texto({ ...base, corte: semRuptura });
    expect(u).toContain('[PREENCHER: tração de ruptura');
    expect(u).not.toContain('[PREENCHER: flecha');
    expect(u).not.toContain('[PREENCHER: peso');
  });
  it('sem corte, ou corte sem cabo, a saída é a de hoje', () => {
    const hoje = texto(base);
    expect(texto({ ...base, corte: null })).toBe(hoje);
    expect(texto({ ...base, corte: { ...c, cabo: null } })).toBe(hoje);
    expect(hoje).toContain('[PREENCHER: flecha');
    expect(hoje).toContain('[PREENCHER: menor altura');
  });
  it('paralelismo e transversal não mudam com o corte', () => {
    for (const r of [paralela(), TRANSVERSAL]) {
      const e = entrada(r);
      expect(texto({ ...e, corte: c })).toBe(texto(e));
    }
  });
});

describe('montarMemorialSop: corte com vermelho e tração zero (revisão final, item 1)', () => {
  const base = entrada(TRAVESSIA);
  const corteCom = (amarracao = { P1: 9.85, P2: 8.65 }, cabo = caboTravessia('AM035T')) =>
    corteDaTravessia({ o: base.o, postes: base.postes, plataforma: 6, pavimentada: true, cabo, amarracao })!;

  it('corte limpo: "o que foi respeitado" com os números do corte', () => {
    const c = corteCom();
    const t = texto({ ...base, corte: c });
    expect(t).toContain(`é de 7 metros, o que foi respeitado em todo o projeto: a menor distância é de ${numBr(c.hPista)} metros.`);
    expect(t).toContain(`a altura mínima exigida é de 5 metros e a menor altura da rede projetada é de ${numBr(c.hTerreno)} metros.`);
    expect(t).not.toContain('não foi respeitado');
  });

  it('cabo a 5 m da pista (vermelho): a frase diz "não foi respeitado" com o número e pede para subir a amarração', () => {
    const c = corteCom({ P1: 5, P2: 5 });
    expect(c.avisos.some((a) => a.nivel === 'vermelho')).toBe(true);
    const t = texto({ ...base, corte: c });
    expect(t).toContain(`é de 7 metros, o que não foi respeitado: a menor distância é de ${numBr(c.hPista)} metros. [PREENCHER: suba a amarração ou troque o poste até a menor distância chegar a 7 metros]`);
    expect(t).not.toContain('o que foi respeitado em todo o projeto: a menor distância');
    // o terreno também falha com amarração de 5 m? o texto do terreno acompanha o número
    expect(t).toContain(`${numBr(c.hTerreno)} metros`);
  });

  it('terreno abaixo de 5 m com a pista boa: pista "respeitado" e terreno "não foi respeitado" com [PREENCHER]', () => {
    const c = { ...corteCom(), hTerreno: 4.2 };
    const t = texto({ ...base, corte: c });
    expect(t).toContain('o que foi respeitado em todo o projeto: a menor distância');
    expect(t).toContain('a altura mínima exigida é de 5 metros, o que não foi respeitado: a menor altura da rede projetada é de 4,20 metros. [PREENCHER: suba a amarração ou troque o poste até a menor altura chegar a 5 metros]');
  });

  it('o limite vale com 2 casas: 6,999999 sobre 7 ainda é "respeitado"', () => {
    const c = { ...corteCom(), hPista: 6.999999 };
    expect(texto({ ...base, corte: c })).toContain('o que foi respeitado em todo o projeto: a menor distância é de 7,00 metros.');
  });

  it('tração 0 (vão fora da tabela): [PREENCHER: tração mecânica em kgf], nunca "0 kgf"', () => {
    const c = corteCom();
    const t = texto({ ...base, corte: { ...c, cat: { ...c.cat, tracaoKgf: 0 } } });
    expect(t).toContain('Tração mecânica no vão da travessia\n[PREENCHER: tração mecânica em kgf]');
    expect(t).not.toContain('0 kgf');
  });

  it('flecha 0 (sem dados do cabo): as frases de altura saem com [PREENCHER] em vez do número da corda', () => {
    const c = corteCom();
    const t = texto({ ...base, corte: { ...c, cat: { ...c.cat, flecha: 0, tracaoKgf: 0 } } });
    expect(t).toContain('[PREENCHER: flecha');
    expect(t).not.toContain('0 kgf');
  });
});
