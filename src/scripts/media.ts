import { motionOn } from './motion';

const saveData = () => {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !!c?.saveData;
};

function attachSources(v: HTMLVideoElement) {
  if (v.dataset.loaded === '1') return;
  v.dataset.loaded = '1';
  const webm = v.dataset.webm;
  const mp4 = v.dataset.src;
  if (webm) {
    const s = document.createElement('source');
    s.src = webm;
    s.type = 'video/webm';
    v.appendChild(s);
  }
  if (mp4) {
    const s = document.createElement('source');
    s.src = mp4;
    s.type = 'video/mp4';
    v.appendChild(s);
  }
  v.load();
}

export function initMedia() {
  const videos = Array.from(document.querySelectorAll<HTMLVideoElement>('video[data-src]'));
  const visible = new Set<HTMLVideoElement>();

  const play = (v: HTMLVideoElement) => {
    if (!motionOn() || saveData() || document.hidden) return;
    attachSources(v);
    v.play()
      .then(() => v.classList.add('is-playing'))
      .catch(() => {});
  };
  const pause = (v: HTMLVideoElement) => {
    v.pause();
  };
  const sync = () => visible.forEach(play);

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
    { rootMargin: '120px 0px', threshold: 0.15 },
  );
  videos.forEach((v) => {
    v.addEventListener('error', () => v.classList.remove('is-playing'));
    io.observe(v);
  });

  document.addEventListener('visibilitychange', () => (document.hidden ? videos.forEach(pause) : sync()));
}
