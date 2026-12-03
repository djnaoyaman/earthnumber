import {works} from './works.js';

const $ = id => document.getElementById(id);
const query = new URLSearchParams(location.search);
const isPreview = query.get('preview') === '1';
const avoidMotion = matchMedia('(prefers-reduced-motion: reduce)');
const playlist = works.filter(work => work.status === 'approved' || (isPreview && work.status === 'prototype'));
const period = 18000;
let index = Math.max(0, playlist.findIndex(work => work.id === query.get('work')));
let rotating = playlist.length > 1 && query.get('mode') === 'cycle' && !avoidMotion.matches;
let paused = false;
let timer = null;

$('edition').textContent = isPreview ? '設計試作 / NOT FOR EXHIBITION' : '会場展示';
for (const work of playlist) $('select').add(new Option(`展示 ${work.number.split(' / ')[0]}｜${work.label}`, work.id));
$('select').disabled = !playlist.length;
$('cycle').disabled = playlist.length < 2 || avoidMotion.matches;
if (!playlist.length) $('select').options[0].textContent = '公開準備中';
else $('select').remove(0);
$('full').disabled = !document.fullscreenEnabled;

function render() {
  const work = playlist[index];
  if (!work) return;
  const ui = {
    number: work.number, title: work.title, caption: work.caption, context: work.context,
  };
  for (const [id, text] of Object.entries(ui)) $(id).textContent = text;
  $('art').innerHTML = work.render();
  const parts = [[work.amount, 'amount'], [work.unit, 'unit'], [work.qualifier, 'qualifier']];
  $('measure').replaceChildren(...parts.map(([text, className]) => {
    const span = document.createElement('span'); span.className = className; span.textContent = text; return span;
  }));
  $('qr').src = `qr/${work.id}.svg`;
  $('work-link').href = work.anchor;
  for (const id of ['art', 'measure', 'work-link']) $(id).hidden = false;
  $('select').value = work.id;
}

function updateControls() {
  $('cycle').setAttribute('aria-pressed', String(rotating && !paused));
  $('pause').disabled = !rotating;
  $('pause').setAttribute('aria-pressed', String(paused));
  $('pause').textContent = paused ? '再開' : '停止';
}
function schedule() {
  clearTimeout(timer);
  if (!rotating || paused || document.hidden || avoidMotion.matches) return;
  timer = setTimeout(() => {
    index = (index + 1) % playlist.length;
    render();
    schedule();
  }, period);
}
function rememberMode() {
  const url = new URL(location.href);
  url.searchParams.set('mode', rotating ? 'cycle' : 'fixed');
  if (playlist[index]) url.searchParams.set('work', playlist[index].id);
  history.replaceState(null, '', url);
}
$('select').addEventListener('change', () => {
  index = playlist.findIndex(work => work.id === $('select').value);
  rotating = paused = false;
  render(); updateControls(); schedule(); rememberMode();
});
$('cycle').addEventListener('click', () => {
  if (avoidMotion.matches) return;
  rotating = true; paused = false;
  updateControls(); schedule(); rememberMode();
});
$('pause').addEventListener('click', () => {
  if (!rotating) return;
  paused = !paused;
  updateControls(); schedule();
});
$('full').addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    $('status').textContent = 'この画面では全画面に切り替えられません。';
  }
});
document.addEventListener('fullscreenchange', () => {
  $('full').textContent = document.fullscreenElement ? '全画面を終了' : '全画面';
});
document.addEventListener('visibilitychange', schedule);
avoidMotion.addEventListener('change', () => {
  $('cycle').disabled = playlist.length < 2 || avoidMotion.matches;
  if (avoidMotion.matches) {
    rotating = paused = false; rememberMode();
  }
  updateControls(); schedule();
});
render(); updateControls(); schedule();

function offlineStatus(value) {
  $('status').textContent = value;
  $('status').dataset.state = value === '通信なしでも展示できます' ? 'ready' : 'pending';
}
if ('serviceWorker' in navigator) {
  let prepared = false;
  let preparationEnded = false;
  offlineStatus('オフライン展示の準備中');
  const fail = () => {
    if (!prepared && !preparationEnded) {
      preparationEnded = true;
      offlineStatus('オフライン準備を確認できません。通信を確認して再読込してください。');
    }
  };
  const expiry = setTimeout(fail, 20000);
  navigator.serviceWorker.register('./sw.js', {updateViaCache: 'none'}).then(async reg => {
    await navigator.serviceWorker.ready;
    const request = () => {
      if (prepared || preparationEnded) return;
      const controller = navigator.serviceWorker.controller;
      if (!controller) return;
      const channel = new MessageChannel();
      channel.port1.onmessage = ({data}) => {
        if (prepared || preparationEnded || data?.type !== 'signage-preload') return;
        if (data.verified) {
          prepared = true; clearTimeout(expiry);
          offlineStatus('通信なしでも展示できます');
        } else fail();
      };
      // Ask the current controller; a first visit waits for clients.claim().
      controller.postMessage({type:'signage-preload'}, [channel.port2]);
    };
    navigator.serviceWorker.addEventListener('controllerchange', request);
    if (reg.scope === new URL('./',location.href).href) request();
    else fail();
  }).catch(fail);
} else offlineStatus('この端末ではオフライン準備を利用できません。');
