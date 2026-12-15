/* Earth Number, projections 139–173. The linked exhibits give the source tables.
   All angles below are in degrees. Blank guides mark values to predict. */
(() => {
  'use strict';
  const S=window.ENScenes;
  const ink='#0033ad', wash='#e9f2ff', paper='#fff', mist='#dce0e0', black='#000';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const rad=Math.PI/180;
  const pt=(x,y,r,a)=>[x+r*Math.cos(a*rad),y+r*Math.sin(a*rad)].map(v=>+v.toFixed(3));
  const tr=(x,y,art,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})">${art}</g>`;
  const dot=(x,y,r,f=ink,stroke='none',w=2,attr='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${stroke}" stroke-width="${w}" ${attr}/>`;
  const oval=(x,y,rx,ry,f=ink,stroke='none',w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box=(x,y,w,h,f=ink,stroke='none',sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const path=(d,s=ink,w=3,f='none',attr='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${attr}/>`;
  const line=(x1,y1,x2,y2,s=ink,w=3,attr='')=>path(`M${x1} ${y1}L${x2} ${y2}`,s,w,'none',attr);
  const pop='class="en-pop"', strokeIn='class="en-draw" pathLength="1"', dash='stroke-dasharray="5 8"';
  const arc=(x,y,r,a,b,s=ink,w=4,attr='')=>path(`M${pt(x,y,r,a)} A${r} ${r} 0 ${Math.abs(b-a)>180?1:0} ${b>a?1:0} ${pt(x,y,r,b)}`,s,w,'none',attr);
  const label=(x,y,txt,size=24,fill=ink)=>`<text x="${x}" y="${y}" style="text-anchor:middle;fill:${fill};font-size:${size}px;font-weight:600">${txt}</text>`;
  const ray=(x,y,x1,y1,c=ink,w=3)=>line(x,y,x1,y1,c,w)+tr(x1,y1,path('M-12 -6 L0 0 L-12 6',c,w),Math.atan2(y1-y,x1-x)/rad);
  const sun=(x,y,r)=>dot(x,y,r)+repeat(16,i=>line(...pt(x,y,r+7,i*22.5),...pt(x,y,r+15,i*22.5),ink,3));
  const spark=(x,y,r,f=ink)=>tr(x,y,path(`M0 ${-r}Q1 -1 ${r} 0Q1 1 0 ${r}Q-1 1 ${-r} 0Q-1 -1 0 ${-r}Z`,f,2,f));
  const dial=(x,y,r,h,m)=>dot(x,y,r,wash)+repeat(12,i=>line(...pt(x,y,r-12,i*30),...pt(x,y,r-5,i*30),ink,3))
    +line(x,y,...pt(x,y,r*.51,(h+m/60)*30-90),ink,8)+line(x,y,...pt(x,y,r*.8,m*6-90),ink,3)+dot(x,y,5);
  const ring=(x,y,r)=>dot(x,y,r,'none',mist,3,dash);
  const ask=(x,y)=>label(x,y+9,'？',32);
  const scene=(art,note,action)=>({art,note,action});

  // A wave train and the relative probability of Rayleigh scattering.
  S[139]=on=>{
    const wave=(y,wl,name)=>{
      const k=wl/450, f=wl===450?ink:black;
      const curve=repeat(123,i=>`${i?'L':'M'}${124+i*2} ${y+15*Math.sin(i*2*Math.PI/(24*k))}`);
      return label(68,y-6,name,24,f)+label(68,y+26,wl+' nm',20,f)+path(curve,f,3)
        +dot(396,y,10,wash,f)+ (on?line(430,y,430+50*(650/wl)**4,y,f,8,strokeIn)+label(515,y-24,wl===450?'約4.35倍':'1倍',25,f):ray(426,y,613,y,f));
    };
    return scene(wave(94,450,'青い光')+wave(220,650,'赤い光')+label(251,32,'波長の違い',21)+label(541,32,on?'散乱の起こりやすさ':'空気中での進み方',21),
      on?'青い光は赤い光の約4.35倍散らばりやすく、夕方は長い道を通った赤い光が届きます。':'空気の分子で散らばりやすいのはどちら？ 赤い光は黒い線で描いています。','散らばりやすさを比べる');
  };
  S[140]=on=>{
    const half=(x,y,r)=>dot(x,y,r,ink)+path(`M${x} ${y-r}a${r} ${r} 0 0 0 0 ${r*2}Z`,'none',0,wash);
    return scene(repeat(3,i=>ray(35,98+i*35,91,98+i*35))+label(65,61,'日光',22)+ring(251,132,96)+dot(251,132,34)
      +half(on?347:251,on?132:228,24)+label(251,289,'宇宙から',22)
      +dot(544,134,98,wash,ink,2)+(on?'':path('M544 36 A98 98 0 0 0 544 232Z',ink,2,ink))
      +label(544,286,on?'地球から　満月':'地球から　上弦の月'),
      on?'満月のときも、光が当たるのは月全体のほぼ半分。地球から見える側はほぼ100％明るくなります。':'淡い色は日光が当たる面。地球から見た半月が満月になったら？（月食を除く模式図）','満月まで進める');
  };
  S[141]=on=>{
    const sky=repeat(84,i=>{
      const x=165+4.3*i,y=84+14*Math.sin(i*.139)+7*Math.cos(i*.23),h=37+12*Math.cos(i*.082);
      return line(x,y,x,y+h,ink,2.6+Math.sin(i*.19)*.6);
    });
    return scene(line(96,40,96,260)+line(96,260,666,260)
      +[0,100,200].map(v=>line(86,260-v,665,260-v,mist,2,dash)+label(57,268-v,v,22)).join('')
      +label(58,33,'km',21)
      +repeat(3,i=>tr(167+i*93,251,path('M0 2 Q22 -5 68 -2 L84 -3 Q41 3 0 2Z',ink,2,ink)))
      +label(536,241,'巻雲　5〜13 km',21)
      +(on?sky+label(600,118,'オーロラ',23):ask(355,112)),
      on?'緑のオーロラは約100〜200 km。温帯の巻雲よりはるかに上で光ります。':'温帯の巻雲と緑のオーロラを、地上からの同じ高さの目盛りに置きます。','オーロラを重ねる');
  };
  S[142]=on=>scene([[35,'ふたご座'],[61,'ペルセウス座'],[71,'しし座']].map(([d,t],i)=>{
    const y=65+82*i,x=194+(on?d*6:0);
    return label(93,y+8,t,23)+line(194,y,636,y,mist,2,dash)
      +(on?path(`M194 ${y}L${x} ${y-5}v10Z`,'none',0,ink)+spark(x,y,17)+label(x-10,y-23,d+' km'):spark(194,y,16));
  }).join('')+label(404,284,on?'1秒後':'スタート',22),on?'同じ1秒で、しし座流星群の粒は約71 km。ふたご座流星群の約2倍です。':'流星群のかけらが地球に対して一定の速さで進むと仮定します。','1秒進める');
  S[143]=on=>{
    const r=106;
    return scene(dot(192,134,r)+label(192,141,'1,013.25 hPa',26,paper)+ring(528,134,r)
      +(on?dot(528,134,r*Math.sqrt(6.36/1013.25),ink,'none',0,pop)+label(528,190,'6.36 hPa'):ask(528,134))
      +label(192,283,'地球の標準海面気圧',22)+label(528,283,'火星の平均半径の高さ',22),
      on?'円の面積が気圧です。火星の代表値は6.36 hPa。地球の標準海面気圧の約0.63％です。':'円の面積で気圧を表すと、火星の円はどれくらい？','火星の気圧を表す');
  };
  S[144]=on=>scene([186,534].map((x,i)=>{
    const mx=x+(on?-98:98),dir=on&&i===0?1:-1;
    return ring(x,132,98)+(on?arc(x,132,98,0,-180,ink,3,strokeIn):'')+dot(x,132,33)+dot(mx,132,27,wash,ink,3)
      +tr(mx,132,path('M21 0L1 -11V11Z',ink,2,ink),dir===1?0:180)
      +label(x,284,i?'自転しないと仮定':'1周で1回転');
  }).join(''),on?'半周の間に月も半回転。約27.3日で公転と自転を1回ずつするので、同じ面が地球を向きます。':'中央の青い円は地球。月の表面の三角印が、半周した後も地球を向くのはどちら？（模式図）','月を半周させる');
  S[145]=on=>scene(repeat(3,i=>ray(37,114+36*i,136,114+36*i))+label(85,76,'太陽の光',21)
    +path('M218 100 L679 125 V175 L218 200Z','none',0,wash)+dot(218,150,50)+label(218,240,'地球')
    +label(401,159,'地球の影',22)+(on?line(218,150,576,47,ink,2,dash)+line(576,73,576,148,black,2,dash)+dot(576,150,21,'none',ink,2,dash)+dot(576,47,21,paper,ink,3)+label(447,45,'満月',22):dot(576,150,21,black)+label(576,223,'月食',22)),
    on?'月の軌道の傾きは約5.1°。満月でも地球の影から上下に約3.4万 kmずれることがあります。':'太陽と反対側に来た満月。横から見て地球の影を通ると月食です。距離と傾きは模式図です。','別の満月を横から見る');
  S[146]=on=>{
    // Great circle on a plate carrée grid; endpoints ±51° from the central meridian.
    const k=Math.tan(35*rad)/Math.cos(51*rad);
    const curve=repeat(103,i=>`${i?'L':'M'}${105+5*i} ${372-5*Math.atan(k*Math.cos((i-51)*rad))/rad}`);
    return scene(repeat(7,i=>line(105+i*85,36,105+i*85,247,mist,2))+repeat(5,i=>line(87,47+i*50,633,47+i*50,mist,2))
      +line(105,197,615,197,black,3,dash)+path(curve,ink,5,'none',strokeIn)+dot(105,197,9)+dot(615,197,9)
      +label(360,95,on?'最短　8,793 km':'北へ曲がる道')+label(360,235,on?'緯度線　9,291 km':'北緯35°を進む道')
      +label(105,282,'東経140°',20)+label(615,282,'西経118°',20),
      on?'球の上で糸を張るように進むと、北へ曲がる道が約498 km短くなります。':'太平洋を横切る二つの道。緯度・経度を等間隔に並べた地図で、どちらが近道に見える？','地球の表面で測る');
  };
  S[147]=on=>scene([188,532].map((x,i)=>{
    const h=on&&i===0?183:60;
    return box(x-90,235-h,180,h,ink)+box(x-90,175,180,60,'none',paper,3).replace('/>',' stroke-dasharray="6 6"/>')
      +label(x,216,on&&!i?'3.05倍':'1.00倍',23,paper)+label(x,282,i?'正積円筒図法':'メルカトル図法');
  }).join('')+label(360,32,on?'北緯55°へ':'赤道での面積を1とする'),
    on?'同じ面積でも、メルカトル図法では赤道の約3.05倍。正積円筒図法では変わりません。':'横幅をそろえた二つの区画。地球上での面積を変えず、北へ移動したら？','北緯55°まで動かす');
  S[148]=on=>scene(line(360,18,360,280,ink,3,dash)+dial(169,114,80,8,0)+dial(551,114,80,8,0)
    +box(291,100,138,70,paper)+ray(302,137,419,137,ink,5)+label(360,118,'東へ',21)
    +label(169,244,'6月2日（火）',27)+label(551,244,on?'6月1日（月）':'何曜日？',27)
    +label(169,281,'UTC＋12時間',20)+label(551,281,'UTC−12時間',20),
    on?'朝8時のまま、東へ越えると暦を1日戻します。西へ越えるときは1日進めます。':'日付変更線の両側で、同じ瞬間を比べる模型。時計はどちらも朝8時です。','東側の暦を見る');
  S[149]=on=>{
    const marks=repeat(on?50:1,i=>arc(518,142,101,-90+7.2*i,-86.1+7.2*i,ink,4));
    return scene(line(73,231,314,231,mist,3)+line(180,32,180,231,black,5)
      +line(180,32,205.1,231,ink,3)+line(180,231,205.1,231,ink,9)
      +label(111,143,'1 m')+label(260,95,'7.2°')+label(197,279,'影 12.6 cm',22)
      +ring(518,142,101)+marks+label(518,138,on?'800 km':'一周は？')+(on?label(518,173,'× 50',28):'')+label(518,283,'地球の断面',22),
      on?'7.2°は一周の50分の1。地球一周は800 km × 50で約4万 kmと見積もれます。':'影のない町から北へ800 km。同じ高さの棒に影ができました。太陽の光は平行とします。','7.2°ずつ一周する');
  };
  S[150]=on=>{
    const a=35;
    return scene(dot(171,150,103,wash)+line(42,150,299,150,ink,2,dash)+line(171,18,171,267)+line(171,150,...pt(171,150,103,-a))
      +dot(...pt(171,150,103,-a),8)+arc(171,150,52,-a,0,ink,4)
      +label(171,291,on?'北緯35°':'北緯何度？',23)
      +line(375,225,680,225)+line(390,225,...pt(390,225,280,-a),ink,3,dash)
      +arc(390,225,94,-a,0,ink,4)+spark(...pt(390,225,280,-a),16)
      +label(533,203,'35°')+label(529,269,'地平線',22)+label(562,43,'天の北極',22)+(on?label(273,137,'35°',21):''),
      on?'天の北極の高さが35°なら北緯35°。近くの北極星を目印に、およその緯度が分かります。':'北の地平線から星を見上げる角度を、地球上の立ち位置と比べます。','緯度を読み取る');
  };
  S[151]=on=>scene([128,360,592].map((x,i)=>{
    const t=on||i===1;
    return label(x,36,'東経'+(130+5*i)+'°',23)+(t?dial(x,150,84,i===2?11:12,[20,0,40][i]):ring(x,150,84)+ask(x,150))
      +label(x,281,t?['12時20分','12時00分','11時40分'][i]:'',25);
  }).join(''),on?'経度が東に1°進むごとに南中は4分早くなります。東経140°では11時40分。':'影が最短になるのは太陽が南中するとき。季節によるずれを省いた模型です。','各地の南中時刻を見る');
  S[152]=on=>{
    const bands=[[223,4],[207,17],[187,6],[172,13],[156,4]];
    const half=front=>bands.map(([r,w])=>path(`M${360-r} 140a${r} ${r*.5} 0 0 ${front?0:1} ${r*2} 0`,ink,w)).join('');
    const planet=dot(360,140,83,wash,ink,3)+path('M284 109 Q360 123 436 109 M284 171 Q360 184 436 171',ink,2);
    return scene(on?planet+line(135,140,585,140)+label(360,291,'真横から　0°'):half(false)+planet+half(true)+label(360,291,'斜め上から　30°'),
      on?'輪を厚みのない円とした模型。真横からは縦幅が0になって、1本の線に重なります。':'30°から見ると輪の縦幅は横幅の半分。もっと低い位置から見たら？','真横から見る');
  };
  S[153]=on=>{
    // Right illumination. The projected terminator is an ellipse with signed axis (1−2p)r.
    const phase=(x,r,p)=>dot(x,134,r,wash)+tr(x,134,path(`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${Math.abs(1-2*p)*r} ${r} 0 0 ${p>.5?1:0} 0 ${-r}Z`,'none',0,ink));
    return scene(phase(180,108/5.08,.948)+(on?phase(530,108,.083):ask(530,133))
      +label(180,285,'遠い金星　94.8%')+label(530,285,on?'近い金星　8.3%':'近い金星'),
      on?'太陽に照らされた部分を青で表示。近い金星の直径は約5.08倍でも、こちらを向くのはほとんど暗い面です。':'円軌道の模型。遠い金星と近い金星の見かけの大きさと、明るい面の割合を同じ縮尺で比べます。','近い金星を並べる');
  };
  S[154]=on=>scene([191,529].map((x,i)=>{
    const r=on?108:i?108:108/11.2, h=r*(i?.935:.9967);
    return oval(x,136,r,h,wash,ink,3)
      +(i?[-.52,-.19,.12,.48].map((k,j)=>{
        const w=Math.sqrt(1-k*k)*r-5;
        return line(x-w,136+k*h,x+w,136+k*h,ink,[4,12,8,4][j]);
      }).join('')+oval(x+26,136+h*.23,18,7):oval(x,136,r*.52,h,'none',ink,2)+line(x-r,136,x+r,136))
      +(on?dot(x,136,r,'none',black,2,dash):'')+label(x,286,(i?'木星':'地球')+(on?(i?'　93.50%':'　99.67%'):''),23);
  }).join(''),on?'点線は真円。木星の縦は横の93.50％です。つぶれ具合を表す扁平率は地球の約19倍です。':'同じ縮尺で横から見ると木星の横幅は地球の約11.2倍。横幅をそろえて形だけ比べたら？','横幅をそろえる');
  S[155]=on=>{
    const view=(x,mars)=>tr(x,27,box(-154,0,308,190,wash)
      +(mars&&!on?'':repeat(7,i=>arc(0,145,49+i*10,-160,-20,mars?ink:black,3)))
      +dot(0,145,37,paper,ink,3)+path('M-154 161l41 -9 52 14 60 -5 40 -11 41 6 74 -16V190H-154Z','none',0,ink)
      +label(0,238,mars?(on?'火星　青っぽい':'火星　？'):'地球　赤っぽい'));
    return scene(view(184,false)+view(536,true),
      on?'火星のちりは青い光を前方に強く散らすため、太陽の近くに青みが残ります。':'夕日のすぐそばを比べよう。地球の赤みは黒い弧で描いた模式図です。','火星の夕日を見る');
  };
  S[156]=on=>{
    const r=109*.350/.533;
    return scene(dot(194,131,109)+line(85,131,303,131,paper)
      +ring(526,131,109)+(on?dot(526,131,r,ink,'none',0,pop)+line(526-r,131,526+r,131,paper):ask(526,131))
      +label(194,284,'地球　0.533°')+label(526,284,on?'火星　0.350°':'火星'),
      on?'基準の距離では、火星の空に見える太陽の直径は地球から見たときの約66％です。':'同じ太陽の見かけの直径を、同じ角度の目盛りで描きます。点線は地球での大きさ。','火星の太陽と比べる');
  };
  S[157]=on=>scene([188,532].map((x,i)=>{
    const days=i?686.980:365.256, fraction=365.256/days;
    return dot(x,138,101,'none',wash,17)+repeat(12,k=>line(...pt(x,138,117,k*30),...pt(x,138,122,k*30),ink,2))
      +(on?arc(x,138,101,-90,-90+359.999*fraction,ink,16,strokeIn):dot(x,37,10))
      +label(x,147,on?(i?'53.2%':'100%'):'0%',30)+label(x,286,i?'火星の1年':'地球の1年',23);
  }).join(''),on?'火星の1年は約687地球日。地球の1年が過ぎても、火星の1年はまだ約53.2％です。':'円周はそれぞれの星の1年。時間の進み具合を一緒に見てみよう。','地球の1年を進める');
  S[158]=on=>scene(['春','夏','秋','冬'].map((t,i)=>{
    const x=111+166*i, days=[194,178,142,154][i];
    return dot(x,135,64,'none',wash,11)+arc(x,135,64,-90,-90+(on?days/200*360:90),ink,11,strokeIn)
      +label(x,144,t,28)+label(x,261,on?'約'+days+'ソル':'90°',22);
  }).join('')+label(360,32,on?'1周を200ソルとして比較':'季節を分ける角度',22),
    on?'火星の北半球の春は約194ソル、秋は約142ソル。1ソルは火星の1日です。':'北半球の四季。角度を90°ずつ均等に分けると、かかる時間も同じになる？','火星の日数で比べる');
  S[159]=on=>{
    const a=-360*7.65/30.3;
    return scene(dot(341,148,35,ink)+ring(341,148,70)+ring(341,148,128)
      +(on?arc(341,148,70,0,-359.99,ink,5,strokeIn)+arc(341,148,128,0,a,ink,5,strokeIn):'')
      +dot(411,148,10,black)+dot(...pt(341,148,128,on?a:0),8,black)
      +line(292,198,196,230,ink,2)+label(120,239,'フォボス')+line(447,76,521,46,ink,2)+label(607,55,'ダイモス')
      +label(592,220,on?'約7時間39分後':'同時に出発',21),
      on?'フォボスが約7時間39分で1周。ダイモスはその間に約4分の1周しか進みません。':'火星の北側から見た模式図。遠くの星を基準にし、二つの月が一定の速さで回るとします。','先に1周するまで進める');
  };
  S[160]=on=>{
    const y=on?253:45+21.3*8;
    return scene(path('M44 253L102 249 107 229Q193 191 237 136L296 45H321L337 53 349 45H371L397 87Q448 163 528 212L536 244L572 253Z',ink,3,wash)
      +line(38,253,664,253)+line(370,45,647,45,ink,2,dash)+line(42,y,645,y,black,2,dash)
      +line(616,45,616,y,ink,6,strokeIn)+line(603,45,629,45)+line(603,y,629,y)
      +label(525,103,on?'約26 km':'約21.3 km',25)+label(333,287,on?'周りの平地から':'火星の基準面から'),
      on?'周りの平地から測る例では約26 km。山頂は同じでも、高さの起点が変わります。':'火星の基準面から山頂まで約21.3 km。縦の目盛りは固定、地形は模式図です。','起点を平地に移す');
  };
  S[161]=on=>{
    const valley=(y,d,title)=>{
      const n=d/3870*568;
      return label(213,y-44,title,21)+line(75,y,643,y,mist,2,dash)
        +line(75,y-28,75,y+28)+((on||d===446)?tr(75,y,path(`M0 -5 L${n*.22} -12 L${n*.44} -4 L${n*.78} -19 L${n} 0 L${n*.78} 5 L${n*.53} 19 L${n*.38} 10 L${n*.11} 15Z`,'none',0,wash)
        +line(0,0,n,0,ink,5,strokeIn)+line(n,-22,n,22)):ask(347,y))
        +label(549,y-41,d===446||on?'約'+d.toLocaleString('ja-JP')+' km':'',25);
    };
    return scene(valley(84,446,'地球　グランドキャニオン')+valley(222,3870,'火星　マリネリス峡谷'),
      on?'約3,870 kmと約446 km。火星は峡谷群の全長、地球は川に沿った区間で、長さは約8.7倍です。':'グランドキャニオンの長さは約446 km。青い線の長さだけを同じ縮尺で描きます。','火星の谷を伸ばす');
  };
  S[162]=on=>{
    const cap=(x,south)=>tr(x,26,
      path('M-149 192L-138 162Q0 65 138 162L149 192Z',ink,3,wash)
      +path('M-110 144Q0 69 110 144Q0 122 -110 144Z',ink,3,paper)
      +(on&&south?path('M-110 144Q0 9 110 144Q0 69 -110 144Z',ink,3,ink):'')
      +label(0,37,on?south?'ドライアイス':'水の氷':'？',22)
      +line(0,54,0,on&&south?78:105,black,2)
      +label(0,242,south?'南極の冬':'北極の夏'));
    return scene(cap(185,false)+cap(535,true),on?'北極の夏は水の氷が見えます。同じ日、冬の南極では二酸化炭素が凍って水の氷を覆います。':'火星の北極と南極を同じ日に比べます。氷の層の厚さや幅は模式図です。','表面の氷を調べる');
  };
  S[163]=on=>{
    const jumper=(x,h)=>tr(x,234-h,dot(0,-44,8)+path('M0 -33V-16L-13 0M0 -16L13 0M-18 -42L0 -27L18 -42',ink,6));
    return scene(line(65,234,655,234)+[194,526].map((x,i)=>{
      const h=on?(i?120.6:45.8)*1.34:0;
      return jumper(x,h)+(on?line(x+38,234,x+38,234-h,ink,3,strokeIn)+line(x+28,234-h,x+48,234-h)+label(x+102,242-h/2,i?'120.6 cm':'45.8 cm',22):'')
       +label(x,279,i?'火星':'地球');
    }).join(''),on?'火星の重力は地球の約38％。同じ初速なら重心が上がる高さは地球の約2.6倍です。':'どちらも真上に秒速3 mで跳び出す模型。体の重心が上がる高さを比べます。','同時にジャンプ');
  };
  S[164]=on=>scene([0,1].map(i=>{
    const y=87+i*131,x=on?(i?630:610):130;
    return label(68,y+7,i?'低い音':'高い音')+line(130,y,630,y,mist,2)
      +path(repeat(on&&!i?241:251,k=>`${k?'L':'M'}${130+2*k} ${y+17*Math.sin(k*2*Math.PI/(i?50:25))}`),ink,2)
      +(on?line(x,y-27,x,y+27,black,4)+dot(x,y,8,black)+label(586,y-41,i?'250 ms':'240 ms',24):dot(130,y,7));
  }).join('')+label(363,286,on?'時間　0〜250 ms':'同じ場所から同時に出す',21),
    on?'火星の60 m先では、高い音が10ミリ秒先に到着する計算です。波形は模式図です。':'火星で60 m先に音が届くまで。波形は模式図です。どちらが先に届く？','到着時刻を比べる');
  S[165]=on=>{
    const mars=dot(220,154,88,wash,ink,3)+path('M160 90Q220 104 280 90M160 218Q220 205 280 218',ink,2)
      +line(96,93,140,153,ink,2,dash)+line(96,93,198,122,ink,2,dash)
      +tr(87,85,box(-17,-13,34,26)+line(-54,0,54,0)+box(24,-11,43,22,wash,ink)+box(-67,-11,43,22,wash,ink)
        +path('M-17 24Q0 -1 17 24Z',ink,2,ink)+line(0,16,0,32),-49)
      +repeat(4,i=>tr(180,129+8*i,path('M-32 7Q-9 1 7 -4T34 -7',ink,3)));
    const grid=repeat(100,i=>box(403+i%10*22,26+Math.floor(i/10)*22,19,19,on&&i<25?ink:mist));
    return scene(mars+grid+label(182,286,'2018年5月30日　発見',22)+label(513,286,on?'6月12日　約25％':'6月12日　？',22),
      on?'発見から13日後、火星全体の約4分の1を覆いました。青いマスは面積の割合です。':'砂嵐の模式図と、火星全体を100等分したマス。13日後には何マス分まで広がる？','13日進める');
  };
  S[166]=on=>{
    const moon=tr(on?362:142,120,path('M-37 -4Q-35 -27 -15 -29L8 -32Q30 -29 39 -11L45 10Q44 20 27 27L13 34Q2 37 -10 30L-28 22Q-40 8 -37 -4Z',black,2,black),-17);
    return scene(sun(363,132,96)+dot(363,132,93,wash)+moon+(on?'':ray(143,187,214,187,black))+label(360,287,on?'等速映像　32秒':'フォボスが太陽を横切る'),
      on?'2024年9月30日に火星で撮った等速映像は32秒。太陽の一部だけが隠れます。':'火星の月フォボスと太陽の模式図です。横切る様子を撮った映像は何秒？','太陽に重ねる');
  };
  S[167]=on=>{
    const fan=dot(198,136,106,wash,ink,4)+arc(198,136,92,-168,161,ink,2)
      +path('M27 84L48 102 60 94 85 127 107 130 119 140',ink,7)
      +path('M100 130L150 80Q198 131 157 184Z',ink,2,ink)
      +path('M103 130L150 102 M103 130L166 130 M103 130L151 153',paper,2);
    const cliff=box(373,64,306,155,wash,ink,3)
      +repeat(3,i=>line(373,171+i*15,679,171+i*15,ink,3))
      +repeat(4,i=>line(373,74+i*7,679,74+i*7,ink,2))
      +repeat(6,i=>tr(381+i*41,95,path('M0 0C19 0 54 76 86 76',ink,4,'none',strokeIn)));
    return scene(fan+(on?cliff:box(373,64,306,155,wash)+ask(526,141))
      +label(198,284,'上空から　扇形')+label(526,284,on?'横から　傾いた地層':'横から見たら？'),
      on?'水平な層の上に、傾いた層。川が運んだ土砂で三角州が湖に張り出していった跡と考えられます。':'直径約45 kmのジェゼロ・クレーター。西側に見つかった扇形の地形を横から見る模式図です。','崖を横から見る');
  };
  S[168]=on=>{
    const heli=tr(290,on?91:209,
      path('M-39 -49L-28 -58H34L44 -49Z',ink,2,ink)+line(0,-49,0,-6,ink,5)
      +path('M-113 -39L-20 -38L0 -34L-91 -32Z M0 -34L89 -39L112 -33L21 -32Z M-100 -17L-83 -23L0 -20L-19 -15Z M0 -20L76 -23L102 -16L82 -15Z',ink,2,ink)
      +path('M-38 -8H36L24 25H-25Z',ink,3,wash)+box(-19,-4,38,25)
      +path('M-32 -3L-62 42H-69M32 -3L62 42H69 M-16 22L-35 42M16 22L35 42',ink,4)
      +(on?oval(0,-35,117,8,'none',ink,2)+oval(0,-20,105,7,'none',ink,2):''));
    return scene(oval(290,251,on?48:80,7,mist)+line(55,251,664,251)+heli
      +(on?line(462,91,462,251,ink,3,strokeIn)+line(451,91,473,91)+line(451,251,473,251)
        +label(535,179,'約3 m')+label(584,54,'39.1秒',32):label(533,116,'飛行時間は？')),
      on?'離陸から着地まで39.1秒。そのうち約30秒間、高さ約3 mで静止しました。':'2021年4月19日、火星での初飛行。機体は大きく描いています。','ヘリを飛ばす');
  };
  S[169]=on=>{
    // The visible base and the inferred part share one vertical scale.
    const h=240*118/2000, y=266-h;
    const vortex=repeat(15,i=>tr(352+Math.sin(i*.54)*13,28+i*15,
      oval(0,0,56-1.95*i,8,'none',ink,3),-7));
    return scene(line(45,266,675,266)+line(130,y,489,y,ink,2,dash)
      +box(333,y,38,h)+label(571,248,'約118 m',22)
      +(on?vortex+line(217,26,217,266,ink,4,strokeIn)+line(207,26,227,26)+line(207,266,227,266)
        +label(110,153,'約2,000 m')+label(547,104,'影から推定',23):ask(352,110)+label(358,212,'カメラに写った上端',22)),
      on?'写ったのは下の約118 m。影から推定した全高は約2 kmで、写った高さの約17倍です。':'点線の下だけが写りました。高さの比をそろえ、渦の幅は広げて描きます。','影から高さを推定する');
  };
  S[170]=on=>{
    const hill=path('M30 199L108 190L216 221L365 201L448 187L513 194L634 169L690 163V274H30Z','none',0,black);
    return scene(box(30,24,660,250,ink)+(on?'':hill)
      +(on?dot(329,91,9,paper)+dot(335,150,5,paper)+label(239,99,'地球',22,paper)+line(275,91,308,91,paper,2)
          +label(409,158,'月',22,paper)+line(355,150,384,150,paper,2)
        :dot(330,105,4,paper)+dot(330,105,29,'none',paper,2,dash))
      +label(360,259,on?'望遠で見た二つの光':'夕空に小さな光',22,paper),
      on?'上が地球、下が月。当時、地球までは約1億6,000万 km。点の大きさと間隔は模式図です。':'2014年1月31日、火星から見た夕空の模式図です。小さな光を望遠でとらえると？','望遠で見る');
  };
  S[171]=on=>scene(repeat(5,i=>tr(26+135*i,31,
    box(0,0,127,190,ink)+((i===0||on)?path('M16 86Q50 143 110 95Q61 163 16 86Z',paper,2,paper)
      +(i===2?'':dot(64,[34,57,0,146,171][i],5,paper)):label(64,106,'？',27,paper))
      +label(64,229,[0,12,20,29,40][i]+'秒',22))),
    on?'3コマ目で地球が火星の月フォボスの後ろに隠れます。40秒は最初と最後の撮影時刻の差です。':'火星から見た地球が小さな白い点です。2026年7月2日の5コマを模式図でたどります。','40秒間の5コマを見る');
  S[172]=on=>scene(repeat(3,i=>{
    const x=122+238*i, shown=on||!i;
    return label(x,37,['出発','1年後','2年後'][i],24)
      +repeat(3,j=>ray(x-102,120+28*j,x-71,120+28*j,ink,2))
      +dot(x+12,148,68,ink)+tr(x+12,148,path('M0 -68A68 68 0 0 0 0 68Z',ink,3,wash))
      +(shown?dot(x+12+(i===1?56:-56),148,10,black,paper,2):'')
      +label(x,273,shown?['正午','真夜中','正午'][i]:'？',23);
  }),on?'水星の1年は地球の約88日。正午から次の正午までは、その2倍の約176日かかります。':'太陽の光は左から。水星が1周して戻ったとき、表面の黒い点は太陽を向いている？','水星を2周させる');
  S[173]=on=>{
    const land=path('M37 165L119 164L187 138L235 147L270 119Q316 234 392 235Q501 241 545 119L572 152L680 172V272H37Z',ink,3,wash);
    const shade=path('M270 119L533 147Q489 241 392 235Q316 234 270 119Z',ink,2,ink)
      +path('M327 206Q399 265 489 204Q403 227 327 206Z',paper,2,paper);
    return scene(land+(on?shade+sun(74,67,29)+repeat(3,i=>ray(131,72+13*i,253,94+13*i,ink,3))
        +line(270,119,653,160,ink,2,dash)+label(404,186,'永久影',24,paper)+label(445,68,'極の低い太陽',24)
      :sun(393,49,29)+repeat(3,i=>ray(359+34*i,104,359+34*i,213))+label(179,81,'高い太陽の例',22)),
      on?'水星の自転軸の傾きは約0.034°。極では太陽が低く、年中光の当たらないくぼみに氷が残れます。':'クレーターの断面の模式図。太陽が地平線すれすれにあると、底まで光は届く？','極の太陽の高さに変える');
  };
})();
