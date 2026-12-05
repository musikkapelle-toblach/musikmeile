import { visit } from './testing/visit';

describe('Station 6 quote', () => {
  for (const [lang, quote, source] of [
    [
      'de',
      '„gehonst“ indem sie durch Handschlag dem Kapellmeister Treue und Fleiß versicherten',
      'Musikchronik, Bd. 3, Cäciliafeier am 20.11.1966',
    ],
    ['it', 'Alla fine della cerimonia uf', 'segue la lista di nomi dei vari musicanti'],
  ] as const) {
    it(`shows the quote with its source below (${lang})`, async () => {
      const page = await visit('/6', lang);
      const figure = page.el.querySelector('main figure:has(> blockquote)');

      expect(figure?.querySelector('blockquote')?.textContent).toContain(quote);
      expect(figure?.querySelector('figcaption')?.textContent).toContain(source);
      expect(figure?.querySelector('blockquote')?.textContent).not.toContain(source);
    });
  }
});
