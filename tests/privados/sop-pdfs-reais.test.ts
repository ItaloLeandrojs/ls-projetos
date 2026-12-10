import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PRIVADOS } from './caminhos.ts';
import { conferirSop } from '../../src/nucleo/zip-sop.ts';
import type { OcupacaoSop } from '../../src/nucleo/sop.ts';
import { lerConteudoNoNode } from '../ajuda/pdf-simples.ts';

// conferência pelo conteúdo dos PDFs das 3 obras reais: croqui com a foto e CAD geral com o limite da faixa
const SOP = join(PRIVADOS, 'sop');
const OBRAS = ['obra-travessia', 'obra-paralelismo', 'obra-transversal'].map((o) => join(SOP, o)).filter((d) => existsSync(d));
const acha = (dir: string, re: RegExp): string[] => readdirSync(dir).filter((n) => re.test(n) && n.toLowerCase().endsWith('.pdf')).map((n) => join(dir, n));
const o = { tipo: 'paralelismo', kmIni: 0, kmFim: 0, metros: 0 } as OcupacaoSop;

describe.skipIf(OBRAS.length === 0)('PDFs reais da SOP', () => {
  it('cada croqui tem a foto (imagem de 10% da página ou mais)', async () => {
    const croquis = OBRAS.flatMap((d) => acha(d, /^CROQUI/i));
    expect(croquis.length).toBeGreaterThan(0);
    for (const f of croquis) {
      const c = await lerConteudoNoNode(new Uint8Array(readFileSync(f)));
      expect(c.temFoto, f).toBe(true);
      const nome = 'CROQUI DE LOCALIZAÇÃO.pdf';
      const itens = conferirSop(['croqui-pdf'], o, [{ nome, tamanho: 500 * 1024 }], undefined, { [nome]: c });
      expect(itens.map((i) => i.codigo)).not.toContain('SOP_CROQUI_SEM_FOTO');
    }
  }, 60_000);

  it('cada CAD geral em PDF traz LIMITE DA FAIXA', async () => {
    const cads = OBRAS.flatMap((d) => acha(d, /CAD_GERAL/i));
    expect(cads.length).toBeGreaterThan(0);
    for (const f of cads) {
      const c = await lerConteudoNoNode(new Uint8Array(readFileSync(f)));
      const nome = 'CAD GERAL.pdf';
      const itens = conferirSop(['cad-geral-pdf'], o, [{ nome, tamanho: 500 * 1024 }], undefined, { [nome]: c });
      expect(itens.map((i) => i.codigo), f).not.toContain('SOP_CAD_GERAL_SEM_LIMITE');
    }
  }, 120_000);
});
