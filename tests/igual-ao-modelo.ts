// Apoio dos testes do detalhamento: compara o DXF de saída com o modelo, par (código, valor) a par, e só aceita as mudanças que o
// site faz de propósito: (a) o valor das linhas com marca {{...}} (no mesmo lugar), (b) camadas e DASHED acrescentados antes do ENDTAB
// das tabelas LAYER e LTYPE e a contagem 70 delas, (c) entidades novas antes do ENDSEC de ENTITIES e (d) o valor do $HANDSEED.
// Devolve a lista de problemas (vazia = a saída é o modelo mais essas mudanças e nada além).
type Par = [string, string];
const pares = (ls: string[]): Par[] => { const r: Par[] = []; for (let i = 0; i + 1 < ls.length; i += 2) r.push([ls[i].trim(), ls[i + 1]]); return r; };
const ehIgual = (a: Par, b: Par): boolean => a[0] === b[0] && a[1] === b[1];

export function problemasContraOModelo(antes: string[], depois: string[]): string[] {
  const erros: string[] = [];
  if (antes.length % 2 !== depois.length % 2) erros.push('paridade do número de linhas diferente');
  const a = pares(antes), d = pares(depois);
  let i = 0, j = 0;
  let secao = '', tabela = '';
  const contagens: { tabela: string; antes: number; j: number }[] = [];
  const inseridos: Record<string, number> = { LTYPE: 0, LAYER: 0 };
  let seed: { antes: string; depois: string } | null = null;
  while (i < a.length) {
    const [ca, va] = a[i];
    // marca de seção e tabela (do modelo)
    if (ca === '2' && i > 0 && a[i - 1][0] === '0' && a[i - 1][1].trim() === 'SECTION') secao = va.trim();
    if (ca === '2' && i > 0 && a[i - 1][0] === '0' && a[i - 1][1].trim() === 'TABLE') tabela = va.trim();
    // pontos onde entram linhas novas: antes do ENDTAB de LTYPE/LAYER e do ENDSEC de ENTITIES
    const ponto = ca === '0' && va.trim() === 'ENDTAB' ? tabelaAtual(a, i) : ca === '0' && va.trim() === 'ENDSEC' && secao === 'ENTITIES' ? 'ENTITIES' : '';
    if (ponto && (ponto === 'LTYPE' || ponto === 'LAYER' || ponto === 'ENTITIES')) {
      const permitidos = ponto === 'ENTITIES' ? ['LWPOLYLINE', 'TEXT', 'MTEXT'] : [ponto];
      while (j < d.length && !ehIgual(d[j], a[i])) {
        if (d[j][0] === '0') {
          if (!permitidos.includes(d[j][1].trim())) erros.push(`entidade ou registro inesperado "${d[j][1]}" antes do fim de ${ponto} (par ${j})`);
          if (ponto !== 'ENTITIES') inseridos[ponto]++;
        }
        if (d[j][0] === '0' && ['ENDTAB', 'ENDSEC', 'SECTION', 'EOF'].includes(d[j][1].trim())) { erros.push(`fim de bloco fora do lugar (par ${j})`); break; }
        j++;
      }
    }
    if (j >= d.length) { erros.push(`a saída acabou antes do modelo (par ${i} do modelo)`); break; }
    const b = d[j];
    if (ehIgual(a[i], b)) { /* igual */ }
    else if (ca === b[0] && va.includes('{{') && !b[1].includes('{{')) { /* marca trocada, no mesmo lugar */ }
    else if (ca === '5' && i > 0 && a[i - 1][1].trim() === '$HANDSEED' && b[0] === '5') seed = { antes: va, depois: b[1] };
    else if (ca === '70' && (tabela === 'LTYPE' || tabela === 'LAYER') && b[0] === '70' && !contagens.some((c) => c.tabela === tabela)) {
      contagens.push({ tabela, antes: Number(va), j });
    } else { erros.push(`linha diferente do modelo no par ${i}: modelo ${JSON.stringify(a[i])}, saída ${JSON.stringify(b)}`); }
    i++; j++;
  }
  if (j < d.length) erros.push(`sobraram ${d.length - j} pares no fim da saída`);
  // o resto (linha solta no fim, depois do último par)
  if (antes.length % 2 === 1 && antes[antes.length - 1] !== depois[depois.length - 1]) erros.push('última linha diferente');
  for (const c of contagens) {
    if (Number(d[c.j][1]) !== c.antes + inseridos[c.tabela]) erros.push(`contagem 70 de ${c.tabela}: ${d[c.j][1]}, esperado ${c.antes + inseridos[c.tabela]}`);
  }
  if (seed && !(parseInt(seed.depois.trim(), 16) > parseInt(seed.antes.trim(), 16))) erros.push('$HANDSEED não cresceu');
  return erros;
}

/** Nome da tabela a que pertence o ENDTAB do par i (o último TABLE antes dele). */
function tabelaAtual(a: Par[], i: number): string {
  for (let k = i - 1; k > 0; k--) if (a[k][0] === '2' && a[k - 1][0] === '0' && a[k - 1][1].trim() === 'TABLE') return a[k][1].trim();
  return '';
}
