import deJson from '../../public/assets/i18n/de.json';
import itJson from '../../public/assets/i18n/it.json';
import enJson from '../../public/assets/i18n/en.json';
import { byText, click, firstVisit, visit } from './testing/visit';

/** Every key of a translation file, nested keys as `station1.title`. */
const keys = (o: object, prefix = ''): string[] =>
  Object.entries(o).flatMap(([k, v]) =>
    typeof v === 'object' && v !== null ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );

describe('Languages', () => {
  afterEach(() => vi.restoreAllMocks());

  describe('on the first visit, the site speaks the language of the browser', () => {
    for (const [browser, title] of [
      ['de-DE', '200 Jahre Geschichte'],
      ['de-AT', '200 Jahre Geschichte'],
      ['it-IT', '200 anni di storia'],
      ['en-GB', '200 years of history'],
      ['nl-NL', '200 years of history'],
      ['fr-FR', '200 years of history'],
    ]) {
      it(`${browser}: ${title}`, async () => {
        const page = await firstVisit('/2', browser);
        expect(page.el.querySelector('h1')?.textContent?.trim()).toBe(title);
      });
    }
  });

  it('switches the page to English and back', async () => {
    const page = await visit('/2', 'de');

    await click(page, byText(page.el, 'EN', 'header button'));
    expect(page.el.querySelector('h1')?.textContent?.trim()).toBe('200 years of history');
    expect(document.documentElement.lang).toBe('en');

    await click(page, byText(page.el, 'DE', 'header button'));
    expect(page.el.querySelector('h1')?.textContent?.trim()).toBe('200 Jahre Geschichte');
  });

  it('offers DE, IT and EN in the header', async () => {
    const page = await visit('/', 'en');
    const buttons = [...page.el.querySelectorAll('header .lang button')];
    expect(buttons.map((b) => b.textContent?.trim())).toEqual(['DE', 'IT', 'EN']);
  });

  // A key missing in one file would silently show another language's text: every file has all.
  for (const [lang, json] of [
    ['it', itJson],
    ['en', enJson],
  ] as const) {
    it(`${lang}.json has exactly the keys of de.json`, () => {
      expect(keys(json).sort()).toEqual(keys(deJson).sort());
    });
  }

  it('says on the legal pages that the German or Italian version prevails', async () => {
    const page = await visit('/imprint', 'en');
    expect(page.text()).toContain('the German or Italian version prevails');
  });
});
