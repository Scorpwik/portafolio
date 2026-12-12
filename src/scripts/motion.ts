import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export function initMotion(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    document.documentElement.classList.add('motion-reduced');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({
    lerp: 0.09,
    smoothWheel: true,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 28,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });

  gsap.utils.toArray<HTMLElement>('[data-case]').forEach((el) => {
    const media = el.querySelector<HTMLElement>('[data-media]');
    if (media) {
      gsap.fromTo(
        media,
        { yPercent: -6 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    }

    gsap.to(el, {
      scale: 0.94,
      filter: 'brightness(0.62)',
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  });

  const rail = document.querySelector<HTMLElement>('[data-rail]');
  const track = document.querySelector<HTMLElement>('[data-rail-track]');
  if (rail && track && window.matchMedia('(min-width: 900px)').matches) {
    rail.style.overflowX = 'hidden';
    gsap.to(track, {
      x: () => -(track.scrollWidth - rail.clientWidth),
      ease: 'none',
      scrollTrigger: {
        trigger: rail,
        start: 'top 8%',
        end: () => `+=${Math.max(track.scrollWidth - rail.clientWidth, 400)}`,
        scrub: 0.55,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
  }

  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    const onMove = (event: PointerEvent) => {
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
    };
    const reset = () => {
      card.style.transform = 'perspective(900px) rotateX(0) rotateY(0)';
    };
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerleave', reset);
  });
}
