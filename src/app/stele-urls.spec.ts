import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { Component, input } from '@angular/core';
import { of } from 'rxjs';
import { provideTranslateLoader, TranslateService, TranslationObject } from '@ngx-translate/core';
import deJson from '../../public/assets/i18n/de.json';
import itJson from '../../public/assets/i18n/it.json';
import { appConfig } from './app.config';
import { HomeComponent } from './home/home.component';
import { GoogleMap, MapMarker } from '@angular/google-maps';

// Google Maps needs the real script from Google, which does not exist in tests.
// eslint-disable-next-line @angular-eslint/component-selector
@Component({ selector: 'google-map', template: '<ng-content />' })
class GoogleMapStub {
  readonly width = input<unknown>();
  readonly height = input<unknown>();
  readonly options = input<unknown>();
}

// eslint-disable-next-line @angular-eslint/component-selector
@Component({ selector: 'map-marker', template: '' })
class MapMarkerStub {
  readonly position = input<unknown>();
  readonly label = input<unknown>();
}

const translations: Record<string, TranslationObject> = { de: deJson, it: itJson };

/**
 * The paths of the Stations are printed on the Stelen as QR codes. These tests visit every
 * public URL the way a visitor does and check that the right page comes up.
 */
describe('Stele URLs', () => {
  let harness: RouterTestingHarness;
  let translate: TranslateService;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        ...appConfig.providers,
        provideTranslateLoader(() => ({ getTranslation: (lang: string) => of(translations[lang]) })),
      ],
    });
    TestBed.overrideComponent(HomeComponent, {
      remove: { imports: [GoogleMap, MapMarker] },
      add: { imports: [GoogleMapStub, MapMarkerStub] },
    });
    harness = await RouterTestingHarness.create();
    translate = TestBed.inject(TranslateService);
  });

  async function visit(url: string, lang: 'de' | 'it'): Promise<HTMLElement> {
    translate.use(lang);
    await harness.navigateByUrl(url);
    harness.detectChanges();
    return harness.routeNativeElement as HTMLElement;
  }

  const stations = [
    { url: '/1', de: 'künstlerisch', it: 'arte' },
    { url: '/2', de: 'geschichtlich', it: 'storia' },
    { url: '/3', de: 'organisatorisch', it: 'organizzazione' },
    { url: '/4', de: 'klanglich', it: 'sonorità' },
    { url: '/5', de: 'modisch', it: 'moda' },
    { url: '/6', de: 'ausgebildet', it: 'formazione' },
  ];

  for (const station of stations) {
    for (const lang of ['de', 'it'] as const) {
      it(`${station.url} shows its title in ${lang}`, async () => {
        const page = await visit(station.url, lang);
        expect(page.querySelector('h1')?.textContent?.trim()).toBe(station[lang]);
      });
    }
  }

  it('/ shows the home page', async () => {
    const page = await visit('/', 'de');
    expect(page.querySelector('h1')?.textContent).toContain('Auf der Musikmeile unter');
  });

  it('/imprint shows the imprint', async () => {
    const page = await visit('/imprint', 'de');
    expect(page.querySelector('h3')?.textContent?.trim()).toBe('Impressum');
  });
});
