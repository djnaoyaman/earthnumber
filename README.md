# Earth Number

Interactive Japanese science atlas. Buildless static HTML/CSS/JavaScript in the repository root.

- 208 exhibits in 176 documents. The home page contains 31, `discoveries.html` contains three, and 174 standalone pages contain one each.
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
- GA4 tag: G-BRYWJ6L872 on both pages; receiving data in the Analytics account has not been verified.


## Exhibit catalog

The [index](https://djnaoyaman.github.io/earthnumber/exhibits.html) lists 208 questions in eight fields. The two reading levels (132 basic, 76 advanced) are editorial recommendations. Keep established numbers and URLs stable. `catalog-data.js` feeds the menu, question screens, and generated static listing. Run `node scripts/build-exhibits.cjs` after catalog edits, followed by `node scripts/build-exhibits.cjs --check`.

## Classroom view

- Use `exhibits.html?show=87` to open the lake comparison. R changes the drawing, arrows move between questions in the current set, and Escape closes the view. A shared question reopens before the answer. Free text stays out of copied URLs.
- Each number has a function in `en-scenes-1.js` through `en-scenes-6.js`. Ranges are 1–34, 35–69, 70–103, 104–138, 139–173 and 174–208. Supply both states as SVG geometry, a concise note and the action label. Preserve units, dates, estimates and scale. Reference data and citations stay in the full experiment.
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
