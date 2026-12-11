import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';

import { TicketButton } from '../../shared/ticket-button/ticket-button';

@Component({
  selector: 'app-hero',
  imports: [TicketButton],
  styleUrl: './hero.scss',
  templateUrl: './hero.html',
})
export class Hero {
  private readonly video = viewChild<ElementRef<HTMLVideoElement>>('heroVideo');
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const video = this.video()?.nativeElement;
      if (!video) {
        return;
      }

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      let isVisible = true;

      const syncPlayback = () => {
        if (reducedMotion.matches || !isVisible) {
          video.pause();
          return;
        }
        void video.play().catch(() => {});
      };

      const observer = new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting;
        syncPlayback();
      });
      observer.observe(video);

      reducedMotion.addEventListener('change', syncPlayback);
      syncPlayback();

      this.destroyRef.onDestroy(() => {
        observer.disconnect();
        reducedMotion.removeEventListener('change', syncPlayback);
      });
    });
  }
}
