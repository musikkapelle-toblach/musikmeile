import { byText, click, visit } from './testing/visit';

describe('Site header', () => {
  const steleLinks = (el: HTMLElement, label = 'Stationen') => [
    ...el.querySelectorAll<HTMLAnchorElement>(`header nav[aria-label="${label}"] a`),
  ];

  it('leads to the six Stations through their Stelen', async () => {
    const page = await visit('/', 'de');

    expect(steleLinks(page.el).map((a) => a.getAttribute('href'))).toEqual([
      '/1',
      '/2',
      '/3',
      '/4',
      '/5',
      '/6',
    ]);
    expect(steleLinks(page.el)[2].getAttribute('aria-label')).toBe('Station 3 · organisatorisch');
  });

  it('names the Stations in Italian', async () => {
    const page = await visit('/', 'it');
    expect(steleLinks(page.el, 'Stazioni')[2].getAttribute('aria-label')).toBe(
      'Stazione 3 · organizzazione',
    );
  });

  it('marks the current Station', async () => {
    const page = await visit('/4', 'de');
    const current = steleLinks(page.el).filter((a) => a.getAttribute('aria-current') === 'page');

    expect(current.map((a) => a.getAttribute('href'))).toEqual(['/4']);
  });

  it('marks no Station on the home page', async () => {
    const page = await visit('/', 'de');
    expect(steleLinks(page.el).some((a) => a.hasAttribute('aria-current'))).toBe(false);
  });

  it('links the jubilee logo to the home page', async () => {
    const page = await visit('/3', 'de');
    const logo = page.el.querySelector('header img[alt^="200 Jahre"]');
    expect(logo?.closest('a')?.getAttribute('href')).toBe('/');
  });

  it('switches the page between German and Italian', async () => {
    const page = await visit('/2', 'de');
    expect(page.el.querySelector('h1')?.textContent?.trim()).toBe('200 Jahre Geschichte');

    await click(page, byText(page.el, 'IT', 'header button'));
    expect(page.el.querySelector('h1')?.textContent?.trim()).toBe('200 anni di storia');

    await click(page, byText(page.el, 'DE', 'header button'));
    expect(page.el.querySelector('h1')?.textContent?.trim()).toBe('200 Jahre Geschichte');
  });
});
