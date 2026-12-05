import { byText, click, Page, visit } from './testing/visit';

describe('Station 2 chronicle', () => {
  const tabs = (page: Page) => [...page.el.querySelectorAll<HTMLElement>('[role="tab"]')];
  const tab = (page: Page, name: string) => tabs(page).find((t) => t.textContent?.includes(name));
  const entries = (page: Page) => [
    ...page.el.querySelectorAll<HTMLElement>('[role="tabpanel"] li'),
  ];
  const entry = (page: Page, year: string) =>
    entries(page).find((li) => li.textContent?.trim().startsWith(year));
  const toggle = (li: HTMLElement | undefined) => li?.querySelector('button[aria-expanded]');

  it('groups the chronicle into named eras with their year ranges', async () => {
    const page = await visit('/2', 'de');

    expect(tabs(page).map((t) => t.textContent?.replace(/\s+/g, ' ').trim())).toEqual([
      'Gründerjahre 1821–1877',
      'Blütezeit & Kriege 1885–1945',
      'Neubeginn 1947–1977',
      'Aufbruch 1985–1997',
      'Neue Wege 2001–2020',
    ]);
    expect(tabs(page)[0].getAttribute('aria-selected')).toBe('true');
  });

  it('names the eras in Italian', async () => {
    const page = await visit('/2', 'it');
    expect(tabs(page).map((t) => t.textContent?.replace(/\s+/g, ' ').trim())[1]).toBe(
      'Fioritura e guerre 1885–1945',
    );
  });

  it('shows only the entries of the chosen era', async () => {
    const page = await visit('/2', 'de');
    expect(entries(page).map((li) => li.textContent?.trim().slice(0, 4))).toEqual([
      '1821',
      '1832',
      '1837',
      '1838',
      '1877',
    ]);

    await click(page, tab(page, 'Neubeginn'));

    expect(tab(page, 'Neubeginn')?.getAttribute('aria-selected')).toBe('true');
    expect(entries(page).map((li) => li.textContent?.trim().slice(0, 4))).toEqual([
      '1947',
      '1948',
      '1950',
      '1955',
      '1957',
      '1963',
      '1966',
      '1971',
      '1977',
    ]);
  });

  it('opens one entry at a time, with its full text and photo', async () => {
    const page = await visit('/2', 'de');
    expect(entry(page, '1877')?.textContent).toContain('Das Grand Hotel Toblach wird erbaut');
    expect(entry(page, '1877')?.querySelector('img[alt="1877"]')).toBeNull();

    await click(page, toggle(entry(page, '1877')));
    expect(toggle(entry(page, '1877'))?.getAttribute('aria-expanded')).toBe('true');
    expect(entry(page, '1877')?.querySelector('img[alt="1877"]')).not.toBeNull();

    await click(page, toggle(entry(page, '1821')));
    expect(toggle(entry(page, '1821'))?.getAttribute('aria-expanded')).toBe('true');
    expect(toggle(entry(page, '1877'))?.getAttribute('aria-expanded')).toBe('false');
    expect(entry(page, '1877')?.querySelector('img[alt="1877"]')).toBeNull();
  });

  it('reads on in the next era', async () => {
    const page = await visit('/2', 'de');

    await click(page, byText(page.el, 'Weiter: Blütezeit & Kriege →', 'button'));

    expect(tab(page, 'Blütezeit')?.getAttribute('aria-selected')).toBe('true');
    expect(entries(page)[0].textContent?.trim().slice(0, 4)).toBe('1885');
    expect(byText(page.el, 'Weiter: Neubeginn →', 'button')).toBeDefined();
  });

  it('reads on in Italian, and the last era has nowhere to go', async () => {
    const page = await visit('/2', 'it');

    await click(page, tab(page, 'Nuove strade'));

    expect(page.text()).not.toContain('Avanti:');
    await click(page, tab(page, 'Rinnovamento'));
    expect(byText(page.el, 'Avanti: Nuove strade →', 'button')).toBeDefined();
  });
});

describe('Terms of office', () => {
  const rows = (page: Page, list: string) =>
    [...page.el.querySelectorAll<HTMLElement>(`ol[aria-label="${list}"] > li`)].map((li) =>
      li.textContent!.replace(/\s+/g, ' ').trim(),
    );

  it('shows each Obmann once, with all his terms (Station 3)', async () => {
    const page = await visit('/3', 'de');

    expect(rows(page, 'Obmänner')).toEqual([
      'Franz Strobl 1947–1962, 1969–1975',
      'Franz Troger 1963–1968',
      'Andreas Walder 1975–1987',
      'Karl Stoll 1988–1996',
      'Felix Steinwandter 1997–2006',
      'Hermann Rienzner 2006–2015',
      'Stefan Taschler seit 2016',
    ]);
    expect(page.text()).toContain('Am längsten im Amt: Franz Strobl, 21 Jahre.');
  });

  it('shows each Kapellmeister once, with all his terms (Station 4)', async () => {
    const page = await visit('/4', 'de');
    const kapellmeister = rows(page, 'Kapellmeister');

    expect(kapellmeister.length).toBe(16);
    expect(kapellmeister.filter((r) => r.startsWith('Andrä Mittich'))).toEqual([
      'Andrä Mittich 1904–1907, 1911–1912',
    ]);
    expect(kapellmeister).toContain('Matthias Außerhofer 1878');
    expect(kapellmeister.at(-1)).toBe('Sigisbert Mutschlechner seit 2012');
    expect(page.text()).toContain('Am längsten im Amt: Johann Baur, 44 Jahre.');
  });

  it('reads in Italian', async () => {
    const page = await visit('/3', 'it');

    expect(rows(page, 'Presidenti').at(-1)).toBe('Stefan Taschler dal 2016');
    expect(page.text()).toContain('In carica più a lungo: Franz Strobl, 21 anni.');
  });
});
