import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { linhasDaEntrega, OBRIGATORIOS, papelDoItem } from '../src/tela/entrega.ts';
import type { ArquivoSolto, Papel } from '../src/nucleo/kit.ts';
import type { ItemConferencia } from '../src/nucleo/conferir.ts';
import type { Nivel } from '../src/nucleo/tipos.ts';
import { OBRIGATORIOS_KIT } from '../src/regras/textos-memorial.ts';

const SEM = { temPoda: false, ucEmArea: false };
const solto = (papel: Papel | null, nome = `${papel ?? 'x'}.pdf`): ArquivoSolto => ({ nome, bytes: new Uint8Array(), papel });
const it_ = (nivel: Nivel, codigo: string, titulo = 't'): ItemConferencia => ({ nivel, codigo, titulo, porque: 'p', comoCorrigir: 'c', arquivos: [] });
const linha = (ls: ReturnType<typeof linhasDaEntrega>, p: Papel) => ls.find((l) => l.papel === p)!;
const TODOS = OBRIGATORIOS.map((p) => solto(p));

describe('linhasDaEntrega', () => {
  it('sem nada solto: 9 linhas em falta, na ordem de OBRIGATORIOS', () => {
    const ls = linhasDaEntrega([], null, SEM);
    expect(OBRIGATORIOS).toEqual(['memorial-pdf', 'art', 'cvt', 'cad-dwg', 'cad-pdf', 'planta-dwg', 'planta-pdf', 'planilha-xlsm', 'planilha-pdf']);
    expect(ls.map((l) => l.papel)).toEqual(OBRIGATORIOS);
    expect(ls.every((l) => l.situacao === 'falta' && l.obrigatorio && l.arquivos.length === 0 && !l.repetido)).toBe(true);
    expect(ls[0]!.nome).toBe(OBRIGATORIOS_KIT['memorial-pdf'].nome);
  });

  it('METROS vermelho sem arquivos: memorial em pare, planilha e planta não mudam', () => {
    const ls = linhasDaEntrega([solto('memorial-pdf'), solto('planilha-xlsm'), solto('planta-pdf')], [it_('vermelho', 'METROS')], SEM);
    expect(linha(ls, 'memorial-pdf').situacao).toBe('pare');
    expect(linha(ls, 'planilha-xlsm').situacao).toBe('no-kit');
    expect(linha(ls, 'planta-pdf').situacao).toBe('no-kit');
  });

  it('item vermelho de um papel sem arquivo continua em falta', () => {
    const ls = linhasDaEntrega([], [it_('vermelho', 'METROS')], SEM);
    expect(linha(ls, 'memorial-pdf').situacao).toBe('falta');
  });

  it('ART e CVT soltas e conferência toda verde: no-kit, nunca conferido', () => {
    const ls = linhasDaEntrega(TODOS, [it_('verde', 'DOCUMENTOS', 'tudo'), it_('verde', 'METROS')], SEM);
    expect(linha(ls, 'art').situacao).toBe('no-kit');
    expect(linha(ls, 'cvt').situacao).toBe('no-kit');
    expect(linha(ls, 'memorial-pdf').situacao).toBe('conferido');
  });

  it('conferido só com verde do papel: memorial, planilha-xlsm e planta-pdf', () => {
    const conf = [it_('verde', 'METROS'), it_('verde', 'PLANILHA_APP'), it_('verde', 'PLANTA_OS')];
    const ls = linhasDaEntrega(TODOS, conf, SEM);
    expect(['memorial-pdf', 'planilha-xlsm', 'planta-pdf'].map((p) => linha(ls, p as Papel).situacao)).toEqual(['conferido', 'conferido', 'conferido']);
    expect(linha(ls, 'planta-dwg').situacao).toBe('no-kit');
  });

  it('memorial sem nenhum item dele na conferência: no-kit', () => {
    const ls = linhasDaEntrega(TODOS, [it_('verde', 'PLANILHA_APP')], SEM);
    expect(linha(ls, 'memorial-pdf').situacao).toBe('no-kit');
  });

  it('amarelo vira confira, e vermelho ganha do amarelo', () => {
    const a = linhasDaEntrega(TODOS, [it_('amarelo', 'CEP')], SEM);
    expect(linha(a, 'memorial-pdf').situacao).toBe('confira');
    const b = linhasDaEntrega(TODOS, [it_('amarelo', 'CEP'), it_('vermelho', 'OS'), it_('verde', 'RT')], SEM);
    expect(linha(b, 'memorial-pdf').situacao).toBe('pare');
  });

  it('item de falta (DOCUMENTOS) cai no papel que falta', () => {
    const ls = linhasDaEntrega([solto('art')], [it_('vermelho', 'DOCUMENTOS', 'Falta: ART')], SEM);
    expect(linha(ls, 'art').situacao).toBe('pare');
  });

  it('sem conferência com arquivo: recebido', () => {
    const ls = linhasDaEntrega([solto('art')], null, SEM);
    expect(linha(ls, 'art').situacao).toBe('recebido');
    expect(linha(ls, 'cvt').situacao).toBe('falta');
  });

  it('conferência com item KIT (kit nem montado): arquivo fica em recebido', () => {
    const ls = linhasDaEntrega([solto('memorial-pdf'), solto('art')], [it_('vermelho', 'KIT', 'O kit não foi montado'), it_('vermelho', 'METROS')], SEM);
    expect(linha(ls, 'memorial-pdf').situacao).toBe('recebido');
    expect(linha(ls, 'art').situacao).toBe('recebido');
    expect(linha(ls, 'cvt').situacao).toBe('falta');
  });

  it('dois PDFs como cad-pdf: repetido true; duas ART, duas plantas-imagem e duas de regularidade: false', () => {
    const ls = linhasDaEntrega(
      [solto('cad-pdf', 'a.pdf'), solto('cad-pdf', 'b.pdf'), solto('art', 'a.pdf'), solto('art', 'b.pdf'),
        solto('planta-imagem', 'a.png'), solto('planta-imagem', 'b.png'), solto('regularidade', 'a.pdf'), solto('regularidade', 'b.pdf')],
      null, SEM);
    expect(linha(ls, 'cad-pdf')).toMatchObject({ repetido: true, arquivos: ['a.pdf', 'b.pdf'] });
    expect(linha(ls, 'art').repetido).toBe(false);
    expect(linha(ls, 'art').arquivos).toHaveLength(2);
    expect(linha(ls, 'planta-imagem').repetido).toBe(false);
    expect(linha(ls, 'regularidade').repetido).toBe(false);
  });

  it('com poda: linha poda não obrigatória em falta; sem poda: não aparece', () => {
    const com = linhasDaEntrega([], null, { temPoda: true, ucEmArea: false });
    expect(linha(com, 'poda')).toMatchObject({ obrigatorio: false, situacao: 'falta', nome: OBRIGATORIOS_KIT.poda.nome });
    expect(com.some((l) => l.papel === 'regularidade')).toBe(false);
    const sem = linhasDaEntrega([], null, SEM);
    expect(sem.some((l) => l.papel === 'poda')).toBe(false);
  });

  it('regularidade pelo ctx; poda e regularidade também aparecem com arquivo solto', () => {
    expect(linha(linhasDaEntrega([], null, { temPoda: false, ucEmArea: true }), 'regularidade').situacao).toBe('falta');
    const ls = linhasDaEntrega([solto('poda'), solto('regularidade')], null, SEM);
    expect(linha(ls, 'poda')).toMatchObject({ obrigatorio: false, situacao: 'recebido' });
    expect(linha(ls, 'regularidade')).toMatchObject({ obrigatorio: false, situacao: 'recebido' });
  });

  it('memorial-docx e planta-imagem: só com arquivo solto, não obrigatórios, nomes próprios', () => {
    expect(linhasDaEntrega([], null, SEM).some((l) => l.papel === 'memorial-docx' || l.papel === 'planta-imagem')).toBe(false);
    const ls = linhasDaEntrega([solto('memorial-docx', 'm.docx'), solto('planta-imagem', 'p.png')], null, SEM);
    expect(linha(ls, 'memorial-docx')).toMatchObject({ nome: 'Memorial em Word', obrigatorio: false, situacao: 'recebido' });
    expect(linha(ls, 'planta-imagem')).toMatchObject({ nome: 'Imagem da planta', obrigatorio: false, situacao: 'recebido' });
  });

  it('ordem: obrigatórios, depois memorial-docx, planta-imagem, poda, regularidade', () => {
    const ls = linhasDaEntrega([solto('regularidade'), solto('poda'), solto('planta-imagem'), solto('memorial-docx')], null, SEM);
    expect(ls.map((l) => l.papel)).toEqual([...OBRIGATORIOS, 'memorial-docx', 'planta-imagem', 'poda', 'regularidade']);
  });

  it('arquivo sem papel não vira linha', () => {
    const ls = linhasDaEntrega([solto(null)], null, SEM);
    expect(ls).toHaveLength(9);
    expect(ls.every((l) => l.situacao === 'falta')).toBe(true);
  });
});

describe('papelDoItem', () => {
  it('Falta: <nome> aponta o papel; o verde de tudo e nome desconhecido são null', () => {
    expect(papelDoItem(it_('vermelho', 'DOCUMENTOS', 'Falta: ART'))).toBe('art');
    expect(papelDoItem(it_('vermelho', 'DOCUMENTOS', `Falta: ${OBRIGATORIOS_KIT.poda.nome}`))).toBe('poda');
    expect(papelDoItem(it_('verde', 'DOCUMENTOS', 'Todos os documentos estão no kit'))).toBeNull();
    expect(papelDoItem(it_('vermelho', 'DOCUMENTOS', 'Falta: coisa nenhuma'))).toBeNull();
  });
  it('planta, planilha e memorial', () => {
    expect(papelDoItem(it_('vermelho', 'PLANTA_IMAGEM'))).toBe('planta-dwg');
    expect(papelDoItem(it_('amarelo', 'PLANTA_IMAGEM_SEM_MARCA'))).toBe('planta-dwg');
    expect(papelDoItem(it_('amarelo', 'PLANTA_OS'))).toBe('planta-pdf');
    expect(papelDoItem(it_('vermelho', 'PLANILHA'))).toBe('planilha-xlsm');
    expect(papelDoItem(it_('vermelho', 'PLANILHA_APP'))).toBe('planilha-xlsm');
    expect(papelDoItem(it_('vermelho', 'METROS'))).toBe('memorial-pdf');
    expect(papelDoItem(it_('amarelo', 'MEMORIAL_DOCX'))).toBe('memorial-pdf');
    expect(papelDoItem(it_('amarelo', 'KIT'))).toBeNull();
    expect(papelDoItem(it_('amarelo', 'KML'))).toBeNull();
  });
});

// ---- todo código emitido pelos fontes tem destino ----
const fonte = (f: string): string => readFileSync(new URL(`../src/nucleo/${f}`, import.meta.url), 'utf8');
function codigos(texto: string): Set<string> {
  const s = new Set<string>();
  const res = [/\bitem\(\s*[^,()]+,\s*'([A-Z][A-Z_]*)'/g, /\bverde\(\s*'([A-Z][A-Z_]*)'/g, /\bcodigo:\s*'([A-Z][A-Z_]*)'/g];
  for (const re of res) for (const m of texto.matchAll(re)) s.add(m[1]!);
  return s;
}

describe('destino dos códigos', () => {
  const texto = codigos(fonte('conferir-texto.ts'));
  const planta = codigos(fonte('conferir-planta.ts'));
  const kit = codigos(fonte('kit.ts'));
  const destino = (c: string) => papelDoItem(it_('amarelo', c));

  it('a extração achou uma quantidade plausível, com os de 2 letras e os da lista vegetacao', () => {
    expect(texto.size).toBeGreaterThanOrEqual(22);
    for (const c of ['OS', 'RT', 'PLANILHA_PODA', 'PLANILHA_SUPRESSAO', 'PLANILHA_ASSUNTO', 'METROS']) expect(texto.has(c), c).toBe(true);
    expect(planta.size).toBeGreaterThanOrEqual(10);
    expect(kit.size).toBeGreaterThanOrEqual(6);
  });
  it('todo código de conferir-texto e conferir-planta tem destino não nulo', () => {
    for (const c of [...texto, ...planta]) expect(destino(c), c).not.toBeNull();
  });
  it('kit.ts: DOCUMENTOS é null sem título de falta; os outros têm destino', () => {
    for (const c of kit) {
      if (c === 'DOCUMENTOS') expect(destino(c)).toBeNull();
      else expect(destino(c), c).not.toBeNull();
    }
  });
});
