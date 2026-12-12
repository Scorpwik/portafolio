import { motionOn, onMotionChange } from './motion';

const saveData = () => {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !!c?.saveData;
};

export function initMedia() {
  const videos = Array.from(document.querySelectorAll<HTMLVideoElement>('video[data-src]'));
  const visible = new Set<HTMLVideoElement>();

  const play = (v: HTMLVideoElement) => {
    if (!motionOn() || saveData() || document.hidden) return;
    if (!v.getAttribute('src')) v.src = v.dataset.src as string;
    v.play()
      .then(() => v.classList.add('is-playing'))
      .catch(() => {});
  };
  const pause = (v: HTMLVideoElement) => {
    v.pause();
  };
  const sync = () => visible.forEach((v) => (motionOn() ? play(v) : pause(v)));

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) {
          visible.add(v);
          play(v);
        } else {
          visible.delete(v);
          pause(v);
        }
      }
    },
    { rootMargin: '80px 0px', threshold: 0.15 },
  );
  videos.forEach((v) => {
    v.addEventListener('error', () => v.classList.remove('is-playing'));
    io.observe(v);
  });

  onMotionChange(() => {
    if (!motionOn()) videos.forEach((v) => v.classList.remove('is-playing'));
    sync();
  });
  document.addEventListener('visibilitychange', () => (document.hidden ? videos.forEach(pause) : sync()));

  const marquee = document.querySelector('.marquee');
  if (marquee) {
    new IntersectionObserver(([e]) => marquee.classList.toggle('paused', !e.isIntersecting)).observe(marquee);
  }
}
