'use strict';
const motionComparison = (() => {
  const rulerKm = 1000;
  const speeds = Object.freeze({spin: 0.4651, orbit: 29.78, galaxy: 230});
  const precisionFormats = [0, 1, 2].map(maximumFractionDigits => new Intl.NumberFormat('ja-JP', {maximumFractionDigits}));
  function readout(kind, seconds) {
    const distance = speeds[kind] * seconds;
    const number = precisionFormats[distance < 10 ? 2 : distance < 100 ? 1 : 0].format(distance);
    return {distance, label: (distance === 0 ? '' : '約 ') + number, percent: Math.min(distance / rulerKm, 1) * 100};
  }
  return {rulerKm, speeds, readout};
})();
if (typeof module !== 'undefined' && module.exports) module.exports = motionComparison;
