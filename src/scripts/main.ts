import { initI18n } from './i18n';
import { initMotionToggle, motionOn, onMotionChange } from './motion';
import { initMedia } from './media';
import { initNetwork } from './network';
import { initFilters } from './filters';
import { initLightbox } from './lightbox';
import { initYouTube } from './youtube';
import { initReveal } from './reveal';

export function boot() {
  initI18n();
  initMotionToggle();
  initMedia();
  initNetwork();
  initFilters();
  initLightbox();
  initYouTube();
  initReveal();
}

export { motionOn, onMotionChange };
