import { Component } from '@angular/core';

/**
 * A quote as a card, with its source below a thin divider.
 * Usage: `<app-quote><span text>…</span><span cite>…</span></app-quote>`.
 */
@Component({
  selector: 'app-quote',
  template: `
    <figure class="q">
      <span class="quote-mark" aria-hidden="true">“</span>
      <blockquote><ng-content select="[text]" /></blockquote>
      <figcaption><ng-content select="[cite]" /></figcaption>
    </figure>
  `,
  styleUrl: './quote.component.scss',
})
export class QuoteComponent {}
