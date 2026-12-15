/* Drawings for the classroom view and the eight individual reading pages. */
(() => {
  'use strict';
  const S = window.ENScenes;

  S[209] = on => {
      const label = (x,y,s,size=24) => '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="#0033ad">'+s+'</text>';
      const y = on ? 142 : 232;
      const ticks = Array.from({length:31},(_,i)=>'M455 '+(232-i*3)+'h'+(i%10===0?27:i%5===0?18:10)).join(' ');
      const windows = Array.from({length:12},(_,i)=>'<rect x="'+(178+i%3*15)+'" y="'+(-70+Math.floor(i/3)*16)+'" width="8" height="9" fill="#fff"/>').join('');
      const art = '<circle cx="58" cy="41" r="31" fill="#e9f2ff" stroke="#0033ad" stroke-width="2"/><path d="M58 10a31 31 0 0 1 0 62a15.5 31 0 0 0 0-62" fill="#0033ad"/>'+
        '<rect x="20" y="'+y+'" width="405" height="'+(280-y)+'" fill="#e9f2ff"/>'+
        '<g transform="translate(0 '+y+')" fill="#0033ad">'+
        '<path d="M20 0H425" stroke="#0033ad" stroke-width="5"/>'+
        '<path d="M81 0v-37h-9l40-34 40 34h-9V0Z M166 0v-83h62V0Z M237 0v-120h43V0Z M288 0v-41h30V0Z"/>'+
        '<path d="M106 0v-24h13V0M247-106h4v89h-4ZM259-106h4v89h-4Z" fill="#fff"/>'+windows+
        '<path d="M47 0v-36M350 0v-55M389 0v-32" stroke="#0033ad" stroke-width="5"/>'+
        '<circle cx="47" cy="-38" r="18"/><circle cx="350" cy="-48" r="25"/><circle cx="389" cy="-35" r="15"/></g>'+
        (on?'<path d="M20 232H450" stroke="#0033ad" stroke-width="2.5" stroke-dasharray="8 6"/><path d="M420 223V153m-10 10 10-10 10 10" fill="none" stroke="#0033ad" stroke-width="4"/>':'')+
        '<g fill="none" stroke="#0033ad" stroke-width="2"><rect x="454" y="132" width="44" height="110"/><path d="'+ticks+'"/></g>'+
        label(572,71,'地面の動き',25)+label(602,197,on?'約30 cm':'？',on?40:52)+
        label(222,269,on?'破線は元の高さ':'元の高さ',22);
      return {art, note:on?'定規ほぼ1本分。月と太陽の引力で、地面が街ごとゆっくり上下します。約30 cmは目安です。':'陸にも満ち引きがあるとしたら、どれくらい？　右の定規は30 cmです。', action:'地面の動きを見る'};
    };

  S[210] = on => {
      const label = (x,y,s,size=23) => '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="#0033ad">'+s+'</text>';
      const forest = [40,80,127,168,201].map((x,i)=>{
        const h=[27,38,43,33,20][i];
        return '<path d="M'+x+' 171v-'+h+'" stroke="#0033ad" stroke-width="6"/><circle cx="'+x+'" cy="'+(166-h)+'" r="'+(h*.73)+'" fill="#0033ad"/>';
      }).join('');
      const dots = Array.from({length:88},(_,i)=>{
        const t = (i*.61803399)%1 * (on?1:.24);
        const x = 623-472*t, y=107-69*4*t*(1-t)+13*Math.sin(78*i);
        return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(1.6+i%3*.7)+'" fill="#0033ad"/>';
      }).join('');
      const mass = Array.from({length:22},(_,i)=>'<rect x="'+(40+16*i)+'" y="242" width="12" height="37" fill="#0033ad"/>').join('');
      const art = '<path d="M18 169H230Q255 169 285 181H455Q491 156 520 146Q561 103 602 129L634 119Q669 138 701 142V187H18Z" fill="#e9f2ff"/>'+
        '<path d="M18 169H220Q255 169 285 181M455 181Q491 156 520 146Q561 103 602 129L634 119Q669 138 701 142M490 165Q590 115 670 167" fill="none" stroke="#0033ad" stroke-width="3"/>'+
        '<path d="M257 164q13-10 26 0t26 0 26 0 26 0 26 0 26 0 26 0 26 0" fill="none" stroke="#0033ad" stroke-width="3"/>'+
        forest+dots+
        (on?'<path d="M535 100Q360 17 206 106" pathLength="1" class="en-draw" stroke="#0033ad" stroke-width="3" fill="none"/><path d="m213 91-12 18 23-1Z" fill="#0033ad"/>':'')+
        label(112,218,'アマゾン')+label(360,218,'大西洋')+label(602,218,'サハラ砂漠')+
        (on?'<g class="en-rise">'+mass+'</g>'+label(541,272,'リン 約2.2万 t / 年',29):label(360,271,'風に乗った砂ぼこりの行き先は？',27));
      return {art, note:on?'青い棒1本でリン1,000トン。年平均で約22本分がアマゾン流域に届くと推定されました。':'右のサハラから砂ぼこりが舞い上がります。海の向こうの森まで届くでしょうか。点は風に乗る粒の模式図です。',action:'砂ぼこりの行方を追う'};
    };

  S[211] = on => {
      const label = (x,y,s,size=24) => '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="#0033ad">'+s+'</text>';
      const depth=12.262/12742*1000;
      const art = '<g stroke="#0033ad" stroke-width="2" fill="none"><circle cx="153" cy="134" r="110" fill="#e9f2ff"/><ellipse cx="153" cy="134" rx="54" ry="110"/><path d="M43 134H263M153 24V244M59 79Q153 101 247 79M59 189Q153 167 247 189"/>'+
        '<path d="M43 255v13m0-6.5H263m0-6.5v13"/></g>'+label(153,293,'直径 1 m',23)+
        '<path d="M263 134h-'+(depth*.22)+'" stroke="#0a1f5c" stroke-width="7"/><circle cx="263" cy="134" r="11" stroke="#0033ad" stroke-width="3" fill="none"/>'+
        (on?'<path d="M263 123 376 77M263 145 376 191" stroke="#0033ad" stroke-width="2" stroke-dasharray="5 6"/>'+
        '<rect x="376" y="77" width="268" height="114" fill="#e9f2ff"/><path d="M644 62V198" stroke="#0033ad" stroke-width="3"/>'+
        '<path d="M644 134h-'+(depth*220)+'" class="en-draw" pathLength="1" stroke="#0033ad" stroke-width="12"/>'+
        Array.from({length:11},(_,i)=>'<path d="M'+(644-i*22)+' 191v-'+(i%5===0?24:11)+'" stroke="#0033ad" stroke-width="2"/>').join('')+
        label(644,47,'地表')+label(451,47,'1,000倍に拡大',21)+label(424,226,'1 mm',22)+label(644,226,'0',22)+label(534,279,'約0.96 mm',39):
        label(499,87,'コラ半島の掘削孔')+label(499,150,'12,262 m',48)+label(499,219,'この地球儀では？',27));
      return {art,note:on?'左の地球儀の表面を1,000倍に拡大。地表から左へ伸びる青い線が穴の深さです。1 mmに少し足りません。':'地球の直径は約12,742 km。人が掘った穴を同じ割合で縮めて、地球儀の右端から中心へ掘ってみます。',action:'地表を1,000倍に拡大する'};
    };

  S[212] = on => {
      const label = (x,y,s,size=24) => '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'" fill="#0033ad">'+s+'</text>';
      const flow = Array.from({length:on?15:1},(_,i)=>{
        const y=on?i*6:42;
        return '<path class="en-draw" pathLength="1" d="M26 '+(92+y)+'c121-43 234 38 370-13s181-64 259-58" stroke="#0033ad" fill="none" stroke-width="3.6"/>';
      }).join('');
      const art = '<path fill="#e9f2ff" d="M15 237 273 237 399 201 449 213 558 127 612 180 659 150 705 194V248H15Z"/>'+
        '<path d="M273 237 399 201 449 213 558 127 612 180 659 150 705 194" stroke="#0033ad" fill="none" stroke-width="2.5"/>'+
        '<path d="M17 220q15-9 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0" fill="none" stroke="#0033ad" stroke-width="2.5"/>'+
        flow+'<path d="M660 52l26 12-26 11Z" fill="#0033ad"/>'+
        label(152,41,on?'特に強い大気の川':'平均的な大気の川',26)+
        label(360,43,on?'約15倍':'約1倍',38)+
        '<path d="M36 278h128" fill="none" stroke="#0033ad" stroke-width="3.6"/>'+
        label(420,286,'1本 ＝ ミシシッピ川の平均流量',25);
      return {art,note:on?'空の青い線は15本。非常に強いときには、同じ時間にミシシッピ川の約15倍もの水を運びます。':'平均的な大気の川。空を通る水蒸気を水に戻すと、ミシシッピ川の河口の平均流量にほぼ並びます。',action:'特に強い大気の川にする'};
    };

  S[213] = on => {
      const blue = '#0033ad', ink = '#0a1f5c';
      const text = (x,y,t,size) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="600" fill="${blue}">${t}</text>`;
      const ship = (x,d) => `<g transform="translate(${x} 60) scale(${d} 1)" fill="${blue}">
        <path d="M-45 -12H49L33 0H-35ZM-27 -16V-34H9V-16Z"/>
        <path d="M-10 -34V-49H7" stroke="${blue}" stroke-width="4" fill="none"/>
        <path d="M-21 -25H-12M-6 -25H3" stroke="white" stroke-width="5"/>
        <path d="M0 0V90" stroke="${ink}" stroke-width="2"/>
        <circle cy="90" r="10" fill="${ink}" stroke="white" stroke-width="3"/></g>`;
      const ray = (a,weight,color) => `<path class="en-draw" pathLength="1" d="M70 150q72.5 ${-2*a} 145 0 t145 0t145 0t145 0" stroke="${color}" stroke-width="${weight}" fill="none"/>`;
      const art = `<path d="M10 60H710V239H10Z" fill="#e9f2ff"/>
        <path d="M10 60H710" stroke="${blue}" stroke-width="3"/>
        <path d="M10 99H710V201H10Z" fill="#cfdefc"/>
        <path d="M10 150H710" stroke="${blue}" stroke-dasharray="4 7" stroke-width="2" opacity=".55"/>
        <path d="M10 215L63 226L103 222L158 230L274 223L354 231L437 218L517 226L568 215L600 221L657 206L710 218V239H10Z" fill="${ink}"/>
        ${on ? ray(-40,2,blue)+ray(19,2,blue)+ray(40,5,blue) : '<path d="M88 134Q103 150 88 166M101 122Q128 150 101 178M114 110Q153 150 114 190" stroke="#0033ad" stroke-width="4" fill="none"/>' + text(380,138,'音が遅くなる層',26)}
        ${ship(70,1)}${ship(650,-1)}
        ${text(360,41,on ? '約16分' : '音速　約1,500 m/秒',on ? 40 : 29)}
        <path d="M70 251V269M70 260H650M650 251V269" fill="none" stroke="${blue}" stroke-width="2"/>
        ${text(360,293,'約1,450 km',28)}`;
      return {art, note: on ? '音速が小さいほうへ進路が曲がり、音が層の中を遠くまで進みます。距離と音速から見積もると約16分です。' : '左の船から出した低い音を、右の船の水中マイクが捉えました。海を横から見た模式図です。', action: '音の通り道をたどる'};
    };

  S[214] = on => {
      const blue = '#0033ad', ice = '#e9f2ff', ink = '#0a1f5c';
      const text = (x,y,t,size=25) => `<text x="${x}" y="${y}" text-anchor="middle" font-weight="600" font-size="${size}" fill="${blue}">${t}</text>`;
      const tail = t => `<path class="en-draw" pathLength="1" d="M${t} 62C322 61 75 55 75 128S322 195 ${t} 194" fill="${ice}" stroke="${blue}" stroke-width="3"/>`;
      const wind = Array.from({length:5},(_,i)=>`<path d="M9 ${77+i*25}h47l-9 -7m9 7l-9 7" fill="none" stroke="${blue}" stroke-width="2.5"/>`).join('');
      const wake = [-1,1].map(sign=>[1,2,3].map(i=>`<path class="en-draw" pathLength="1" d="M96 ${128+sign*12} Q105 ${128+sign*(20+12*i)} 248 ${128+sign*15*i} T705 ${128+sign*15*i}" fill="none" stroke="${blue}" stroke-width="2" opacity=".7"/>`).join('')).join('');
      const art = `${wind}
        ${on ? tail(705)+wake : '<path d="M75 128C75 95 126 76 173 76L173 180C126 180 75 161 75 128" fill="#e9f2ff"/>'}
        <path d="M223 42Q277 128 223 214" stroke="${ink}" stroke-width="2" fill="none" stroke-dasharray="6 7"/>
        <circle cx="100" cy="128" r="17" fill="${blue}"/>
        <ellipse cx="100" cy="128" rx="8" ry="16" fill="none" stroke="white" stroke-width="1.7"/>
        <path d="M84 128H116" stroke="white" stroke-width="2"/>
        <circle cx="250" cy="128" r="9" fill="white" stroke="${ink}" stroke-width="3"/>
        ${text(100,32,'地球')}${text(250,32,'月')}
        ${on ? `<g transform="translate(650 128) rotate(-18)" fill="${ink}"><path d="M-34 -9H34V9H-34ZM-4 -29H4V29H-4Z"/><rect x="-12" y="-13" width="24" height="26" fill="white" stroke="${ink}" stroke-width="4"/></g>
        ${text(584,32,'探査機ジオテイル',23)}` : text(502,140,'磁気圏はどこまで？',29)}
        <path d="M100 210V226M100 218H250M250 210V226" fill="none" stroke="${blue}" stroke-width="2"/>
        ${text(451,228,'月まで　地球半径の約60倍',24)}
        ${on ? `<path d="M100 244V260M100 252H650M650 244V260" fill="none" stroke="${blue}" stroke-width="2"/>${text(375,290,'探査した距離　地球半径の約220倍',24)}` : ''}`;
      return {art, note: on ? '磁気圏の尾は月の軌道を越えます。探査機は月までの約3.7倍の距離まで調べました。尾はさらに伸びることがあります。' : '左から太陽風が吹いています。地球の夜側にできる磁気圏の尾を、月までの距離と比べます。天体は拡大しています。', action: '磁気圏の尾を重ねる'};
    };

  S[215] = on => {
      const blue = '#0033ad', ink = '#0a1f5c';
      const text = (x,y,t,size=26,color=blue) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="600" fill="${color}">${t}</text>`;
      const dial = (x,n,label,color) => {
        const point = (v,r) => [x + r*Math.sin(v*Math.PI/30), 126 - r*Math.cos(v*Math.PI/30)].map(p=>p.toFixed(2)).join(' ');
        const ticks = Array.from({length:60},(_,i)=>`M${point(i,88)}L${point(i,i%5?83:77)}`).join('');
        return text(x,27,label,25,color)+
          `<circle cx="${x}" cy="126" r="66" fill="#e9f2ff"/>
          <path d="${ticks}" stroke="${color}" stroke-width="2"/>
          ${n ? `<path class="en-draw" pathLength="1" d="M${point(0,66)}A66 66 0 ${Math.abs(n)>30?1:0} ${n>0?1:0} ${point(n,66)}" stroke="${color}" stroke-width="10" fill="none"/>
          <path d="M${point(n,56)}L${point(n,74)}" stroke="${color}" stroke-width="4"/>` : ''}
          ${text(x,139,n ? (n>0?'＋':'−')+Math.abs(n) : '？',37,color)}`;
      };
      const art = dial(114,45,'重力の違い',blue)+dial(360,-7,'移動の速さ',ink)+dial(606,on ? 38 : 0,'衛星の時計',blue)+
        text(237,138,'＋',31)+text(483,138,'＝',31)+
        text(360,266,on?'1日で約0.000038秒 進む':'1目盛りは100万分の1秒',30);
      return {art, note: on ? '進む分が遅れる分を上回り、1日で約38マイクロ秒先へ。実際のGPSはこの差を補正しています。' : '地上の時計との差を拡大しました。1日で重力の違いによって約45目盛り進み、移動の速さによって約7目盛り遅れます。', action: '二つのずれを合わせる'};
    };

  S[216] = on => {
      const blue = '#0033ad', ice = '#e9f2ff';
      const text = (x,y,t,size=26) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="600" fill="${blue}">${t}</text>`;
      const cells = Array.from({length:100},(_,i)=>{
        const x = 21 + Math.floor(i/5)*34, y = 60 + (i%5)*34, field = i<34;
        return `<g transform="translate(${x} ${y})">
          <rect width="31" height="31" fill="${on && !field ? blue : ice}"/>
          ${!on ? '' : field ? '<path d="M4 14L14 4M4 25L25 4M15 25L25 15" fill="none" stroke="#0033ad" stroke-width="3"/>' :
          '<path d="M15.5 25Q15.5 15 5 12M15.5 25V6M15.5 25Q15.5 15 26 12" fill="none" stroke="white" stroke-width="3"/>'}</g>`;
      }).join('');
      const art = cells + (on ? text(134,38,'田畑など　34',27)+text(481,38,'永年採草地・放牧地　66',27)+text(360,281,'およそ 1 対 2',34) : text(360,38,'世界の農地　100マス',29)+text(360,279,'田畑や果樹園は半分以上？',28));
      return {art, note: on ? '耕作地は約34％。長く草刈りや放牧に使う土地が約66％を占めます。2024年の世界全体の面積比です。' : '2024年の世界の農地を、同じ広さの100マスに並べました。1列は5マスです。', action: '土地の使い方で分ける'};
    };
})();
