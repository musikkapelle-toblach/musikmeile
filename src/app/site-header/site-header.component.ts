import { Component, computed, effect, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { SteleComponent } from '../stele/stele.component';
import { ScrollProgress } from '../scroll-progress';
import { STATIONS, stationKeys } from '../stations/stations';
import { LANGUAGES } from '../languages';

/** Jubilee logo, the six Stelen as Station navigation, the DE/IT/EN switch and the reading progress. */
@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive, TranslatePipe, SteleComponent],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.scss',
})
export class SiteHeaderComponent {
  private readonly translate = inject(TranslateService);
  protected readonly stations = STATIONS.map((s) => ({
    nr: s.nr,
    keyword: stationKeys(s.nr).keyword,
  }));
  protected readonly languages = LANGUAGES;
  protected readonly lang = computed(() => this.translate.currentLang());
  protected readonly progress = inject(ScrollProgress).progress;

  constructor() {
    const document = inject(DOCUMENT);
    effect(() => {
      const lang = this.lang();
      if (lang) document.documentElement.lang = lang;
    });
  }

  protected use(lang: string) {
    this.translate.use(lang);
  }
}
