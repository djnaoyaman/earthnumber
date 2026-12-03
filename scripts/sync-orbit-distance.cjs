'use strict';
// GitHub Pages publishes static HTML. Regenerate the #distance fallback after
// editing the model so it also works before or without browser JavaScript.
const fs = require('node:fs');
const path = require('node:path');
const model = require('../orbit-distance.js');

function syncDefault(html) {
  const sectionPattern = /<section\b[^>]*\bid="distance"[^>]*>[\s\S]*?<\/section>/;
  if (!sectionPattern.test(html)) throw Error('Missing #distance');
  const { initialPlanetIndex: planet, initialPhase: phase } = model;
  const result = model.readout(planet, phase);
  return html.replace(sectionPattern, section => {
    function set(pattern, value) {
      if (!pattern.test(section)) throw Error('Missing orbit default: ' + pattern);
      section = section.replace(pattern, (_, before, after) => before + value + after);
    }
    set(/(<span id="destEn">)[^<]*(<\/span>)/, result.name);
    set(/(<div class="value" id="distanceNum">)[^<]*(<\/div>)/, result.distance);
    set(/(<span id="lightTime">)[^<]*(<\/span>)/, result.lightTime);
    set(/(<span id="phaseLabel">)[^<]*(<\/span>)/, result.phaseLabel);
    set(/(<input id="phase"[^>]*\bvalue=")[^"]*("[^>]*>)/, phase);
    set(/(<svg\b[^>]*\bid="orbit"[^>]*>)[\s\S]*?(<\/svg>)/, model.diagram(planet, phase));
    return section;
  });
}
if (require.main === module) {
  const file = path.resolve(__dirname, '../index.html');
  const html = fs.readFileSync(file, 'utf8');
  const next = syncDefault(html);
  if (process.argv.includes('--check')) {
    if (html !== next) throw Error('Run node scripts/sync-orbit-distance.cjs');
  } else if (html !== next) fs.writeFileSync(file, next);
}
module.exports = syncDefault;
