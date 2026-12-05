import { click, Page, press, visit } from './testing/visit';

describe('Photo gallery', () => {
  /** The first gallery on the page. */
  const gallery = (page: Page) => page.el.querySelector<HTMLElement>('app-gallery')!;
  const frame = (page: Page) => gallery(page).querySelector('figure')!;
  /** The "n / total" counter on the photo. */
  const counter = (page: Page) => frame(page).textContent?.match(/\d+ \/ \d+/)?.[0];
  const caption = (page: Page) => frame(page).querySelector('figcaption')?.textContent?.trim();
  const button = (page: Page, label: string) =>
    gallery(page).querySelector<HTMLElement>(`button[aria-label="${label}"]`);
  const lightbox = (page: Page) => gallery(page).querySelector('dialog');

  it('starts at the first photo with its caption below', async () => {
    const page = await visit('/3', 'de');

    expect(counter(page)).toBe('1 / 7');
    expect(caption(page)).toBe('Heldengedenken im Kriegerfriedhof');
  });

  it('steps to the next photo', async () => {
    const page = await visit('/3', 'de');

    await click(page, button(page, 'Weiter'));

    expect(counter(page)).toBe('2 / 7');
    expect(caption(page)).toBe('Spiel bei Messfeiern - hier der Jägermesse');

    await click(page, button(page, 'Zurück'));
    expect(counter(page)).toBe('1 / 7');
  });

  it('jumps to a photo from its thumbnail', async () => {
    const page = await visit('/3', 'de');

    await click(page, button(page, 'Foto 5 von 7'));

    expect(counter(page)).toBe('5 / 7');
    expect(caption(page)).toBe('Begleitung der Erstkommmunikanten (1940)');
  });

  it('opens the current photo full screen and closes it with Esc', async () => {
    const page = await visit('/3', 'de');
    await click(page, button(page, 'Weiter'));

    await click(page, button(page, 'Vergrößern'));

    expect(lightbox(page)?.open).toBe(true);
    expect(lightbox(page)?.querySelector('img')?.getAttribute('alt')).toBe(
      'Spiel bei Messfeiern - hier der Jägermesse',
    );
    expect(lightbox(page)?.textContent).toContain('Spiel bei Messfeiern - hier der Jägermesse');

    await press(page, lightbox(page), 'Escape');
    expect(lightbox(page)?.open).toBe(false);
  });

  it('steps through the photos full screen with the arrow keys', async () => {
    const page = await visit('/3', 'de');
    await click(page, button(page, 'Vergrößern'));

    await press(page, lightbox(page), 'ArrowRight');
    await press(page, lightbox(page), 'ArrowRight');

    expect(lightbox(page)?.querySelector('img')?.getAttribute('alt')).toBe(
      'Feierliche (lange) Prozession (1982)',
    );
    await press(page, lightbox(page), 'ArrowLeft');
    expect(lightbox(page)?.querySelector('img')?.getAttribute('alt')).toBe(
      'Spiel bei Messfeiern - hier der Jägermesse',
    );
  });

  it('closes the full-screen view with the close button', async () => {
    const page = await visit('/3', 'de');
    await click(page, button(page, 'Vergrößern'));

    await click(page, lightbox(page)?.querySelector('button[aria-label="Schließen"]'));

    expect(lightbox(page)?.open).toBe(false);
  });

  it('speaks Italian', async () => {
    const page = await visit('/6', 'it');

    expect(caption(page)).toBe('Giovani musicanti diretti da giovani dirigenti (2018)');
    await click(page, button(page, 'Avanti'));
    expect(counter(page)).toBe('2 / 5');
    expect(button(page, 'Foto 3 di 5')).not.toBeNull();
  });
});
