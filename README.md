# Earth Number

Interactive Japanese science atlas. Buildless static HTML/CSS/JavaScript in the repository root.

- 216 exhibits, each with its own searchable and shareable HTML page. There are 231 indexable pages, including eight subject guides. The original 31 home-page experiments and three experiments in `discoveries.html` retain their fragment addresses.
- Author page: `author.html`. Profile/portfolio text adapted from the existing gooooooooood expression author page source available in the workspace.
- Brand assets: supplied MINERALion JPEG and THEMAROX PDF; whitespace cropped, artwork and aspect ratio preserved. Footer links to official sites.
- First view and projection use #0033AD on white, #E9F2FF, #DCE0E0 and black. Detailed experiments retain material and phenomenon colors.
- Scientific objects use SVG/CSS. Conceptual geometry, playback speed and estimated counters are labelled. No live scientific data APIs are represented.
- Global motion pause and reduced-motion support. Numeric fitting handles small viewports and growing counters.

## Data maintenance

Sources were reviewed 2026-10-24. Statistical baselines retain their original years. Do not relabel 2011/2018/2019/2023/2024 estimates as current live totals. Distinguish intracloud lightning from ground strikes, atmospheric dust inflow from surface deposition, mapped seafloor from direct exploration, dry/carbon biomass from wet weight, elements from minerals and nutrition.

Planet distances are circular coplanar approximations. Stellar counts and biological totals are model estimates. Bulk Earth elemental mass is composition fraction × 5.9722e24 kg; never describe it as recoverable mineral reserves. The full-earth composition is a representative older model, not the composition of Earth's crust or supplement mineral proportions.

## Verification

Syntax checked all four application scripts plus motion.js. Browser tested index search, mineral switching, lunar light time, water switching, exploded Earth view, brand asset loading. Layout tested with browser iframes at 320, 390, 768, 1024, 1920 px frame widths, with no horizontal document overflow after fixes. Native hardware was not tested.

## Publication

Published with GitHub Pages from `main` / repository root. Every push to `main` triggers publication. No dependency installation or compilation is required.

- Website: https://djnaoyaman.github.io/earthnumber/
- Author: https://djnaoyaman.github.io/earthnumber/author.html
- Original ideas and backlog: [100 visualization candidates](CONTENT_BACKLOG.md).
- Analytics uses the MINA consent loader on canonical pages only. See [event rules](docs/analytics-events.md) and run `node tests/mina-measure.cjs` before publishing.


## Exhibit catalog

The [index](https://djnaoyaman.github.io/earthnumber/exhibits.html) lists 216 questions in eight fields. The two reading levels (138 basic, 78 advanced) are editorial recommendations. Keep established numbers and URLs stable. `catalog-data.js` feeds the menu, question screens, and generated static listing. Run `node scripts/build-exhibits.cjs` after catalog edits, followed by `node scripts/build-exhibits.cjs --check`.

## Search and sharing

Every exhibition has a dedicated canonical URL, static descriptive metadata,
an individual 1200×630 sharing image, and a breadcrumb leading to its subject
guide. `catalog-data.js` retains the original experiment in `href`; `page`, when
present, is its dedicated reading page. Existing fragments continue to work.

After editing an exhibition or its search copy, regenerate and check in order:

```sh
node scripts/build-discovery.cjs
node scripts/build-exhibits.cjs
node scripts/build-seo.cjs
node scripts/build-discovery.cjs --check
node scripts/build-exhibits.cjs --check
node scripts/build-seo.cjs --check
node tests/seo.cjs
```

The build and checker use only Node.js built-ins. Rendering new sharing images
also requires Playwright, Chromium, Japanese fonts, and sharp. The repository
contains the ready-to-publish images; no production build is required. Dates in
`data/seo-state.json` change only when the corresponding page's generated
content or primary image changes. See [search and sharing maintenance](docs/seo.md).
The `Search and sharing review` workflow checks these contracts on pushes to
`main` and pull requests; GitHub Pages still publishes from the repository root.

## Classroom view

- Use `exhibits.html?show=87` to open the lake comparison. R changes the drawing, arrows move between questions in the current set, and Escape closes the view. A shared question reopens before the answer. Free text stays out of copied URLs.
- Each number has a function in `en-scenes-1.js` through `en-scenes-7.js`. Ranges are 1–34, 35–69, 70–103, 104–138, 139–173 174–208 and 209–216. Supply both states as SVG geometry, a concise note and the action label. Preserve units, dates, estimates and scale. Reference data and citations stay in the full experiment.
- `en-art.js` provides the drawing for both the index dialog and `en-plate.js`. Set `data-items` to the page's exhibit numbers. Load catalog, drawing helpers and matching scene script before the plate. Add any new scene script to the index too. Keep full content in the HTML for script-free browsers. Use `?detail=87` before the existing fragment to open the experiment directly.
- Browser checks from the project root with Playwright and Chromium installed (optional `CHROME_PATH`): `node tests/classroom-index.cjs` and `node tests/classroom-pages.cjs`. These exercise the index, slides and all pages without sending analytics.

## Stable reading and navigation

The optional site-wide liquid design was withdrawn at the user's request on
2026-10-25. The full experiments remain available under もっと詳しく・出典. No
background canvas, liquid input listeners, or liquid controls are loaded.

Search and dialog improvements remain. The full experiments keep foreground entrance animations disabled to avoid a jump on resume.
Native scrollbar-gutter reservation keeps menu open/close width stable.

Regression checks: `node tests/stable-layout.cjs` and `node tests/menu-ux.cjs`.
Browser checks are separate; source tests alone do not prove mobile correctness.

## Editorial selection

The first twelve questions link to their canonical pages from `index.html#selection`. The catalog stays in numerical order. Its `indexOrder` keeps related questions together and places three supplemental records last. The three sequences are 005/031/037, 041/042 and 208/175. All numbers remain searchable. Source notes for 209–216 live in `data/readings-209.json` and their two-state illustrations in `en-scenes-7.js`. Build with the commands above.
