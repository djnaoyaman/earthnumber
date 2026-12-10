'use strict';
// Each diagram represents its stated quantity; decorative movement is not used as a measuring scale.
const svgNS='http://www.w3.org/2000/svg';
function appendSvgLabel(parent,text){const p=document.createElement('p');p.className='visual-key';p.textContent=text;parent.insertAdjacentElement('afterend',p)}
$('.air-zoom')?.remove();$('.air-earth span').textContent='青いふちが、くらべる空気の層';$('.cross-section>span').textContent='地球の中の大きさを、同じ割合で縮めた図';$('.time-orbit>span').textContent='24時間で1周する特別な時計';
// Tenfold estimates really change the represented count tenfold.
$('#starField').classList.add('counted-stars');$('#starField').innerHTML='<i></i>'.repeat(1000);const starsHandler=()=>{const n=+$('#starExponent').value,count=10**(n-21);$('#starPower').textContent=n;$('#starLabel').textContent='1の後ろに0が'+n+'こ並ぶ数';$$('#starField i').forEach((e,i)=>e.classList.toggle('counted',i<count));$('#starField').setAttribute('aria-label',count+'マスを表示。1マスは10の21乗個の星を表します。')};$('#starExponent').oninput=starsHandler;starsHandler();appendSvgLabel($('#starField'),'1段右へ動かすと10倍。1マスに、とてもたくさんの星をまとめて表しています。1マス分の数は「もっとくわしく」で読めます。');
$('#stars .science-detail .note').append(' この図は1マスを10の21乗個分とし、10・100・1000マスで見積もりの違いを表しています。');
// No speed-changing sun rays: accumulated energy is represented by the filled bar.
$('.sun-orbit').setAttribute('aria-hidden','true');
// One row is one model second: all 44 markers advance together, with no flashing.
let flashReview=0;const flashUpdate=()=>{const f=Math.floor(flashTime*44)%44;$$('#flashDots i').forEach((e,i)=>e.classList.toggle('on',i<f))};setInterval(()=>{if(!allMotionPaused)flashUpdate()},100);appendSvgLabel($('#flashDots'),'44この点で1秒分。点が全部そろうと、次の1秒を数えます。強い点滅はさせていません。');
$('.quake-ripple')?.remove();
// DNA slider now changes a distance scale, not an unrelated spinning helix.
const dnaHandler=$('#dnaCells').oninput;function drawDna(){const n=+$('#dnaCells').value,round=n*1e12*2/1000/(2*149597870.7),width=900*round/70;$('#dnaHelix').innerHTML=`<path d="M50 100H950" stroke="#BFC8E0"/><rect x="50" y="70" width="${width}" height="30" fill="#0033AD"/>${Array.from({length:8},(_,i)=>`<path d="M${50+i*900/7} 100v8" stroke="#0A1F5C"/><text x="${50+i*900/7}" y="137" fill="#0A1F5C" font-size="15" text-anchor="middle">${i*10}</text>`).join('')}<text x="50" y="30" fill="#0A1F5C" font-size="16">地球から太陽までの往復回数</text>`}$('#dnaCells').oninput=()=>{dnaHandler();drawDna()};$('#dnaHelix').setAttribute('aria-label','つないだDNAの長さを、地球と太陽の間の往復回数で表す棒グラフ');drawDna();
// Same mass uses the same area; no perpetually changing shapes suggest a false time series.
appendSvgLabel($('.mass-balance'),'同じ重さを、同じ面積の四角でくらべています。2020年ごろの見積もりです。');
// A rope's total represented length changes as its diameter changes.
const ropeHandler=$('#plasticDiameter').oninput;function drawRope(){const cm=+$('#plasticDiameter').value,laps=(460e9/950/(Math.PI*(cm/200)**2)/1000)/40075,cells=laps/100;$('.plastic-loops').innerHTML=Array.from({length:1600},(_,i)=>{const f=Math.max(0,Math.min(1,cells-i));return `<rect x="${i%40*25}" y="${Math.floor(i/40)*4.5}" width="23" height="3.5" fill="#BFC8E0"/><rect x="${i%40*25}" y="${Math.floor(i/40)*4.5}" width="${23*f}" height="3.5" fill="#0033AD"/>`}).join('')}$('#plasticDiameter').oninput=()=>{ropeHandler();drawRope()};drawRope();appendSvgLabel($('.plastic-loops'),'1マスの青は、地球100周分の長さ。細くすると、同じ量から作れるひもが長くなります。');
// Stop a rotating grid from pretending to demonstrate changes in day length.
$('.rotation-diagram').innerHTML='<div class="day-comparison"><span>1秒を、1000こに分けた線</span><div id="dayRuler"></div><b id="dayReadout"></b></div>';const dayHandler=$('#rotationYears').oninput;$('#rotationYears').oninput=()=>{dayHandler();const ms=+$('#rotationYears').value/100*1.8;$('#dayRuler').style.setProperty('--day-fill',ms/1000*100+'%');$('#dayReadout').textContent=ms.toFixed(1)+'ミリ秒は、1秒の'+(ms/10).toFixed(2)+'%です。'};$('#rotationYears').oninput();
$('.sonar-sweep')?.remove();appendSvgLabel($('#seafloorGrid'),'青287マス ÷ 全部1000マス = 28.7%。マスの場所は、実際の地図とは関係ありません。');
// Geophysical plates: move a single measured plate, so distance and direction agree.
const plateUpdate=updatePlate;updatePlate=function(){plateUpdate();const dist=+$('#plateSpeed').value*+$('#plateYears').value/100;$('.plate-left').style.transform='none';$('.plate-right').style.transform=`translateX(${dist*1.3}px)`;$('.plate-left').textContent='くらべる位置';$('.plate-right').textContent='動く板 →'};$('#plateSpeed').oninput=updatePlate;$('#plateYears').oninput=updatePlate;updatePlate();$('.plate-scene>span').textContent='図では1 mを1.3 pxにして、板が進む向きときょりをくらべます。';
const cloudHandler=$('#cloudSize').oninput;$('#cloudSize').oninput=()=>{cloudHandler();$('#cloudObject').style.scale=+$('#cloudSize').value/2};$('#cloudSize').oninput();$('#cloudObject>span').textContent='小さな水のつぶ';
// Temperature bars share a zero-degree baseline; lengths are 6000 : 5500.
$$('.heat-compare>div>div')[0].style.width='100%';$$('.heat-compare>div>div')[1].style.width=(5500/6000*100)+'%';appendSvgLabel($('.heat-compare'),'どちらも0℃からの温度でくらべた棒です。');
// The moving ants remain an illustration; a quantitative strip answers the slider.
const antKey=document.createElement('p');antKey.id='antCompare';antKey.className='visual-key';$('#antParade').insertAdjacentElement('afterend',antKey);const antHandler=$('#antPeople').oninput;$('#antPeople').oninput=()=>{antHandler();antKey.textContent='人が'+$('#antPeople').value+'億人いると考えると、1人あたりアリ'+$('#antNum').textContent+'万匹分です。'};$('#antPeople').oninput();
// Each marker represents exactly one trillion cells, with equal shapes and size.
function drawMicro(n){$('#microScene').classList.remove('human-cells');$('#microScene').innerHTML=Array.from({length:n},()=>'<i></i>').join('');$('#microScene').setAttribute('aria-label','1つが1兆個を表す印を'+n+'こ表示')};drawMicro(38);$$('[data-bacteria]').forEach(b=>b.addEventListener('click',()=>drawMicro(+b.dataset.bacteria)));
// Explain percentages as parts of a whole, without changing the source estimates.
const elementHandler=()=>{const active=$$('[data-element]').find(b=>b.classList.contains('selected'));const e=elements[active?+active.dataset.element:0];$('#elementInfo').textContent='地球の重さを100こ分に分けると、'+e[1]+'は約'+e[2]+'こ分です。'};$$('[data-element]').forEach(b=>b.addEventListener('click',elementHandler));elementHandler();
const mineralSelect=selectMineral;selectMineral=function(i){mineralSelect(i);const m=minerals[i];$('#mineralText').textContent='地球を100 kgと考えると、'+m[1]+'は約'+m[2]+' kg分です。元素という、ものをつくる材料の一つです。'};$$('[data-mineral]').forEach(b=>b.onclick=()=>selectMineral(+b.dataset.mineral));selectMineral(0);
// Show fractions of a Tokyo-Dome plot, rather than rounding every loss up to one whole plot.
const forestHandler=$('#forestSeconds').oninput;$('#forestSeconds').oninput=()=>{forestHandler();const n=4.12e6*10000/(365.25*86400)*(+$('#forestSeconds').value)/46755;$$('#forestGrid span').forEach((e,i)=>{const f=Math.max(0,Math.min(1,n-i))*100;e.style.background=`linear-gradient(90deg,#BFC8E0 ${f}%,#547E77 ${f}%)`})};$('#forestSeconds').oninput();
// Clear Japanese labels for values changed by interaction.
const speciesHandler=$('#speciesToggle').onclick;$('#speciesToggle').onclick=()=>{speciesHandler();$('#species .eyebrow').textContent=showKnown?'名前がついている種類（2011年の研究）':'まだ名前がついていない種類（2011年の研究）';$('#speciesToggle').textContent=(showKnown?'まだ名前がない種類':'名前がついた種類')+'を見る ⇄'};
const plainLayer=[['地殻（外側の岩の層）','厚さは約5〜70 km','海の底では薄く、大陸では厚くなります。図では厚さ35 kmとして描いています。'],['マントル','深さ約2,900 kmまで','ほとんどは固い岩です。とても長い時間では、ゆっくり形を変えて流れます。'],['外核（外側の核）','深さ約2,900〜5,150 km','鉄などを多くふくむ、液体の部分です。中の流れは、地球の磁石のようなはたらきに関係します。'],['内核（中心の核）','深さ約5,150 kmから中心まで','鉄などを多くふくむ、固い部分です。熱くても、とても強い圧力で押されています。']];const reviewedSetLayer=setLayer;setLayer=function(i){reviewedSetLayer(i);$('#layerInfo').innerHTML='<b>'+plainLayer[i][1]+'</b>'+plainLayer[i][2]};$$('[data-layer]').forEach((b,i)=>{b.textContent=plainLayer[i][0];b.onclick=()=>setLayer(i)});setLayer(0);
const mammalLegend = document.querySelectorAll('#mammals .mammal-legend [data-mammal]');
mammalLegend.forEach(button => {
  const name = button.querySelector('.mammal-name').textContent;
  const share = button.querySelector('b').textContent;
  const mass = button.querySelector('.mammal-mass').textContent;
  button.disabled = false;
  button.addEventListener('click', () => {
    mammalLegend.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelectorAll('#mammals [data-mammal-band]').forEach(band =>
      band.classList.toggle('chosen', band.dataset.mammalBand === button.dataset.mammal));
    document.getElementById('mammalInfo').textContent = name + '：' + share + '（' + mass + '）。' + button.dataset.note;
  });
});
// One common baseline makes the ridge's total length comparable to Earth's circumference.
const ridge=$('#ridge .ridge-lines');ridge.setAttribute('viewBox','0 0 1000 200');ridge.innerHTML='<text x="0" y="25" fill="currentColor" font-size="18">海の底の山なみ　65,000 km</text><rect x="0" y="40" width="1000" height="30" fill="#0033AD"/><text x="0" y="110" fill="currentColor" font-size="18">地球を1周　40,075 km</text><rect x="0" y="125" width="616.54" height="30" fill="#819CCF"/>';ridge.setAttribute('aria-label','同じ縮尺の棒で比較。中央海嶺65000km、赤道1周40075km。約1.62周分。');
// All branches belong to one connected underground individual.
const trunk=document.createElementNS(svgNS,'path');trunk.setAttribute('d','M50 130H950');trunk.setAttribute('stroke','currentColor');trunk.setAttribute('fill','none');$('#fungusNetwork').prepend(trunk);
$('#bacteria .science-detail .note').textContent='Sender et al.（2016）のモデルによる概数。個人差や体格、年齢、測定法で変わり、すべての人で細菌が多いという意味ではありません。比は約1.3対1で、同じ桁の数。細菌の推定質量は約0.2 kgです。図は1つの印を1兆個分とし、実際の大きさは表していません。';
// Keep both equal-area energy circles fully visible on a small screen.
const quakeHandler=$('#magnitude').oninput;function fitQuake(){quakeHandler();const ratio=10**(1.5*(+$('#magnitude').value-6)),unit=Math.min(2,Math.max(.5,($('.quake-area').clientWidth-80)/(Math.sqrt(ratio)+1)));$('.quake-small').style.width=unit+'px';$('.quake-small').style.height=unit+'px';$('#quakeCircle').style.width=Math.sqrt(ratio)*unit+'px';$('#quakeCircle').style.height=Math.sqrt(ratio)*unit+'px'}$('#magnitude').oninput=fitQuake;fitQuake();window.addEventListener('resize',fitQuake);
const plateBeforeFit=updatePlate;updatePlate=function(){plateBeforeFit();const px=Math.min(1.3,Math.max(.1,($('.plate-scene').clientWidth*.3-15)/100));$('.plate-right').style.transform=`translateX(${+$('#plateSpeed').value*+$('#plateYears').value/100*px}px)`;$('.plate-scene>span').textContent='1 mを図の'+px.toFixed(2)+' pxとして、進むきょりを同じ割合で小さくしています。'};$('#plateSpeed').oninput=updatePlate;$('#plateYears').oninput=updatePlate;updatePlate();window.addEventListener('resize',updatePlate);
// Keep the previous/next navigation as plain Japanese, using the catalog's reviewed titles.
$$('.exhibit').forEach((sec,i)=>{const nav=sec.querySelector('.chapter-nav');if(!nav)return;const links=nav.querySelectorAll('a');if(i>0){const p=EARTH_CATALOG.exhibits.find(e=>e.id===chapters[i-1][0]);if(p)links[0].textContent='← '+p.title}if(i<chapters.length-1){const n=EARTH_CATALOG.exhibits.find(e=>e.id===chapters[i+1][0]);if(n)links[1].textContent=n.title+' →'}});
$('#lightning .visual-key').textContent='44この点で1秒分。点は左からふえ、次の1秒でまたはじめからです。点の場所は、雷が光った場所ではありません。';
