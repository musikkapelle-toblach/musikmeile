import { Component, computed, input } from '@angular/core';

/** Silhouette of one of the six Stelen, traced from the artist's sketches. Decorative. */
@Component({
  selector: 'app-stele',
  template: `
    <svg
      viewBox="0 0 100 250"
      [attr.width]="size()"
      [attr.height]="size() * 2.5"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse
        cx="50"
        cy="240"
        rx="36"
        ry="7"
        [attr.fill]="filled() ? '#00000022' : 'none'"
        [attr.stroke]="stroke()"
        stroke-width="2.5"
      />
      <g
        [attr.fill]="filled() ? color() : 'none'"
        [attr.stroke]="filled() ? 'none' : stroke()"
        stroke-width="3"
        stroke-linejoin="round"
      >
        @switch (nr()) {
          @case (1) {
            <path d="M16 36 L93 14 L85 48 C62 52 55 98 83 108 L72 236 L30 236 Z" />
          }
          @case (2) {
            <path d="M15 30 L92 10 L80 236 L30 236 L21 104 C46 98 46 56 16 52 Z" />
          }
          @case (3) {
            <path d="M18 48 L86 48 L76 236 L30 236 Z" />
            <circle cx="28" cy="24" r="8" />
            <circle cx="52" cy="13" r="8" />
            <circle cx="76" cy="24" r="8" />
            <path
              d="M25 30 L31 30 L40 48 L18 48 Z M49 19 L55 19 L62 48 L42 48 Z M73 30 L79 30 L86 48 L64 48 Z"
            />
          }
          @case (4) {
            <path
              d="M18 12 L90 20 L72 236 L36 236 C30 180 18 140 25 112 C33 88 52 62 44 46 C40 40 30 40 18 42 Z"
            />
          }
          @case (5) {
            <path d="M12 40 L88 12 L82 48 C52 54 50 100 70 130 C88 160 80 200 74 236 L30 236 Z" />
          }
          @case (6) {
            <path d="M24 30 L72 18 L66 236 L32 236 Z" />
            <path
              d="M6 58 L74 54 L86 44 L86 74 L74 64 L6 66 Z M4 86 L76 82 L90 70 L90 104 L76 92 L4 94 Z M4 116 L78 114 L94 98 L94 138 L78 124 L4 124 Z"
              [attr.fill]="filled() ? yellow : 'none'"
            />
          }
        }
      </g>
      @if (filled()) {
        <rect x="40" y="150" width="20" height="20" fill="#fff" opacity=".9" />
        <path
          d="M43 153h5v5h-5zM52 153h5v5h-5zM43 162h5v5h-5zM51 161h3v3h-3zM54 164h3v3h-3z"
          fill="#222"
        />
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-block;
      line-height: 0;
    }
  `,
})
export class SteleComponent {
  readonly nr = input.required<number>();
  /** Width in px; the height is 2.5 times the width. */
  readonly size = input(40);
  /** Filled in the Stele's colour, or drawn as an outline. */
  readonly filled = input(true);
  readonly stroke = input('#c8102e');

  protected readonly yellow = '#f9c21c';
  // The Stelen take the colours of the logo part they stand for.
  protected readonly color = computed(() => (this.nr() === 3 ? this.yellow : '#c8102e'));
}
