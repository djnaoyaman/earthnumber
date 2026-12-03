'use strict';
// NASA mean orbit radii (AU) in a simplified circular, coplanar model.
// IAU 2012 B2 defines the AU; CODATA supplies the speed of light in vacuum.
const orbitDistance = (() => {
  const planets=[['水星','MERCURY',.387,'#b9b4a5'],['金星','VENUS',.723,'#d1bc8b'],['火星','MARS',1.524,'#f47954'],['木星','JUPITER',5.203,'#c1a98b'],['土星','SATURN',9.537,'#ddcc9f'],['天王星','URANUS',19.191,'#a7dad7'],['海王星','NEPTUNE',30.069,'#879fe9']];
  const initialPlanetIndex = planets.findIndex(p => p[1] === 'MARS'), initialPhase = 0;
  function readout(planetIndex, deg) {
    const p = planets[planetIndex], t = deg * Math.PI / 180;
    const km = Math.sqrt(1 + p[2] ** 2 - 2 * p[2] * Math.cos(t)) * 149597870.7;
    const seconds = Math.round(km / 299792.458);
    return {
      name: p[0], distance: (km / 1e8).toFixed(2), km, seconds,
      lightTime: `光で約${Math.floor(seconds / 60)}分${seconds % 60}秒`,
      phaseLabel: deg === 0 ? '同じ方向' : deg === 180 ? '太陽をはさんで反対' : deg + '度'
    };
  }
  function diagram(planetIndex, deg) {
    const p = planets[planetIndex], t = deg * Math.PI / 180;
    // Radius differences are compressed, preserving the inner/outer order.
    const scale=190/Math.sqrt(Math.max(1,p[2])),er=scale,pr=scale*Math.sqrt(p[2]),ex=500+er,ey=220,px=500+Math.cos(t)*pr,py=220-Math.sin(t)*pr;
    return `<g fill="none" stroke="#8DA9D9"><circle cx="500" cy="220" r="${er}"/><circle cx="500" cy="220" r="${pr}"/></g><line x1="${ex}" y1="${ey}" x2="${px}" y2="${py}" stroke="white" stroke-dasharray="5 4"/><circle cx="500" cy="220" r="9" fill="#E6BD65"/><circle cx="${ex}" cy="${ey}" r="6" fill="white"/><circle cx="${px}" cy="${py}" r="7" fill="${p[3]}"/><g fill="white" font-size="15"><text x="480" y="250">太陽</text><text x="${ex-15}" y="${ey+28}">地球</text><text x="${px-16}" y="${py-20}">${p[0]}</text></g>`;
  }
  return { planets, initialPlanetIndex, initialPhase, readout, diagram };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = orbitDistance;
