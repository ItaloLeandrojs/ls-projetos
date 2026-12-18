// Gavetas da barra de baixo do mapa: cada botão [data-gaveta=x] abre #mapa-g-x em cima dele, uma por vez.
// Fecha com o mesmo botão, Esc (o foco volta ao botão) ou clique fora da barra.
import { idMapa } from './marcacao.ts';

export function ligarGavetas(doca: HTMLElement): { fechar(): void } {
  const botoes = [...doca.querySelectorAll<HTMLButtonElement>('[data-gaveta]')];
  const gaveta = (b: HTMLButtonElement) => document.getElementById(idMapa(`g-${b.dataset.gaveta}`))!;
  const aberto = () => botoes.find((b) => b.getAttribute('aria-expanded') === 'true') ?? null;

  function fechar() {
    for (const b of botoes) {
      b.setAttribute('aria-expanded', 'false');
      gaveta(b).classList.remove('m-aberta');
    }
  }

  // põe a gaveta em cima do botão sem sair da janela; a barra pode estar com zoom (tela grande): as medidas da
  // tela são divididas pela escala
  function posicionar(b: HTMLButtonElement, g: HTMLElement) {
    const base = doca.closest<HTMLElement>('.m-base') ?? doca;
    const z = parseFloat(getComputedStyle(base).zoom) || 1;
    const db = doca.getBoundingClientRect();
    const bb = b.getBoundingClientRect();
    g.style.left = '0px';
    const w = g.offsetWidth;
    const meio = (bb.left + bb.width / 2 - db.left) / z;
    let x = meio - w / 2;
    x = Math.max(Math.min(x, (window.innerWidth - db.left) / z - w - 12), -db.left / z + 12);
    g.style.left = `${x}px`;
    g.style.setProperty('--origem', `${meio - x}px 100%`);
  }

  for (const b of botoes) {
    b.addEventListener('click', () => {
      const jaAberta = b.getAttribute('aria-expanded') === 'true';
      fechar();
      if (jaAberta) return;
      const g = gaveta(b);
      posicionar(b, g);
      b.setAttribute('aria-expanded', 'true');
      g.classList.add('m-aberta');
    });
  }
  document.addEventListener('keydown', (ev) => {
    const b = aberto();
    if (ev.key !== 'Escape' || !b) return;
    fechar();
    b.focus();
  });
  document.addEventListener('pointerdown', (ev) => {
    if (aberto() && !doca.contains(ev.target as Node)) fechar();
  });

  return { fechar };
}
