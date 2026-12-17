// O rio ajustado sai igual em tudo: caso, memorial, planilha, KML, SHP e planta. Tudo inventado, perto de (500000, 9500000).
import { describe, expect, it } from 'vitest';
import type { AreaProtegida, BaseAreas } from '../src/nucleo/areas.ts';
import type { Pt, Rede } from '../src/nucleo/tipos.ts';
import { comMargem, confirmarApp, proporApps, proporRioCad, proporRioManual } from '../src/nucleo/app.ts';
import { calcularCaso, type AreaConfirmada } from '../src/nucleo/caso.ts';
import { aguaDaApp, montarCamadas, unificar } from '../src/nucleo/camadas.ts';
import { conferirZip } from '../src/nucleo/conferir.ts';
import { montarPacote } from '../src/nucleo/pacote.ts';
import { textoDoDocumento } from '../src/nucleo/docx.ts';
import { dadosVazios } from '../src/nucleo/obra.ts';
import { montarMemorial } from '../src/nucleo/memorial.ts';
import { lerLinhaDaObra, lerPlanilha, preencherPlanilha, valoresDesejados } from '../src/nucleo/planilha.ts';
import { camadasDaPlanta } from '../src/nucleo/planta-camadas.ts';
import { montarPlanta, type EntradaPlanta } from '../src/nucleo/planta-textos.ts';
import { OPCAO } from '../src/regras/planilha.ts';
import { TEXTOS } from '../src/regras/textos.ts';
import { planilhaInventada } from './ajuda/planilha-inventada.ts';

const OS = '0000000001';
const X = 500000;
const Y = 9500000;
const pt = (x: number, y: number): Pt => [X + x, Y + y];
const anel = (x0: number, y0: number, x1: number, y1: number): Pt[] => [pt(x0, y0), pt(x1, y0), pt(x1, y1), pt(x0, y1), pt(x0, y0)];
const LINHA: Pt[] = [pt(0, -400), pt(0, 400)];
const RIO: AreaProtegida = {
  id: 7, nome: 'Rio Inventado', pasta: ['Recursos Hídricos - COGERH', 'Rede Hidrográfica'], atributos: {},
  poligonos: [], linhas: [LINHA], caixa: [X, Y - 400, X, Y + 400],
};
const BASE: BaseAreas = {
  revisao: 't', data: '', areas: [RIO],
  municipios: [{ id: 99, nome: 'Cidade Exemplo', pasta: ['Municípios_CE'], atributos: {}, poligonos: [[anel(-5000, -5000, 5000, 5000)]], linhas: [], caixa: [X - 5000, Y - 5000, X + 5000, Y + 5000] }],
};
// a rede sai de 10 m do meio do rio e se afasta: com a borda em 7,5 e a faixa de 50 m, são 47,5 m de MT na APP
const REDE: Rede = {
  origem: 'dxf', vaos: [{ id: 'a', pts: [pt(10, 0), pt(310, 0)], camada: 'C', tipo: 'MT', situacao: 'novo', motivo: '' }],
  postes: [{ id: 'p1', ponto: pt(10, 0), numero: '1', novo: true, coordEscrita: null, etiqueta: null }, { id: 'p2', ponto: pt(310, 0), numero: '2', novo: true, coordEscrita: null, etiqueta: null }],
};
const MARGEM = { borda: [pt(7.5, -400), pt(7.5, 400)], larguraRio: 15, lado: 1 as const, ajustada: true };
const CASOS: [string, number, AreaConfirmada, BaseAreas][] = [
  ['da COGERH', 7, confirmarApp(comMargem(proporApps(REDE, BASE)[0], MARGEM)), BASE],
  ['do CAD', -1, confirmarApp(comMargem(proporRioCad([LINHA], REDE)!, MARGEM)), { ...BASE, areas: [] }],
  ['marcado à mão', -2, confirmarApp(proporRioManual(-2, 'Rio sem nome', MARGEM, REDE)!), { ...BASE, areas: [] }],
];

describe.each(CASOS)('rio %s nas saídas', (_n, id, app, base) => {
  const caso = calcularCaso(REDE, base, [app]);
  const rioNome = app.agua!.nome;
  const dados = dadosVazios();
  dados.obra.municipio = 'Cidade Exemplo';

  it('a água é a ajustada, e não precisa da base', () => {
    expect(app.aguaId).toBe(id);
    expect(aguaDaApp(app, { ...BASE, areas: [{ ...RIO, id }] })).toBe(app.agua);
    expect(aguaDaApp(app)).toBe(app.agua);
  });

  it('KML e SHP: uma camada do rio, em polígono, e nenhuma linha com o nome dele', () => {
    const cs = montarCamadas(OS, caso, REDE, [], base);
    expect(cs.map((c) => [c.nome, c.tipo])).toEqual([
      [`${OS} REDE MT`, 'linha'], [`${OS} POSTES`, 'ponto'], [`${OS} APP ${rioNome}`, 'poligono'], [`${OS} ${rioNome}`, 'poligono'], [`${OS} REDE EM APP ${rioNome} - POLÍGONO`, 'poligono'],
    ]);
    expect(cs[3].feicoes[0].geometria).toEqual(app.agua!.poligonos.map((aneis) => ({ t: 'poligono', aneis })));
    expect(unificar(OS, cs).kml.feicoes.filter((f) => f.name === rioNome && f.geometria.some((g) => g.t === 'linha'))).toEqual([]);
  });

  it('a conferência do zip não acha vermelho no que o site gerou', () => {
    const itens = conferirZip(montarPacote(OS, montarCamadas(OS, caso, REDE, [], base)));
    expect(itens.filter((i) => i.nivel === 'vermelho' && i.codigo !== 'DOCUMENTOS')).toEqual([]); // só o espacial: memorial e planilha não vão
  });

  it('planilha: APP de rio, sem a pessoa escolher; a escolha dela vale por cima', () => {
    const entrada = { os: OS, rede: REDE, caso, dados, empresa: EMPRESA, uc: null, arvores: [], limpeza: [], assinatura: null, base };
    expect(valoresDesejados(entrada).appRede).toEqual([OPCAO.appRio]);
    expect(valoresDesejados({ ...entrada, dados: { ...dados, tipoAgua: { [id]: 'lagoa' } } }).appRede).toEqual([OPCAO.appLagoa]);
  });

  it('planta: a água na legenda e o polígono ajustado na camada', () => {
    const e: EntradaPlanta = { caso, rede: REDE, uc: null, arvores: [], limpeza: [], os: OS, base, dados, empresa: EMPRESA, rt: RT, assinar: false, logoEnel: null, data: new Date(2026, 11, 17) };
    const p = montarPlanta(e);
    expect(p.legenda.map((l) => l.bloco)).toContain('AGUA');
    const agua = JSON.parse(camadasDaPlanta(e, p, { features: [] }).find((c) => c.bloco === 'AGUA')!.texto) as { features: { properties: { nome: string }; geometry: { type: string; coordinates: Pt[][] } }[] };
    expect(agua.features.map((f) => [f.properties.nome, f.geometry.type])).toEqual([[rioNome, 'Polygon']]);
    expect(agua.features[0].geometry.coordinates).toEqual(app.agua!.poligonos[0]);
  });

  it('os metros e os hectares são os mesmos no caso, no memorial e na planilha', () => {
    const iv = caso.intervencoes[0];
    expect(iv.metros.MT).toBeCloseTo(47.5, 1);
    const metros = Math.round(iv.metros.MT);
    const ha = iv.hectares.toLocaleString('pt-BR', { minimumFractionDigits: 4, maximumFractionDigits: 4 });
    const memorial = textoDoDocumento(montarMemorial({ os: OS, caso, rede: REDE, dados, empresa: EMPRESA, rt: RT, uc: null, arvores: [], limpeza: [], data: new Date(2026, 11, 17), assinar: false, imagens: {} }));
    expect(memorial).toContain(`${metros} m`);
    expect(memorial).toContain(ha);
    const r = preencherPlanilha(lerPlanilha(planilhaInventada({ linhaCabecalho: 4 }), 'SOB 0000000001_Planilha Padrão de Entrega Inventada_REV 09_20.03.2026.xlsm'), { os: OS, rede: REDE, caso, dados, empresa: EMPRESA, uc: null, arvores: [], limpeza: [], assinatura: null, base });
    // a Planilha Padrão não tem metros na APP: leva o total da rede e o "SIM" da APP
    expect(lerLinhaDaObra(lerPlanilha(r.bytes, r.nome))).toMatchObject({ metrosMT: '300', appRede: OPCAO.appRio });
    const planta = montarPlanta({ caso, rede: REDE, uc: null, arvores: [], limpeza: [], os: OS, base, dados, empresa: EMPRESA, rt: RT, assinar: false, logoEnel: null, data: new Date(2026, 11, 17) });
    const linha = planta.quadro.find((l) => `${l.medida}`.includes(`${metros}`));
    expect(linha?.ha).toContain(ha);
  });
});

describe('aviso de possível APP para rio fora da base', () => {
  const cad = proporRioCad([LINHA], REDE)!.agua;
  it('rio do CAD ou marcado à mão sem resposta avisa pelo nome, e some o "sem área"', () => {
    const base = { ...BASE, areas: [] };
    expect(calcularCaso(REDE, base, []).avisos.map((a) => a.codigo)).toContain('SEM_AREA');
    const caso = calcularCaso(REDE, base, [], {}, [cad, { ...cad, id: -2, nome: 'Riacho Fundo' }]);
    expect(caso.avisos.map((a) => a.codigo)).toEqual(['APP_POSSIVEL', 'APP_POSSIVEL']);
    expect(caso.avisos[0].texto).toBe(`Rede nova a menos de 100 m de Rio sem nome. ${TEXTOS.appCampo}`);
    expect(caso.avisos[1].texto).toContain('Riacho Fundo');
  });
});

const EMPRESA = { nome: 'Empresa Exemplo Ltda', cnpj: '00.000.000/0001-00', endereco: 'Rua Exemplo, 1', municipio: 'Cidade Exemplo', telefone: '(00) 0000-0000', email: 'contato@exemplo.com', logo: null };
const RT = { nome: 'Fulano de Tal', registro: '000000', rnp: '0000000000', email: 'rt@exemplo.com', assinatura: null };
