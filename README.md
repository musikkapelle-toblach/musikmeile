# Musikmeile

Website of the Musikmeile Toblach. See `GLOSSARY.md` for the domain vocabulary.

Requires the current Node.js LTS.

```
npm ci
npm start             # dev server on http://localhost:4200
npm test              # unit tests (Vitest)
npm run lint
npm run build         # output in dist/musikmeile/browser
npm run i18n:extract  # update public/assets/i18n/de.json from the templates
```

The paths `/1` … `/6` are printed on the Stelen as QR codes and must never change.
`src/app/stele-urls.spec.ts` guards them.

Pushes to `master` are built, tested and deployed to GitHub Pages by `.github/workflows/build-test-deploy.yml`.
