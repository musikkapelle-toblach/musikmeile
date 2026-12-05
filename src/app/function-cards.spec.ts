import { byText, visit } from './testing/visit';

describe('Station 3 offices', () => {
  const offices = (el: HTMLElement) =>
    [...el.querySelectorAll('main h3')].map((h) => h.textContent?.trim());

  it('shows all 14 offices as cards', async () => {
    const page = await visit('/3', 'de');

    expect(offices(page.el)).toEqual([
      'Obmann/Obfrau',
      'Vizeobmann/Vizeobfrau',
      'Kassier/in',
      'Schriftführer/in',
      'Jugendleiter/in',
      'Medienreferent/in',
      'Stabführer/in',
      'Kapellmeister/in',
      'Vizekapellmeister/in',
      'Instrumentwart/in',
      'Trachtenwart/in',
      'Notenwart/in',
      'Zeugwart/in',
      'Chronist/in',
    ]);
    expect(page.text()).toContain('Organisiert das 1319 Werke umfassende Notenarchiv');
  });

  it('sets the leading office of each group apart', async () => {
    const page = await visit('/3', 'de');

    expect(
      byText(page.el, 'Führt den Verein')?.parentElement?.querySelector('h3')?.textContent?.trim(),
    ).toBe('Obmann/Obfrau');
    expect(
      byText(page.el, 'Führt musikalisch')?.parentElement?.querySelector('h3')?.textContent?.trim(),
    ).toBe('Kapellmeister/in');
  });

  it('reads in Italian', async () => {
    const page = await visit('/3', 'it');

    expect(offices(page.el)).toHaveLength(14);
    expect(offices(page.el)).toContain('Tesoriera/Tesoriere');
    expect(
      byText(page.el, 'Guida l’associazione')
        ?.parentElement?.querySelector('h3')
        ?.textContent?.trim(),
    ).toBe('Presidente');
    expect(
      byText(page.el, 'Guida musicale')?.parentElement?.querySelector('h3')?.textContent?.trim(),
    ).toBe('Capobanda');
  });
});
