/* MINA Official • 2026-12-28. One explicitly opted-in stream, no automatic page views. */
(() => {
  'use strict';
  const host = 'https://djnaoyaman.github.io';
  const measurement = 'G-H8FLV1B8H1';
  const container = 'GTM-5C8NB8QH';
  const site = 'earthnumber', category = 'science', group = 'exhibition';
  // Fixed public paths only. Keep this list in sync with the published edition.
  const pages = new Set(["/earthnumber/aging-snow-albedo.html","/earthnumber/air-composition.html","/earthnumber/air-density.html","/earthnumber/air-scale-height.html","/earthnumber/altitude-pressure.html","/earthnumber/annual-water-cycle.html","/earthnumber/ant-population.html","/earthnumber/antarctic-ice-thickness.html","/earthnumber/asteroid-occultation-chords.html","/earthnumber/atmosphere-scale.html","/earthnumber/atmospheric-mass.html","/earthnumber/atmospheric-river.html","/earthnumber/aurora-height.html","/earthnumber/author.html","/earthnumber/carbon-stores.html","/earthnumber/cloud-weight.html","/earthnumber/co2-history.html","/earthnumber/comet-tail-direction.html","/earthnumber/core-temperature.html","/earthnumber/cosmic-dust.html","/earthnumber/crust-earth-elements.html","/earthnumber/day-length.html","/earthnumber/daylight.html","/earthnumber/death-valley-sailing-stones.html","/earthnumber/deep-biosphere-size.html","/earthnumber/deep-life-below-surface.html","/earthnumber/deep-ocean-age.html","/earthnumber/described-species.html","/earthnumber/dew-point.html","/earthnumber/discoveries.html","/earthnumber/dna-length.html","/earthnumber/doppler-pitch.html","/earthnumber/earth-behind-phobos.html","/earthnumber/earth-composition.html","/earthnumber/earth-density.html","/earthnumber/earth-elevation-histogram.html","/earthnumber/earth-escape.html","/earthnumber/earth-flattening.html","/earthnumber/earth-heat-flow.html","/earthnumber/earth-history-clock.html","/earthnumber/earth-layers.html","/earthnumber/earth-magnetotail.html","/earthnumber/earth-mars-distance.html","/earthnumber/earth-moon-barycenter.html","/earthnumber/earth-moon-from-mars.html","/earthnumber/earth-motion-speed.html","/earthnumber/earth-water-spheres.html","/earthnumber/earthquake-energy.html","/earthnumber/earthshine-crescent-moon.html","/earthnumber/enceladus-water-plume.html","/earthnumber/europa-ocean-volume.html","/earthnumber/europa-oxygen-production.html","/earthnumber/europa-ridged-plains.html","/earthnumber/everest-chimborazo.html","/earthnumber/exhibits.html","/earthnumber/exoplanet-transit-depth.html","/earthnumber/fault-rupture-scale.html","/earthnumber/food-web-energy-transfer.html","/earthnumber/forest-carbon-budget.html","/earthnumber/foucault-pendulum.html","/earthnumber/gas-pulse.html","/earthnumber/genre-air.html","/earthnumber/genre-environment.html","/earthnumber/genre-geology.html","/earthnumber/genre-life.html","/earthnumber/genre-matter.html","/earthnumber/genre-physics.html","/earthnumber/genre-space.html","/earthnumber/genre-water.html","/earthnumber/geoid-height.html","/earthnumber/geothermal-gradient.html","/earthnumber/global-biomass.html","/earthnumber/global-farmland.html","/earthnumber/global-nitrogen-fixation.html","/earthnumber/gps-clock-drift.html","/earthnumber/great-circle-route.html","/earthnumber/greenhouse-layer.html","/earthnumber/greenland-sea-level.html","/earthnumber/groundwater-age.html","/earthnumber/heat-storage.html","/earthnumber/horizon-distance.html","/earthnumber/hubble-extreme-deep-field.html","/earthnumber/human-cells-bacteria.html","/earthnumber/human-made-mass.html","/earthnumber/iapetus-equatorial-ridge.html","/earthnumber/","/earthnumber/ingenuity-first-flight.html","/earthnumber/international-date-line.html","/earthnumber/io-eclipse-light-delay.html","/earthnumber/io-pele-plume-height.html","/earthnumber/iron-in-earth.html","/earthnumber/irradiance.html","/earthnumber/jezero-ancient-lake.html","/earthnumber/jupiter-flattening.html","/earthnumber/jupiter-great-red-spot.html","/earthnumber/jupiter-moon-resonance.html","/earthnumber/kola-borehole.html","/earthnumber/lake-size-and-volume.html","/earthnumber/land-elevation-area.html","/earthnumber/land-ocean-area.html","/earthnumber/land-ocean-primary-production.html","/earthnumber/largest-fungus.html","/earthnumber/leaf-stomata.html","/earthnumber/life-temperature-pressure.html","/earthnumber/lifespan-and-generations.html","/earthnumber/lightning-flashes.html","/earthnumber/lunar-eclipse-orbit.html","/earthnumber/lunar-feather-drop.html","/earthnumber/lunar-impact-seismogram.html","/earthnumber/lunar-recession.html","/earthnumber/mammal-biomass.html","/earthnumber/mammal-metabolic-scaling.html","/earthnumber/mantle-travel-time.html","/earthnumber/map-equal-area.html","/earthnumber/mars-dust-devil.html","/earthnumber/mars-dust-storm.html","/earthnumber/mars-earth-canyons.html","/earthnumber/mars-jump.html","/earthnumber/mars-polar-ice.html","/earthnumber/mars-seasons.html","/earthnumber/mars-sound-speed.html","/earthnumber/mars-sun-size.html","/earthnumber/mars-sunset.html","/earthnumber/mars-surface-pressure.html","/earthnumber/mars-two-moons.html","/earthnumber/mars-year-length.html","/earthnumber/mercury-polar-ice.html","/earthnumber/mercury-solar-day.html","/earthnumber/mercury-solar-transit.html","/earthnumber/mercury-sunlight.html","/earthnumber/mercury-transit.html","/earthnumber/meteor-shower-speed.html","/earthnumber/mid-ocean-ridge.html","/earthnumber/mineral-species-count.html","/earthnumber/mohs-hardness.html","/earthnumber/moon-earth-distance.html","/earthnumber/moon-earth-scale.html","/earthnumber/moon-illusion.html","/earthnumber/moon-libration.html","/earthnumber/moon-orbit-day.html","/earthnumber/moon-phases.html","/earthnumber/moon-synchronous-rotation.html","/earthnumber/moon-two-months.html","/earthnumber/moon.html","/earthnumber/moonlight-daylight-street-lux.html","/earthnumber/mountain-erosion-rates.html","/earthnumber/neptune-winds.html","/earthnumber/normal-gravity.html","/earthnumber/observable-stars.html","/earthnumber/ocean-average-depth.html","/earthnumber/ocean-depth-pressure.html","/earthnumber/ocean-floor-age.html","/earthnumber/ocean-gold.html","/earthnumber/ocean-oxygen-balance.html","/earthnumber/ocean-shelf-depth.html","/earthnumber/ocean-sound-channel.html","/earthnumber/ocean-volume-cube.html","/earthnumber/olympus-mons-height.html","/earthnumber/oxygen-history.html","/earthnumber/ozone-column.html","/earthnumber/ph-hydrogen-ion.html","/earthnumber/phobos-solar-transit.html","/earthnumber/plastic-use.html","/earthnumber/pluto-blue-haze.html","/earthnumber/polaris-latitude.html","/earthnumber/pollen-blood-hair-scale.html","/earthnumber/postglacial-uplift.html","/earthnumber/potential-energy.html","/earthnumber/precession.html","/earthnumber/precipitable-water.html","/earthnumber/radiation-budget.html","/earthnumber/radiometric-half-life.html","/earthnumber/rain.html","/earthnumber/rainbow-height.html","/earthnumber/raindrop-speed.html","/earthnumber/rainfall-volume.html","/earthnumber/red-moon-lunar-eclipse.html","/earthnumber/river-discharge.html","/earthnumber/rock-cycle-time.html","/earthnumber/rotation-centrifugal.html","/earthnumber/sahara-amazon-dust.html","/earthnumber/saturn-polar-hexagon.html","/earthnumber/saturn-ring-plane.html","/earthnumber/sea-ice-land-ice.html","/earthnumber/sea-water-density.html","/earthnumber/sea-water-freezing.html","/earthnumber/seafloor-mapping.html","/earthnumber/seawater-microbial-cells.html","/earthnumber/sedimentation-thickness.html","/earthnumber/seismic-wave-paths.html","/earthnumber/shadow-earth-circumference.html","/earthnumber/sky-light-scattering.html","/earthnumber/soil-carbon-depth.html","/earthnumber/soil-formation-rate.html","/earthnumber/solar-day.html","/earthnumber/solar-eclipse-diameters.html","/earthnumber/solar-energy-hour.html","/earthnumber/solar-limb-darkening.html","/earthnumber/solar-noon.html","/earthnumber/solid-earth-tide.html","/earthnumber/sound-speed.html","/earthnumber/speed-of-light-earth.html","/earthnumber/stellar-parallax.html","/earthnumber/sun-absorption-lines.html","/earthnumber/sun-differential-rotation.html","/earthnumber/sun-earth-scale.html","/earthnumber/sun-moon-apparent-size.html","/earthnumber/surface-albedo.html","/earthnumber/surface-area.html","/earthnumber/tectonic-plate-speed.html","/earthnumber/temperature-baseline.html","/earthnumber/thunder-distance.html","/earthnumber/tidal-range.html","/earthnumber/titan-methane-lakes.html","/earthnumber/toyama-bay-mirage.html","/earthnumber/tree-height-crown.html","/earthnumber/tree-root-depth.html","/earthnumber/true-north-magnetic-north.html","/earthnumber/tsunami-speed-depth.html","/earthnumber/uranus-seasons.html","/earthnumber/venus-cloud-superrotation.html","/earthnumber/venus-phases.html","/earthnumber/water-phase-heat.html","/earthnumber/water-temperature-density.html","/earthnumber/water.html","/earthnumber/wave-period-power.html","/earthnumber/wind-chill.html","/earthnumber/world-freshwater-withdrawals.html","/earthnumber/world-population-standing-area.html","/earthnumber/zodiacal-light.html","/earthnumber/zooplankton-body-water.html"]);
  const normalize = () => location.pathname.replace(/\/index\.html$/, '/');
  const path = normalize();
  if (location.origin !== host || !pages.has(path) || window.top !== window.self || window.__minaOfficial) return;
  const panel = document.querySelector('[data-mina-consent]');
  if (!panel || window.gtag || window.google_tag_manager ||
      document.querySelector('script[src*="googletagmanager.com/"]')) return;
  window.__minaOfficial = true;
  const consent = 'mina:consent:' + site + ':v1';
  const disable = 'ga-disable-' + measurement;
  const internal = ['mina:production','mina:opt-out','mina_internal','mina_analytics_disabled',
                    'mina.kpp.internal','kpp_internal','mina.kikizake.internal','buncho.analytics.qa'];
  const item = path.slice(path.lastIndexOf('/') + 1).replace(/\.html$/, '') || 'index';
  const page = Object.freeze({
    site_id: site, site_category: category, content_group: group, content_id: item,
    page_location: host + path, page_title: 'Earth Number' + ' | ' + item, page_referrer: ''
  });
  let started = false, stopped = false, failed = false;
  const on = value => value === '1' || value === 'true';
  function choice() {
    try {
      const query = new URLSearchParams(location.search);
      if (query.get('mina_no_track') === '1' || query.get('mina_internal') === '1') {
        localStorage.setItem('mina:production','1');
        return 'blocked';
      }
      if (location.origin !== host || normalize() !== path || navigator.webdriver ||
          navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1' ||
          window.minaOptOut || window.__MINA_INTERNAL__ || window['ga-disable-G-BRYWJ6L872'] ||
          (window[disable] && !stopped) ||
          Object.keys(window).some(k => k.startsWith('ga-disable-') && k !== disable && window[k]) ||
          internal.some(k => on(localStorage.getItem(k)) || on(sessionStorage.getItem(k))) ||
          localStorage.getItem('analytics_consent') === 'denied' ||
          /(?:^|;\s*)(?:(?:mina_internal|mina_analytics_disabled|kpp_internal|mina:production|mina:opt-out)=(?:1|true)|analytics_consent=denied)(?:;|$)/.test(document.cookie) ||
          [...query.keys()].some(k => /^(?:(?:qa|debug|preview|test|analytics|release|mina_preview|mina_internal|mina_no_track)(?:$|[_-])|gtm_)/i.test(k)) ||
          query.get('via') === 'test' || /^#(?:preview|debug|qa|test|gtm_)/i.test(location.hash)) return 'blocked';
      return localStorage.getItem(consent) === 'granted' ? 'granted' : 'denied';
    } catch { return 'blocked'; }
  }
  function stop() {
    if (started) {
      window[disable] = true;
      stopped = true;
    }
  }
  // Explicit lists prevent raw search terms, names and arbitrary URLs entering events.
  function params(name, p) {
    if (name === 'share' && ['native','copy_link'].includes(p.method)) {
      return {method:p.method};
    }
    
    if (name === 'content_filter' && ['level','genre','reset'].includes(p.filter_type) &&
        ['all','basic','advanced','space','air','water','geology','matter','physics','life','environment'].includes(p.filter_value))
      return {filter_type:p.filter_type,filter_value:p.filter_value};
    if (["distance","motion","atmosphere","inside","elements","time","water","cycles","light","stars","solar","lightning","quake","airmass","dna","mammals","species","humanmass","plastic","cloud","dust","rotation","seafloor","gold","ridge","plates","coreheat","fungus","ants","bacteria","minerals","moon-recession","rain-volume","ocean-pressure","altitude-pressure","sea-ice-land-ice","crust-earth-elements","sun-earth-scale","moon-earth-scale","moon-earth-distance","moon-orbit-day","moon-two-months","sun-moon-apparent-size","daylight","irradiance","precession","surface-area","land-ocean-area","earth-flattening","geoid-height","earth-escape","normal-gravity","potential-energy","earth-density","earth-moon-barycenter","rotation-centrifugal","air-composition","air-density","air-scale-height","dew-point","precipitable-water","wind-chill","raindrop-speed","sound-speed","oxygen-history","ozone-column","gas-pulse","temperature-baseline","heat-storage","sea-water-density","ocean-average-depth","ocean-volume-cube","tsunami-speed-depth","wave-period-power"].includes(p.item_id) || (typeof p.item_id === 'string' && pages.has('/earthnumber/' + p.item_id + '.html'))) {
      if (name === 'art_interaction' && ['keyboard','button','scroll','range','radio','select'].includes(p.control_type))
        return {item_id:p.item_id,control_type:p.control_type};
      if (name === 'select_content' && p.content_type === 'exhibit')
        return {item_id:p.item_id,content_type:'exhibit'};
    }
    return null;
  }
  function tag() { window.dataLayer.push(arguments); }
  function publish(name, fields) {
    if (stopped || failed || document.prerendering || choice() !== 'granted') {
      if (started && choice() !== 'granted') stop();
      return false;
    }
    tag('event', name, {...page, ...fields, send_to:measurement});
    return true;
  }
  window.minaTrack = (name, p = {}) => {
    try {
      if (!started || name === 'page_view') return false;
      const safe = params(name, p);
      return safe !== null && publish(name, safe);
    } catch { return false; }
  };
  function start() {
    if (started || stopped || failed || document.prerendering || choice() !== 'granted') return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    tag('consent','default',{analytics_storage:'granted', ad_storage:'denied',
      ad_user_data:'denied', ad_personalization:'denied', personalization_storage:'denied'});
    tag('set',{...page, send_page_view:false, allow_google_signals:false,
      allow_ad_personalization_signals:false, ads_data_redaction:true, url_passthrough:false});
    window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
    const tagScript = document.createElement('script');
    tagScript.async = true;
    tagScript.referrerPolicy = 'no-referrer';
    tagScript.src = 'https://www.googletagmanager.com/gtm.js?id=' + container;
    tagScript.onerror = () => { failed = true; stop(); refresh(); };
    document.head.appendChild(tagScript);
    publish('page_view', {});
  }
  function button(label) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'mina-choice';
    b.textContent = label;
    return b;
  }
  const toggle = button('アクセス解析の設定');
  const details = document.createElement('span');
  details.className = 'mina-details';
  details.hidden = true;
  details.id = 'mina-analytics-details';
  toggle.setAttribute('aria-controls',details.id);
  toggle.setAttribute('aria-expanded','false');
  const yes = button('許可する'), no = button('許可しない');
  details.append(' この作品の閲覧と操作を、サイト改善のためGoogle アナリティクスで集計します。許可するとCookieを使います。広告には利用しません。いつでも変更できます。 ',yes,' ',no);
  panel.append(toggle,details);
  function refresh() {
    const state = choice();
    if (state !== 'granted') stop();
    else try { start(); } catch { failed = true; stop(); }
    yes.disabled = state === 'blocked';
    toggle.setAttribute('aria-pressed',String(state === 'granted' && !failed && !stopped));
    toggle.textContent = 'アクセス解析の設定　' + (failed ? '読込失敗' : state !== 'granted' ? 'オフ' :
      stopped ? '次の表示からオン' : 'オン');
  }
  toggle.addEventListener('click', () => {
    details.hidden = !details.hidden;
    toggle.setAttribute('aria-expanded',String(!details.hidden));
    refresh();
  });
  function choose(value) {
    try {
      if (value === 'denied' || choice() !== 'blocked') localStorage.setItem(consent,value);
    } catch { stop(); }
    details.hidden = true;
    toggle.setAttribute('aria-expanded','false');
    refresh();
    toggle.focus();
  }
  yes.addEventListener('click', () => choose('granted'));
  no.addEventListener('click', () => choose('denied'));
  ['pageshow','storage','popstate','hashchange'].forEach(e => window.addEventListener(e,refresh));
  ['visibilitychange','prerenderingchange'].forEach(e => document.addEventListener(e,refresh));
  refresh();
})();
