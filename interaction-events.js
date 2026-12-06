/* Explicit interaction events; initial rendering and search text are never measured. */
(function () {
  'use strict';
  if (window.EarthNumberInteractionEvents) return;
  window.EarthNumberInteractionEvents = true;
  const destination = 'G-BRYWJ6L872';
  const exhibits = new Set(["distance","motion","atmosphere","inside","elements","time","water","cycles","light","stars","solar","lightning","quake","airmass","dna","mammals","species","humanmass","plastic","cloud","dust","rotation","seafloor","gold","ridge","plates","coreheat","fungus","ants","bacteria","minerals","moon-recession","rain-volume","ocean-pressure","altitude-pressure","sea-ice-land-ice","crust-earth-elements","sun-earth-scale","moon-earth-scale","moon-earth-distance","moon-orbit-day","moon-two-months","sun-moon-apparent-size","daylight","irradiance","precession","surface-area","land-ocean-area","earth-flattening","geoid-height","earth-escape","normal-gravity","potential-energy","earth-density","earth-moon-barycenter","rotation-centrifugal","air-composition","air-density","air-scale-height","dew-point","precipitable-water","wind-chill","raindrop-speed","sound-speed","oxygen-history","ozone-column","gas-pulse","temperature-baseline","heat-storage","sea-water-density","ocean-average-depth","ocean-volume-cube","tsunami-speed-depth","wave-period-power"]);
  const individual = Object.freeze({'altitude-pressure':'/earthnumber/altitude-pressure.html','sea-ice-land-ice':'/earthnumber/sea-ice-land-ice.html','crust-earth-elements':'/earthnumber/crust-earth-elements.html','sun-earth-scale':'/earthnumber/sun-earth-scale.html','moon-earth-scale':'/earthnumber/moon-earth-scale.html','moon-earth-distance':'/earthnumber/moon-earth-distance.html','moon-orbit-day':'/earthnumber/moon-orbit-day.html','moon-two-months':'/earthnumber/moon-two-months.html','sun-moon-apparent-size':'/earthnumber/sun-moon-apparent-size.html','daylight':'/earthnumber/daylight.html','irradiance':'/earthnumber/irradiance.html','precession':'/earthnumber/precession.html','surface-area':'/earthnumber/surface-area.html','land-ocean-area':'/earthnumber/land-ocean-area.html','earth-flattening':'/earthnumber/earth-flattening.html','geoid-height':'/earthnumber/geoid-height.html','earth-escape':'/earthnumber/earth-escape.html','normal-gravity':'/earthnumber/normal-gravity.html','potential-energy':'/earthnumber/potential-energy.html','earth-density':'/earthnumber/earth-density.html','earth-moon-barycenter':'/earthnumber/earth-moon-barycenter.html','rotation-centrifugal':'/earthnumber/rotation-centrifugal.html','air-composition':'/earthnumber/air-composition.html','air-density':'/earthnumber/air-density.html','air-scale-height':'/earthnumber/air-scale-height.html','dew-point':'/earthnumber/dew-point.html','precipitable-water':'/earthnumber/precipitable-water.html','wind-chill':'/earthnumber/wind-chill.html','raindrop-speed':'/earthnumber/raindrop-speed.html','sound-speed':'/earthnumber/sound-speed.html','oxygen-history':'/earthnumber/oxygen-history.html','ozone-column':'/earthnumber/ozone-column.html','gas-pulse':'/earthnumber/gas-pulse.html','temperature-baseline':'/earthnumber/temperature-baseline.html','heat-storage':'/earthnumber/heat-storage.html','sea-water-density':'/earthnumber/sea-water-density.html','ocean-average-depth':'/earthnumber/ocean-average-depth.html','ocean-volume-cube':'/earthnumber/ocean-volume-cube.html','tsunami-speed-depth':'/earthnumber/tsunami-speed-depth.html','wave-period-power':'/earthnumber/wave-period-power.html'});
  const discoveries = new Set(["moon-recession","rain-volume","ocean-pressure"]);
  const genres = new Set(["all","space","air","water","geology","matter","physics","life","environment"]);
  const interacted = new Set();
  const selected = {
    level: document.querySelector('button[data-level][aria-pressed="true"]')?.dataset.level || 'all',
    genre: document.querySelector('button[data-genre][aria-pressed="true"]')?.dataset.genre || 'all'
  };
  function emit(name, values) {
    try {
      if (location.hostname !== 'djnaoyaman.github.io' || !location.pathname.startsWith('/earthnumber/') ||
          typeof window.gtag !== 'function' || window['ga-disable-' + destination]) return;
      window.gtag('event', name, {...values, send_to: destination,
        page_location: location.origin + location.pathname,
        page_referrer: (document.referrer || '').split(/[?#]/)[0]});
    } catch (_) { /* A measurement must never interrupt an exhibit. */ }
  }
  function interaction(control, type, event) {
    const id = control.closest('.exhibit[id], main#moon-earth-distance, main#moon-orbit-day, main#moon-two-months, main#sun-moon-apparent-size, main#daylight, main#irradiance, main#precession, main#surface-area, main#land-ocean-area, main#earth-flattening, main#geoid-height, main#earth-escape, main#normal-gravity, main#potential-energy, main#earth-density, main#earth-moon-barycenter, main#rotation-centrifugal, main#air-composition, main#air-density, main#air-scale-height, main#dew-point, main#precipitable-water, main#wind-chill, main#raindrop-speed, main#sound-speed, main#oxygen-history, main#ozone-column, main#gas-pulse, main#temperature-baseline, main#heat-storage, main#sea-water-density, main#ocean-average-depth, main#ocean-volume-cube, main#tsunami-speed-depth, main#wave-period-power')?.id;
    if (!exhibits.has(id) || interacted.has(id) || control.disabled) return;
    if (id === 'moon-orbit-day' && !control.matches('#time-slider, [data-set]')) return;
    if (id === 'moon-earth-distance' && !control.matches('#distance-track, [data-move]')) return;
    if (id === 'moon-two-months' && !control.matches('#day-slider, [data-day], input[name="frame"]')) return;
    if (id === 'sun-moon-apparent-size' && !control.matches('#sun-distance, #moon-distance, #angle-equal, #angle-near, #angle-reset')) return;
    if (id === 'daylight' && !control.matches('#latitude, [data-season], [data-lat]')) return;
    if (id === 'irradiance' && !control.matches('#latitude, [data-tilt], [data-lat]')) return;
    if (id === 'precession' && !control.matches('#year, [data-year]')) return;
    if (id === 'surface-area' && !control.matches('[data-zoom]')) return;
    if (id === 'land-ocean-area' && (!control.matches('[data-area-layout]') || !event?.earthNumberAreaChanged)) return;
    if (id === 'earth-flattening' && (!control.matches('[data-flat]') || !event?.earthNumberFlatChanged)) return;
    if (id === 'geoid-height' && (!control.matches('[data-site],[data-mag]') || !event?.earthNumberGeoidChanged)) return;
    if (id === 'earth-escape' && (!control.matches('[data-track]') || !event?.earthNumberEscapeChanged)) return;
    if (id === 'normal-gravity' && (!control.matches('[data-dimension]') || !event?.earthNumberGravityChanged)) return;
    if (id === 'potential-energy' && (!control.matches('[data-dimension]') || !event?.earthNumberEnergyChanged)) return;
    if (id === 'earth-moon-barycenter' && (!control.matches('[data-dimension]') || !event?.earthNumberBaryChanged)) return;
    if (id === 'rotation-centrifugal' && (!control.matches('[data-dimension="latitude"]') || !event?.earthNumberSpinChanged)) return;
    if (id === 'earth-density' && (!control.matches('[data-dimension]') || !event?.earthNumberDensityChanged)) return;
    if (id === 'air-composition' && (!control.matches('[data-air-choice]') || !event?.earthNumberAirChanged)) return;
    if (id === 'air-density' && (!control.matches('[data-density-axis]') || !event?.earthNumberAirMassChanged)) return;
    if (id === 'air-scale-height' && (!control.matches('[data-scale-step]') || !event?.earthNumberScaleChanged)) return;
    if (id === 'dew-point' && (!control.matches('[data-dew-control]') || !event?.earthNumberDewChanged)) return;
    if (id === 'precipitable-water' && (!control.matches('[data-pw-volume]') || !event?.earthNumberPwChanged)) return;
    if (id === 'sound-speed' && (!control.matches('[data-ss-play]') || !event?.earthNumberSsPlayed)) return;
    if (id === 'raindrop-speed' && (!control.matches('[data-rs-play]') || !event?.earthNumberRsPlayed)) return;
    if (id === 'wind-chill' && (!control.matches('[data-wc-axis]') || !event?.earthNumberWcChanged)) return;
    if (id === 'oxygen-history' && !(control.matches('#oxygen-age') || (control.matches('[data-year]') && event?.earthNumberOxygenChanged))) return;
    if (id === 'ozone-column' && !(control.matches('#ozone-amount') || (control.matches('[data-du]') && event?.earthNumberOzoneChanged))) return;
    if (id === 'gas-pulse' && !(control.matches('#pulse-years') || (control.matches('[data-years]') && event?.earthNumberPulseChanged))) return;
    if (id === 'temperature-baseline' && !(control.matches('#year73') || (control.matches('[data-baseline]') && event?.earthNumberTempChanged))) return;
    if (id === 'heat-storage' && !(control.matches('[data-heat-mode]') && event?.earthNumberHeatChanged)) return;
    if (id === 'sea-water-density' && !event?.earthNumberDensityChanged) return;
    if (id === 'ocean-average-depth' && !event?.earthNumberDepthChanged) return;
    if (id === 'wave-period-power' && !event?.earthNumberWaveChanged) return;
    if (id === 'tsunami-speed-depth' && !event?.earthNumberDepthChanged) return;
    if (id === 'ocean-volume-cube' && !event?.earthNumberCubeChanged) return;
    interacted.add(id);
    emit('simulation_interact', {item_id: id, control_type: type});
  }
  window.addEventListener('popstate', () => {
    selected.level = document.querySelector('button[data-level][aria-pressed="true"]')?.dataset.level || 'all';
    selected.genre = document.querySelector('button[data-genre][aria-pressed="true"]')?.dataset.genre || 'all';
  });
  document.addEventListener('click', event => {
    if (!event.isTrusted) return;
    const link = event.target.closest?.('a[href]');
    if (link && !event.defaultPrevented) {
      try {
        const url = new URL(link.href, location.href);
        const id = url.hash.slice(1) || (Object.keys(individual).find(key => individual[key] === url.pathname) || '');
        const path = url.pathname === '/earthnumber/' ? '/earthnumber/index.html' : url.pathname;
        const target = (Object.hasOwn(individual,id) ? individual[id] : discoveries.has(id) ? '/earthnumber/discoveries.html' : '/earthnumber/index.html');
        if (url.origin === location.origin && path === target && exhibits.has(id))
          emit('select_content', {content_type: 'exhibit', item_id: id});
      } catch (_) {}
    }
    const button = event.target.closest?.('button');
    if (!button || button.disabled || button.getAttribute("aria-disabled") === "true") return;
    if (button.closest('#catalogFilters')) {
      const type = button.dataset.level ? 'level' : button.dataset.genre ? 'genre' : null;
      const value = type && button.dataset[type];
      if (type && (type === 'level' ? ['all','basic','advanced'].includes(value) : genres.has(value)) && selected[type] !== value) {
        selected[type] = value;
        emit('content_filter', {filter_type: type, filter_value: value});
      } else if (button.id === 'resetFilters' && (selected.level !== 'all' || selected.genre !== 'all')) {
        selected.level = selected.genre = 'all';
        emit('content_filter', {filter_type: 'reset', filter_value: 'all'});
      }
      return;
    }
    interaction(button, 'button', event);
  });
  function distanceInput(event) {
    const el = event.target.closest?.('#moon-earth-distance #distance-track');
    if (!event.isTrusted || !el) return;
    if (event.type === 'keydown' && !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    if (event.type === 'wheel' && !(event.deltaX || (event.shiftKey && event.deltaY))) return;
    interaction(el, event.type === 'keydown' ? 'keyboard' : 'scroll');
  }
  document.addEventListener('keydown', distanceInput, true);
  document.addEventListener('keydown', event => {
    if (event.isTrusted && event.target.matches?.('#sun-moon-apparent-size input[type=range], #daylight #latitude, #irradiance #latitude, #precession #year') && ['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(event.key)) interaction(event.target, 'keyboard');
  }, true);
  document.addEventListener('wheel', distanceInput, {passive:true});
  document.addEventListener('touchmove', distanceInput, {passive:true});
  document.addEventListener('change', event => {
    if (!event.isTrusted) return;
    const control = event.target;
    if (control.matches?.('input[type="range"]')) interaction(control, 'range');
    else if (control.matches?.('input[type="radio"][name="medium"]') && control.closest('#sea-ice-land-ice')) interaction(control, 'radio');
    else if (control.matches?.('input[type="radio"][name="element"]') && control.closest('#crust-earth-elements')) interaction(control, 'radio');
    else if (control.matches?.('input[type="radio"][name="dimension"]') && control.closest('#sun-earth-scale')) interaction(control, 'radio');
    else if (control.matches?.('input[type="radio"][name="dimension"]') && control.closest('#moon-earth-scale')) interaction(control, 'radio');
    else if (control.matches?.('input[type="radio"][name="frame"]') && control.closest('#moon-two-months')) interaction(control, 'radio');
    else if (control.matches?.('input[type="radio"][data-dew-control]') && control.closest('#dew-point')) interaction(control, 'radio', event);
    else if (control.matches?.('select')) interaction(control, 'select', event);
  });
})();
