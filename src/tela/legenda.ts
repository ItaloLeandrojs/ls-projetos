// Legenda "No mapa" fechável: em tela pequena vira o botão "Legenda" ao lado de Ajustar tela.
/** Consulta de tela pequena (a legenda cobriria os botões do mapa). */
export const TELA_PEQUENA = '(max-width: 999px), (max-height: 559px)';

/** Liga o botão e a caixa da legenda. Devolve a função que desliga. `consulta` é o `window.matchMedia` (injetável nos testes). */
export function ligarLegenda(botao: HTMLButtonElement, caixa: HTMLElement, consulta: (q: string) => MediaQueryList): () => void {
  const mq = consulta(TELA_PEQUENA);
  let pequena = false;
  let aberta = false;

  const desenhar = (): void => {
    botao.hidden = !pequena;
    botao.setAttribute('aria-expanded', pequena && aberta ? 'true' : 'false');
    caixa.hidden = pequena && !aberta;
    if (pequena && aberta) {
      caixa.setAttribute('data-por-cima', '');
      caixa.setAttribute('tabindex', '0'); // rola por dentro: precisa de foco pelo teclado
      posicionar();
    } else {
      caixa.removeAttribute('data-por-cima');
      caixa.removeAttribute('tabindex');
      caixa.style.removeProperty('--topo-legenda');
    }
  };
  // a legenda fica logo abaixo dos botões (que podem quebrar em mais de uma linha)
  const posicionar = (): void => {
    const barra = botao.parentElement;
    if (barra && barra.offsetHeight) caixa.style.setProperty('--topo-legenda', `${barra.offsetTop + barra.offsetHeight + 8}px`);
  };
  const fechar = (devolverFoco: boolean): void => {
    if (!aberta) return;
    aberta = false;
    desenhar();
    if (devolverFoco) botao.focus();
  };

  const aoClicar = (): void => { aberta = !aberta; desenhar(); };
  const aoTecla = (e: KeyboardEvent): void => {
    if (e.key !== 'Escape' || !pequena || !aberta) return;
    // só devolve o foco se ele estava na legenda, no botão ou solto (não rouba o foco de outro diálogo)
    const foco = document.activeElement;
    fechar(!foco || foco === document.body || foco === botao || caixa.contains(foco));
  };
  // clique fora da caixa e do botão fecha, sem mexer no foco
  const aoClicarFora = (e: MouseEvent): void => {
    const alvo = e.target as Node | null;
    if (!pequena || !aberta || !alvo || caixa.contains(alvo) || botao.contains(alvo)) return;
    fechar(false);
  };
  // trocar de fase fecha a legenda (nas fases Documentos e Kit ela nem existe)
  const obs = new MutationObserver(() => fechar(false));
  obs.observe(document.body, { attributes: true, attributeFilter: ['data-fase'] });
  const aoMudar = (e: { matches: boolean }): void => { pequena = e.matches; aberta = false; desenhar(); };

  pequena = mq.matches;
  botao.setAttribute('aria-controls', caixa.id);
  botao.addEventListener('click', aoClicar);
  document.addEventListener('keydown', aoTecla);
  document.addEventListener('click', aoClicarFora);
  mq.addEventListener('change', aoMudar);
  window.addEventListener('resize', posicionar);
  desenhar();

  return () => {
    botao.removeEventListener('click', aoClicar);
    document.removeEventListener('keydown', aoTecla);
    document.removeEventListener('click', aoClicarFora);
    obs.disconnect();
    mq.removeEventListener('change', aoMudar);
    window.removeEventListener('resize', posicionar);
  };
}
