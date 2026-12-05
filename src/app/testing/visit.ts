import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { provideTranslateLoader, TranslateService, TranslationObject } from '@ngx-translate/core';
import deJson from '../../../public/assets/i18n/de.json';
import itJson from '../../../public/assets/i18n/it.json';
import enJson from '../../../public/assets/i18n/en.json';
import { AppComponent } from '../app.component';
import { appConfig } from '../app.config';

// jsdom has <dialog> but not its modal API; stand in for the browser's behaviour.
if (typeof HTMLDialogElement !== 'undefined' && !HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function (this: HTMLDialogElement) {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function (this: HTMLDialogElement) {
    if (!this.open) return;
    this.open = false;
    this.dispatchEvent(new Event('close'));
  };
}

export type Lang = 'de' | 'it' | 'en';

const translations: Record<Lang, TranslationObject> = { de: deJson, it: itJson, en: enJson };

/** The whole site as a visitor sees it: real app config, real translation files, real routes. */
export interface Page {
  /** The rendered document body of the app (header, page, footer). */
  readonly el: HTMLElement;
  /** Re-render after an interaction. */
  update(): Promise<void>;
  /** Text of the rendered page, whitespace collapsed. */
  text(): string;
  /** Visit another URL in the same session. */
  visit(url: string): Promise<void>;
}

export function visit(url: string, lang: Lang): Promise<Page> {
  return open(url, lang);
}

/** A first visit with no language chosen yet: the site goes by the browser's language. */
export function firstVisit(url: string, browserLanguage: string): Promise<Page> {
  vi.spyOn(navigator, 'languages', 'get').mockReturnValue([browserLanguage]);
  vi.spyOn(navigator, 'language', 'get').mockReturnValue(browserLanguage);
  return open(url);
}

async function open(url: string, lang?: Lang): Promise<Page> {
  TestBed.configureTestingModule({
    providers: [
      ...appConfig.providers,
      provideTranslateLoader(() => ({
        getTranslation: (l: string) => of(translations[l as Lang]),
      })),
    ],
  });
  if (lang) TestBed.inject(TranslateService).use(lang);
  const fixture = TestBed.createComponent(AppComponent);
  const router = TestBed.inject(Router);

  const update = async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  };
  const page: Page = {
    el: fixture.nativeElement as HTMLElement,
    update,
    text: () => (fixture.nativeElement as HTMLElement).textContent!.replace(/\s+/g, ' '),
    visit: async (u: string) => {
      await router.navigateByUrl(u);
      await update();
    },
  };
  await page.visit(url);
  return page;
}

/** Click an element and re-render. */
export async function click(page: Page, el: Element | null | undefined): Promise<void> {
  if (!el) throw new Error('nothing to click');
  (el as HTMLElement).click();
  await page.update();
}

/** Press a key on an element and re-render. */
export async function press(
  page: Page,
  el: Element | null | undefined,
  key: string,
): Promise<void> {
  if (!el) throw new Error('nothing to press a key on');
  el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
  await page.update();
}

/** The element whose own text is exactly `text`, the way a visitor finds a label. */
export function byText(root: ParentNode, text: string, selector = '*'): HTMLElement | undefined {
  return [...root.querySelectorAll<HTMLElement>(selector)].find(
    (e) => e.textContent?.replace(/\s+/g, ' ').trim() === text,
  );
}
