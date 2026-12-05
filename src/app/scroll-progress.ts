import { Injectable, signal } from '@angular/core';

/** How far the visitor has scrolled through the current page, from 0 to 1. */
@Injectable({ providedIn: 'root' })
export class ScrollProgress {
  private readonly value = signal(0);
  readonly progress = this.value.asReadonly();

  constructor() {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      this.value.set(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
  }
}
