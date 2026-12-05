import {
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
  afterNextRender,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { SteleComponent } from '../stele/stele.component';
import { ScrollProgress } from '../scroll-progress';
import { paddedNr, STATIONS, stationKeys } from '../stations/stations';

/**
 * The frame of every Station page. For the visitor at the Stele: the opener, three short facts and
 * the "Raten Sie mal" card. For the reader at home: the full original text (projected content),
 * a side column with a Stele that fills on scroll and the list of sections.
 */
@Component({
  selector: 'app-station-page',
  imports: [RouterLink, TranslatePipe, SteleComponent],
  templateUrl: './station-page.component.html',
  styleUrl: './station-page.component.scss',
})
export class StationPageComponent {
  readonly nr = input.required<number>();

  protected readonly station = computed(() => STATIONS[this.nr() - 1]);
  protected readonly keys = computed(() => stationKeys(this.nr()));
  protected readonly paddedNr = computed(() => paddedNr(this.nr()));
  /** The Station where the Musikmeile continues; none after the last one. */
  protected readonly next = computed(() => STATIONS[this.nr()] ?? null);
  protected readonly nextKeys = computed(() => stationKeys(this.nr() + 1));
  protected readonly nextPaddedNr = computed(() => paddedNr(this.nr() + 1));
  protected readonly progress = inject(ScrollProgress).progress;

  /** The quiz card shows its back (answer and explanation). */
  protected readonly flipped = signal(false);
  /** The back is rendered from the first flip on, so the answer can't be read before guessing. */
  protected readonly revealed = signal(false);

  protected flip() {
    this.revealed.set(true);
    this.flipped.update((f) => !f);
  }

  private readonly content = viewChild.required<ElementRef<HTMLElement>>('content');
  /** The subheadings of the full text, for the list of sections. */
  protected readonly sections = signal<string[]>([]);

  constructor() {
    const destroyRef = inject(DestroyRef);
    // The subheadings are translated asynchronously and change with the language: follow the DOM.
    afterNextRender(() => {
      const el = this.content().nativeElement;
      const collect = () => {
        const titles = this.headings().map((h) => h.textContent?.trim() ?? '');
        if (titles.join('\n') !== this.sections().join('\n')) this.sections.set(titles);
      };
      const observer = new MutationObserver(collect);
      observer.observe(el, { subtree: true, childList: true, characterData: true });
      destroyRef.onDestroy(() => observer.disconnect());
      collect();
    });
  }

  private headings(): HTMLElement[] {
    return [...this.content().nativeElement.querySelectorAll<HTMLElement>('h2')];
  }

  protected jump(i: number) {
    this.headings()[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
