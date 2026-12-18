import { describe, it, expect } from 'vitest';
import { ERRO_SEM_KMZ } from '../src/tela/estado.ts';
import { TEXTOS_FAIXA } from '../src/regras/textos.ts';
import { TEXTOS_GUIA } from '../src/regras/textos-guia.ts';
import { TEXTOS_CASO_SALVO, TEXTOS_ESTADO_KIT, TEXTOS_PAINEL_KIT } from '../src/regras/textos-memorial.ts';
import { TEXTOS_PLANTA } from '../src/regras/textos-planta.ts';
import { readFileSync } from 'node:fs';

describe('textos sem "passo 1/2/3"', () => {
  it('ERRO_SEM_KMZ aponta para Bases do computador', () => {
    expect(ERRO_SEM_KMZ).toBe('Abra primeiro o KMZ de Áreas Protegidas em Bases do computador.');
  });
  it('mensagens do guardado apontam para Bases e para a fase Obra', () => {
    expect(TEXTOS_FAIXA.naoRepos).toContain('abra o projeto de novo na fase Obra, aba Projeto.');
    expect(TEXTOS_FAIXA.esperandoKmz).toContain('Carregue o KMZ em Bases do computador e ela aparece pronta em Continuar.');
  });
  it('guia da Obra fala em aba Árvores', () => {
    const t = JSON.stringify(TEXTOS_GUIA.obra);
    expect(t).toContain('marque as árvores na aba Árvores.');
    expect(t).not.toContain('passo Árvores');
  });
  it('caso salvo e kit apontam para Bases, fase Obra e fase Caso', () => {
    expect(TEXTOS_CASO_SALVO.semProjeto).toBe('Abra o KMZ (em Bases do computador) e o projeto da obra (fase Obra) antes de abrir o caso salvo.');
    expect(TEXTOS_ESTADO_KIT.comoSemRegional).toBe('Escolha a regional na fase Caso, aba Dados da obra.');
    expect(TEXTOS_ESTADO_KIT.vermelhoAntesDoKit).toBe('Resolva os avisos vermelhos do caso e dos dados da obra (fase Caso) antes de montar o kit');
    expect(TEXTOS_PAINEL_KIT.comoNaoAssinado).toBe('Corrija os vermelhos (na fase Caso: abas Áreas e avisos e Dados da obra) e baixe o memorial e a planilha de novo.');
    expect(TEXTOS_PAINEL_KIT.comoSemAssinatura).toBe('Guarde a imagem PNG da assinatura em "Guardado neste computador", na fase Caso, aba Dados da obra.');
  });
  it('planta e conferir apontam para a fase Caso', () => {
    expect(TEXTOS_PLANTA.semUcComo).toBe('Marque a UC na fase Caso, aba UC, e gere a planta de novo.');
    const c = readFileSync('src/nucleo/conferir-texto.ts', 'utf8');
    expect(c).toContain("abra a obra no site com o KML da rede deste zip, até a fase Caso.");
    expect(c).toContain('Abra o projeto desta obra na fase Obra, ou monte o zip');
    expect(c).toContain('Marque a UC na fase Caso, aba UC, e confira o kit de novo.');
    expect(c).not.toContain('nos passos 1 e 2');
    expect(c).not.toContain('passo 5a e confira');
    expect(c).toContain('a UC não foi marcada na fase Caso (aba UC), então');
    expect(c).not.toContain('marcada no passo 5a');
  });
  it('aviso da planilha sem UC aponta para a fase Caso', () => {
    const p = readFileSync('src/regras/planilha.ts', 'utf8');
    expect(p).toContain("assuntoSemUc: 'UC não marcada na fase Caso (aba UC): ");
  });
  it('guia do Caso fala em abas UC e Dados da obra', () => {
    const t = JSON.stringify(TEXTOS_GUIA.caso);
    expect(t).toContain('Depois, preencha as abas UC e Dados da obra.');
    expect(t).not.toContain('preencha a UC do cliente');
  });
  it('legenda da aba Áreas e avisos fala em aviso da rede', () => {
    const p = readFileSync('src/tela/painel.ts', 'utf8');
    expect(p).toContain('resolva o aviso vermelho da rede');
    expect(p).not.toContain('resolva o aviso vermelho do passo 3');
  });
  it('textos dos passos 5 a 7 apontam para a fase Caso, as abas de Documentos e a fase Kit', () => {
    expect(TEXTOS_PLANTA.semLogoEnelComo).toBe('Escolha a imagem do logo da Enel na aba Planta e gere a planta de novo.');
    const m = readFileSync('src/regras/textos-memorial.ts', 'utf8');
    expect(m).toContain('preenchida pelo site na fase Documentos, aba Baixar.');
    expect(m).toContain('que a conferência da fase Kit acusa.');
    expect(m).not.toContain('pelo site no passo 6.');
    expect(m).not.toContain('conferência do passo 7 acusa');
    const c = readFileSync('src/nucleo/conferir.ts', 'utf8');
    expect(c).toContain('como o site grava na fase Documentos, aba Baixar.');
    expect(c).not.toContain('como o site grava no passo 6.');
    const k = readFileSync('src/tela/painel-kit.ts', 'utf8');
    expect(k).toContain('Ainda sem as imagens: elas entram na aba Figuras.');
    const s = readFileSync('src/tela/painel-sop.ts', 'utf8');
    expect(s).toContain('o aviso da faixa na fase Caso conta até');
  });
  it('guia dos Documentos fala nas quatro abas e nas duas vezes do memorial', () => {
    const t = JSON.stringify(TEXTOS_GUIA.documentos);
    for (const aba of ['Baixar', 'Figuras', 'Planta', 'SOP']) expect(t).toContain(aba);
    expect(t).toContain('duas vezes');
    expect(t).not.toMatch(/passo \d|—/);
  });
});
