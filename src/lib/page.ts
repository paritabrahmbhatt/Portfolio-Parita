// Menu and active section. The page is fully readable without this file.

const menu = document.querySelector<HTMLButtonElement>('.menu');
const nav = document.querySelector<HTMLElement>('#nav');

function setMenu(open: boolean) {
  menu?.setAttribute('aria-expanded', String(open));
  nav?.classList.toggle('open', open);
}

if (menu && nav) {
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', (e) => {
    if (!(e.target as HTMLElement).closest('.top')) setMenu(false);
  });

  const sections = [...document.querySelectorAll<HTMLElement>('[data-spy]')];
  const links = new Map([...nav.querySelectorAll('a')].map((a) => [a.hash.slice(1), a]));
  const label = document.querySelector<HTMLElement>('[data-current]');
  let queued = false;

  const update = () => {
    queued = false;
    const line = innerHeight * 0.35;
    const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const current = atEnd ? sections.at(-1) : sections.filter((s) => s.getBoundingClientRect().top <= line).at(-1);
    for (const [id, a] of links) {
      if (id === current?.id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
    if (label) label.textContent = (current && links.get(current.id)?.textContent) || 'Menu';
  };
  const queue = () => {
    if (!queued) requestAnimationFrame(update);
    queued = true;
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
}

// Print with every note open.
addEventListener('beforeprint', () => document.querySelectorAll('details').forEach((d) => (d.open = true)));
