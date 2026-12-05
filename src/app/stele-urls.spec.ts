import { visit } from './testing/visit';

/**
 * The paths of the Stations are printed on the Stelen as QR codes. These tests visit every
 * public URL the way a visitor does and check that the right page comes up.
 */
describe('Stele URLs', () => {
  const stations = [
    { url: '/1', de: 'künstlerisch', it: 'arte', en: 'artistic' },
    { url: '/2', de: 'geschichtlich', it: 'storia', en: 'historical' },
    { url: '/3', de: 'organisatorisch', it: 'organizzazione', en: 'organisational' },
    { url: '/4', de: 'klanglich', it: 'sonorità', en: 'sonorous' },
    { url: '/5', de: 'modisch', it: 'moda', en: 'fashionable' },
    { url: '/6', de: 'ausgebildet', it: 'formazione', en: 'trained' },
  ];

  for (const station of stations) {
    for (const lang of ['de', 'it', 'en'] as const) {
      it(`${station.url} shows its Station in ${lang}`, async () => {
        const page = await visit(station.url, lang);
        // The opener: the Station's keyword above its title.
        const opener = page.el.querySelector('main h1')?.closest('section');
        expect(opener?.textContent).toContain(station[lang]);
      });
    }
  }

  it('/ shows the home page', async () => {
    const page = await visit('/', 'de');
    expect(page.el.querySelector('main h1')?.textContent).toContain(
      'Eine Zeitreise in sechs Kapiteln.',
    );
  });

  it('/imprint shows the imprint', async () => {
    const page = await visit('/imprint', 'de');
    expect(page.el.querySelector('main h3')?.textContent?.trim()).toBe('Impressum & Datenschutz');
  });
});
