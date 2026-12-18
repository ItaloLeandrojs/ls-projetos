// Guarda os últimos resultados de uma conta cara, para não refazer o que não mudou entre dois ajustes.
// A chave tem TODAS as entradas: os objetos grandes (base, estradinhas, chegada) pelo próprio objeto (a tela
// só troca o objeto quando ele muda) e o resto pelo valor. O resultado é devolvido como foi calculado: quem usa
// não pode mexer nele (nenhum chamador mexe; os DXF iguais conferem).
export function lembrar<A extends unknown[], R>(
  conta: (...a: A) => R, chave: (...a: A) => { objetos: unknown[]; valores: unknown }, quantos = 3,
): (...a: A) => R {
  const guardados: { objetos: unknown[]; valores: string; r: R }[] = [];
  return (...a: A) => {
    const c = chave(...a);
    const valores = JSON.stringify(c.valores);
    const achado = guardados.find((g) => g.valores === valores && g.objetos.length === c.objetos.length && g.objetos.every((o, i) => o === c.objetos[i]));
    if (achado) return achado.r;
    const r = conta(...a);
    guardados.unshift({ objetos: c.objetos, valores, r });
    guardados.length = Math.min(guardados.length, quantos);
    return r;
  };
}
