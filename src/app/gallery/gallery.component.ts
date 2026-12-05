import { Component, computed, ElementRef, input, signal, viewChild } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface GalleryImage {
  src: string;
  /** Translation key of the caption. */
  caption: string;
}

/**
 * Photo gallery of a Station page. Every photo sits whole in a frame of fixed aspect ratio, on a blurred
 * copy of itself, so photos of different formats never make the page jump. Swipe on touch screens,
 * arrow buttons elsewhere, thumbnails to jump, and a full-screen view.
 */
@Component({
  selector: 'app-gallery',
  imports: [TranslatePipe],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent {
  readonly images = input.required<GalleryImage[]>();
  /** CSS aspect ratio of the frame, e.g. '4 / 3', or '3 / 4' for portrait photos. */
  readonly ratio = input('4 / 3');

  protected readonly index = signal(0);
  protected readonly current = computed(() => this.images()[this.index()]);

  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private readonly lightbox = viewChild.required<ElementRef<HTMLDialogElement>>('lightbox');

  /** Follow the visitor's swipe. */
  protected onScroll() {
    const el = this.track().nativeElement;
    if (el.clientWidth) this.index.set(Math.round(el.scrollLeft / el.clientWidth));
  }

  protected go(i: number, smooth = true) {
    const n = Math.max(0, Math.min(this.images().length - 1, i));
    this.index.set(n);
    const el = this.track().nativeElement;
    el.scrollTo?.({ left: n * el.clientWidth, behavior: smooth ? 'smooth' : 'instant' });
  }

  protected open() {
    this.lightbox().nativeElement.showModal();
  }

  protected close() {
    this.lightbox().nativeElement.close();
  }

  /** A click on the dark area around the photo closes the full-screen view. */
  protected onLightboxClick(e: MouseEvent) {
    if (e.target === this.lightbox().nativeElement) this.close();
  }

  protected onLightboxKey(e: KeyboardEvent) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      this.go(this.index() + (e.key === 'ArrowLeft' ? -1 : 1), false);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      this.close();
    }
  }
}
