import { Component, computed, inject, input, signal } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

/** One event of a chronicle, or one term of office. */
export interface TimelineEntry {
  /** The year (or years) of an event, or the name of an office holder. */
  title: string;
  /** Translation key of the event's text. Entries with a text make a chronicle. */
  text?: string;
  /** Photo of the event. */
  image?: string;
  /** Term of office; no `to` means the term is still running. */
  from?: number;
  to?: number;
}

/** Eras of the chronicle: an entry belongs to the first era that ends after its year. Names are drafts. */
const ERAS = [
  { end: 1880, name: 'timeline.era1' },
  { end: 1946, name: 'timeline.era2' },
  { end: 1980, name: 'timeline.era3' },
  { end: 2000, name: 'timeline.era4' },
  { end: Infinity, name: 'timeline.era5' },
];

interface Person {
  name: string;
  terms: { from: number; to: number; open: boolean }[];
  years: number;
}

const years = (title: string) => (title.match(/\d{4}/g) ?? []).map(Number);

/**
 * A timeline in one of two layouts, picked from the data:
 * - entries with a text (the Station 2 chronicle): era tabs, one line per event, tap to expand;
 * - entries with a term only (Obmänner, Kapellmeister): one row per person, bars on a shared year axis.
 */
@Component({
  selector: 'app-timeline',
  imports: [TranslatePipe],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss',
})
export class TimelineComponent {
  readonly title = input<string>();
  readonly entries = input.required<TimelineEntry[]>();

  protected readonly isChronicle = computed(() => this.entries().some((e) => !!e.text));

  // --- Chronicle ---
  protected readonly eraIdx = signal(0);
  protected readonly openIdx = signal<number | null>(null);

  protected readonly eras = computed(() =>
    ERAS.map((era, i) => ({
      name: era.name,
      entries: this.entries().filter((e) => {
        const y = years(e.title)[0];
        return y < era.end && (i === 0 || y >= ERAS[i - 1].end);
      }),
    }))
      .filter((era) => era.entries.length)
      .map((era) => ({
        ...era,
        range: `${years(era.entries[0].title)[0]}–${Math.max(...years(era.entries[era.entries.length - 1].title))}`,
      })),
  );
  protected readonly era = computed(() => this.eras()[this.eraIdx()]);
  protected readonly nextEra = computed(() => this.eras()[this.eraIdx() + 1]);

  protected selectEra(i: number) {
    this.eraIdx.set(i);
    this.openIdx.set(null);
  }

  protected toggle(i: number) {
    this.openIdx.update((open) => (open === i ? null : i));
  }

  // --- Terms of office ---
  private readonly translate = inject(TranslateService);
  private readonly now = new Date().getFullYear();

  /** One row per person, in order of their first term; a running term ends now. */
  protected readonly people = computed(() => {
    const byName = new Map<string, Person>();
    for (const e of this.entries()) {
      const term = { from: e.from!, to: e.to ?? this.now, open: e.to === undefined };
      const p = byName.get(e.title) ?? { name: e.title, terms: [], years: 0 };
      p.terms.push(term);
      p.years += term.to - term.from;
      byName.set(e.title, p);
    }
    return [...byName.values()];
  });
  protected readonly longest = computed(() =>
    this.people().reduce<Person | null>((a, b) => (!a || b.years > a.years ? b : a), null),
  );

  /** The shared year axis: from the decade of the first term to now. */
  private readonly axis = computed(() => {
    const start = Math.floor(Math.min(...this.entries().map((e) => e.from ?? this.now)) / 10) * 10;
    return { start, end: this.now + 1 };
  });
  protected readonly ticks = computed(() => {
    const { start, end } = this.axis();
    const step = end - start > 100 ? 50 : 20;
    const out: number[] = [];
    for (let y = Math.ceil(start / step) * step; y < end; y += step) out.push(y);
    return out;
  });

  /** A person's terms, e.g. "1947–1962, 1969–1975" or "seit 2016". */
  protected terms(p: Person): string {
    return p.terms
      .map((t) =>
        t.open
          ? this.translate.instant('timeline.since', { year: t.from })
          : t.from === t.to
            ? `${t.from}`
            : `${t.from}–${t.to}`,
      )
      .join(', ');
  }

  /** Position of a year on the axis, in %. */
  protected pos(year: number) {
    const { start, end } = this.axis();
    return ((year - start) / (end - start)) * 100;
  }
}
