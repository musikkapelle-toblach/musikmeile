// Fails when a component stylesheet defines a class that Bootstrap also styles.
// Bootstrap's styles are global, so such a class silently picks up Bootstrap's rules
// (e.g. `.mark` turned the quote mark yellow). Give component classes their own names.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const classes = (css) => {
  const found = new Set();
  const clean = css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*$/gm, '')
    .replace(/(["'])(?:\\.|(?!\1).)*\1/g, '""');
  // A selector is the text before `{`, after the previous declaration or block.
  for (const piece of clean.split('{').slice(0, -1)) {
    const selector = piece.slice(Math.max(piece.lastIndexOf(';'), piece.lastIndexOf('}')) + 1);
    if (selector.trim().startsWith('@')) continue;
    for (const [, name] of selector.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) found.add(name);
  }
  return found;
};

const bootstrap = classes(readFileSync('node_modules/bootstrap/dist/css/bootstrap.css', 'utf8'));

const files = readdirSync('src/app', { recursive: true })
  .filter((f) => f.endsWith('.scss'))
  .map((f) => join('src/app', f));

const collisions = files.flatMap((file) =>
  [...classes(readFileSync(file, 'utf8'))]
    .filter((c) => bootstrap.has(c))
    .map((c) => `${file}: .${c}`),
);

if (collisions.length) {
  console.error(
    'Component classes that Bootstrap also styles (rename them):\n' + collisions.join('\n'),
  );
  process.exit(1);
}
console.log(`No Bootstrap class collisions in ${files.length} component stylesheets.`);
