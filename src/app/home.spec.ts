import { byText, click, visit } from './testing/visit';

describe('Home page', () => {
  const section = (el: HTMLElement, label: string) =>
    el.querySelector<HTMLElement>(`main [aria-label="${label}"]`);
  const hrefs = (root: Element | null) =>
    [...(root?.querySelectorAll('a') ?? [])].map((a) => a.getAttribute('href'));

  it('greets with the jubilee logo and the claim', async () => {
    const page = await visit('/', 'de');
    const h1 = page.el.querySelector('main h1');

    expect(h1?.querySelector('img')?.getAttribute('alt')).toBe(
      '200 Jahre Musikkapelle Toblach, seit 1821',
    );
    expect(h1?.textContent).toContain('Eine Zeitreise in sechs Kapiteln.');
  });

  it('greets in Italian', async () => {
    const page = await visit('/', 'it');
    expect(page.el.querySelector('main h1')?.textContent).toContain(
      'Un viaggio nel tempo in sei capitoli.',
    );
  });

  describe('chronicle slider', () => {
    it('starts with the founding year and links to the Station that tells its story', async () => {
      const page = await visit('/', 'de');
      const chronicle = section(page.el, 'Chronik')!;

      expect(chronicle.textContent).toContain('1821');
      expect(chronicle.textContent).toContain(
        'Der 14-jährige Sebastian Baur gründet eine 10-köpfige „Musikbande“.',
      );
      expect(
        byText(chronicle, 'Mehr in Kapitel 02 · geschichtlich →', 'a')?.getAttribute('href'),
      ).toBe('/2');
    });

    it('moves to another year when the slider is dragged', async () => {
      const page = await visit('/', 'de');
      const chronicle = section(page.el, 'Chronik')!;
      const slider = chronicle.querySelector<HTMLInputElement>('input[type="range"]')!;

      slider.value = '8';
      slider.dispatchEvent(new Event('input'));
      await page.update();

      expect(chronicle.textContent).toContain(
        'Astrid Hell tritt als erste Frau in die Kapelle ein.',
      );
      expect(
        byText(chronicle, 'Mehr in Kapitel 03 · organisatorisch →', 'a')?.getAttribute('href'),
      ).toBe('/3');
    });

    it('jumps to a year from its tick', async () => {
      const page = await visit('/', 'it');
      const chronicle = section(page.el, 'Cronaca')!;

      await click(page, byText(chronicle, '2014', 'button'));

      expect(chronicle.textContent).toContain('inizio della Classe Musicale');
      expect(
        byText(chronicle, 'Di più nel capitolo 06 · formazione →', 'a')?.getAttribute('href'),
      ).toBe('/6');
    });
  });

  it('lists the six Stations with keyword, title and a fact', async () => {
    const page = await visit('/', 'de');
    const stations = section(page.el, 'Kapitel')!;
    const third = stations.querySelector('a[href="/3"]');

    expect(hrefs(stations)).toEqual(['/1', '/2', '/3', '/4', '/5', '/6']);
    expect(third?.textContent).toContain('organisatorisch');
    expect(third?.textContent).toContain('Verein & Dorf');
    expect(third?.textContent).toContain(
      'Ein achtköpfiger Ausschuss mit dem Obmann an der Spitze führt den Verein.',
    );
  });

  it('shows the brochure map with the six Stelen to click', async () => {
    const page = await visit('/', 'de');
    const map = section(page.el, 'Karte der Musikmeile')!;

    expect(map.querySelector('img')?.getAttribute('alt')).toBe(
      'Karte der Musikmeile durch Toblach mit den sechs Stelen',
    );
    expect(hrefs(map)).toEqual(['/1', '/2', '/3', '/4', '/5', '/6']);
  });

  it('lists the positions of the six Stelen', async () => {
    const page = await visit('/', 'de');
    const positions = page.el.querySelectorAll('main ol li');

    expect(positions.length).toBe(6);
    expect(positions[1].textContent).toContain('Birta Hof · Graf-Künigl-Str. 35');
    expect(positions[1].textContent).toContain('geschichtlich');
    expect(positions[1].querySelector('a')?.getAttribute('href')).toBe('/2');
  });

  it('offers the walking route in Google Maps', async () => {
    const page = await visit('/', 'de');
    const route = byText(page.el, 'Fußweg in Google Maps →', 'a');

    expect(route?.getAttribute('href')).toMatch(
      /^https:\/\/www\.google\.com\/maps\/dir\/\?api=1&travelmode=walking&/,
    );
    expect(route?.getAttribute('href')).toContain('origin=46.7348535,12.222375');
    expect(route?.getAttribute('href')).toContain('destination=46.7239792,12.225362');
  });
});
