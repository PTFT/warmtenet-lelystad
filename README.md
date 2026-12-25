# Stadsverwarming in Lelystad (Warande)

Statische uitlegpagina over de warmtetarieven van 2027 voor bewoners van Warande. De rekentool draait in de browser. Er is geen backend. De pagina is standaard Nederlands; rechtsboven in de kop kun je naar Engels schakelen. De gekozen taal blijft bewaard in de browser.

## Lokaal

Vereist Node.js 22.

```bash
npm install
npm test
npm run dev
```

Vite toont een lokale URL, meestal http://127.0.0.1:5173.

Productiebuild:

```bash
npm run build
npm run preview
```

De preview staat op http://127.0.0.1:4173.

## GitHub Pages

In `vite.config.ts` staat `base: './'`. De bestanden in `dist/` gebruiken relatieve paden en werken daardoor op Grok Build en op GitHub Pages, ook als de site in een submap staat.

Deze repository bevat `.github/workflows/pages.yml`. Op GitHub:

1. Push de repository naar GitHub.
2. Zet onder Settings → Pages de bron op GitHub Actions.
3. Een push naar `main` bouwt de site en publiceert de map `dist`.

Handmatig kan ook: draai `npm run build` en publiceer de inhoud van `dist`.

## Cijfers

De bedragen staan in `src/figures.ts`. De formules staan in `src/calc.ts`. De warmte-etiketten van 2025 staan in `src/data/ennatuurlijkNetworks2025.ts`. `npm test` controleert het rekenvoorbeeld van 22 GJ, de gepubliceerde procenten en die etiketten.
