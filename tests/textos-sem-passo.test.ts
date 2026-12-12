import { describe, it, expect } from 'vitest';
import { ERRO_SEM_KMZ } from '../src/tela/estado.ts';
import { TEXTOS_FAIXA } from '../src/regras/textos.ts';
import { TEXTOS_GUIA } from '../src/regras/textos-guia.ts';

describe('textos sem "passo 1/2/3"', () => {
  it('ERRO_SEM_KMZ aponta para Bases do computador', () => {
    expect(ERRO_SEM_KMZ).toBe('Abra primeiro o KMZ de Áreas Protegidas em Bases do computador.');
  });
  it('mensagens do guardado apontam para Bases e para a fase Obra', () => {
    expect(TEXTOS_FAIXA.naoRepos).toContain('abra o projeto de novo na fase Obra, aba Projeto.');
    expect(TEXTOS_FAIXA.esperandoKmz).toContain('Carregue o KMZ em Bases do computador e ela volta sozinha.');
  });
  it('guia da Obra fala em aba Árvores', () => {
    const t = JSON.stringify(TEXTOS_GUIA.obra);
    expect(t).toContain('marque as árvores na aba Árvores.');
    expect(t).not.toContain('passo Árvores');
  });
});
