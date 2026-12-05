---
name: visual-check
description: See the Musikmeile site as visitors do, at phone and desktop width in DE, IT and EN. Use after any change to templates, styles, texts or photos, and when asked to run, screenshot or check the site in a browser.
---

The unit tests run in jsdom and see no layout, so a change visitors can see is done only once you have looked at it.

## Screenshots (default)

1. `npm run build`
2. `npm run check:pages -- --shots <scratchpad>/shots --widths 375,1280 --routes /3`
   Pick the routes you changed (`/`, `/1` … `/6`, `/imprint`). The script loads each in DE, IT and EN, saves one full-page PNG per page, width and language, and fails on text wider than the screen and on missing or non-ASCII image names.
3. Read the PNGs and compare them with what the change should look like.

For a before/after comparison, build the old commit in a `git worktree` (symlink `node_modules`), take the same screenshots there and `cmp` the files.

## Interacting in Chrome

For flipping cards, the lightbox or scroll effects:

- Serve with `npx ng serve --port 4317`: port 4300 is taken on this machine.
- The Chrome window stays at desktop width. For phone width, use the screenshots above.
- Run `document.documentElement.style.scrollBehavior = 'auto'` before scrolling, so screenshots are not taken mid-animation (Bootstrap turns on smooth scrolling).
- Switch the language with the DE/IT/EN buttons in the header.
