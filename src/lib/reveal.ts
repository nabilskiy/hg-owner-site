const INITIAL_SCREENS = 2;
const STEP = 90;
const MAX_LOAD_DELAY = 900;
const MAX_SCROLL_DELAY = 360;

function show(elements: HTMLElement[], maxDelay: number): void {
  elements.forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${Math.min(index * STEP, maxDelay)}ms`);
    element.classList.add('is-revealed');
  });
}

export function initReveals(): void {
  document.documentElement.dataset.revealStarted = '1';
  const elements = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  if (elements.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    show(elements, MAX_LOAD_DELAY);
    return;
  }

  const limit = window.innerHeight * INITIAL_SCREENS;
  const first = elements.filter((element) => element.getBoundingClientRect().top < limit);
  const observer = new IntersectionObserver(
    (entries) => {
      const reached = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => entry.target as HTMLElement);
      reached.forEach((element) => observer.unobserve(element));
      show(reached, MAX_SCROLL_DELAY);
    },
    { rootMargin: '0px 0px -40px 0px' },
  );

  show(first, MAX_LOAD_DELAY);
  elements
    .filter((element) => !first.includes(element))
    .forEach((element) => observer.observe(element));
}
