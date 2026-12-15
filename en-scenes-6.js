(() => {

  'use strict';
  // Earth Number 174–208. Length, angle or area carries the comparison.
  const S = window.ENScenes, blue = '#0033ad', ice = '#e9f2ff', white = '#fff', ink = '#000', grey = '#dce0e0';
  const repeat = (n,fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
  const rad = Math.PI / 180;
  const pt = (x,y,r,a) => [x+Math.cos(a*rad)*r, y+Math.sin(a*rad)*r].map(v=>+v.toFixed(2));
  const group = (s,t='',cls='')=>`<g transform="${t}" class="${cls}">${s}</g>`;
  const disc = (x,y,r,f=blue,s='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const oval = (x,y,rx,ry,f=blue,s='none',w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const rect = (x,y,w,h,f=blue)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
  const path = (d,s=blue,w=3,f='none',dash='')=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"`:''}/>`;
  const line = (x,y,u,v,s=blue,w=3,dash='')=>path(`M${x} ${y}L${u} ${v}`,s,w,'none',dash);
  const draw = (d,s=blue,w=4)=>`<path pathLength="1" class="en-draw" d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
  const txt = (x,y,t,size=24,col=blue)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;fill:${col};font-weight:600">${t}</text>`;
  const arrow = (x,y,u,v,s=blue,w=3)=>line(x,y,u,v,s,w)+group(path('M-12 -6L0 0L-12 6',s,w),`translate(${u} ${v}) rotate(${Math.atan2(v-y,u-x)/rad})`);
  const bracket = (x,y,width,col=blue)=>path(`M${x} ${y-7}v14m0 -7h${width}m0 -7v14`,col,2);
  const rays = (x,y,r,n=24)=>repeat(n,i=>line(...pt(x,y,r+6,i*360/n),...pt(x,y,r+(i%2?11:17),i*360/n),blue,2))+disc(x,y,r,ice,blue);
  const earth = (x,y,r)=>disc(x,y,r,ice,blue)+oval(x,y,r*.48,r,'none',blue)+line(x-r,y,x+r,y,blue,2)+line(x,y-r,x,y+r,blue,2);
  const moon = (x,y,r)=>group(disc(0,0,100,ice,blue,2)+path('M-76 -22Q-66 -65 -41 -50T-8 -49Q12 -51 23 -24T2 -4Q-14 0 -23 27T-57 9Z','none',0,grey)+disc(32,-32,15,grey)+disc(60,3,11,grey)+disc(4,68,10,grey)+disc(4,68,4,white),`translate(${x} ${y}) scale(${r/100})`);
  const star = (x,y,r,f=white)=>group(path('M0 -10Q1 -1 10 0Q1 1 0 10Q-1 1 -10 0Q-1 -1 0 -10Z','none',0,f),`translate(${x} ${y}) scale(${r/10})`);
  const pop = s=>group(s,'','en-pop');
  const section = (art,note,action)=>({art,note,action});
  const random = i=>{const t=Math.sin(38.235*i+31.57)*4193.73;return t-Math.floor(t);};

  S[174] = on => {
    // Same collector area. Relative irradiance is inversely proportional to r².
    const x=on?90+540*46/69.818:630;
    return section(
      rays(90,126,46)+repeat(7,i=>line(154,66+20*i,x-13,66+20*i,grey,2))+
      (on?repeat(16,i=>line(156,66+i*8,x-13,66+i*8,blue,2)):repeat(7,i=>line(156,66+20*i,x-13,66+20*i,blue,2)))+
      line(x,56,x,196,ink,8)+disc(x+30,126,19,blue)+bracket(90,222,x-90)+
      txt((90+x)/2,264,on?'約4,600万 km':'約6,982万 km')+
      (on?pop(txt(589,132,'約2.30倍',34)+txt(589,168,'同じ面積の板',20)):''),
      on?'太陽に向けた板に届く光は、距離の比を2乗した約2.30倍。線は模式図です。':'太陽からいちばん遠いとき。黒い板を同じ向きのまま近づけます。',
      '水星を太陽に近づける');
  };

  S[175] = on => {
    const y=on?161:67;
    return section(earth(608,150,37)+
      path('M107 80L608 150L107 220','none',0,ice)+rays(107,150,70)+
      line(107,150,565,150,blue,2,'6 8')+line(225,y+16,472,y-16,blue,2)+
      disc(349,y,10,ink)+txt(349,y-33,'水星')+txt(107,276,'太陽')+txt(608,276,'地球')+
      (on?txt(352,276,'太陽面通過',27):''),
      on?'水星の軌道面は地球の軌道面から約7°傾いています。両面の交線近くで重なると通過が見えます。':'横からの模式図。水星が地球と太陽の間に来ても、地球から見ると上に外れています。',
      '重なるときを見る');
  };

  S[176] = on => {
    const eclipse=(x,f,label)=>disc(x,137,107,white)+disc(x,137,107*f,ink)+txt(x,280,label,23,white);
    return section(rect(14,6,692,288,blue)+eclipse(192,.952,'2023年　金環')+
      (on?pop(eclipse(528,1.0566,'2024年　皆既')):disc(528,137,107,white)+txt(528,280,'太陽',23,white)),
      on?'太陽の見かけの直径を100とした模型。月は左が95.20、右が105.66。右では輪まで隠れます。':'左は金環日食の模型です。右の太陽にも、別の日の月を重ねます。',
      '2024年4月の月を重ねる');
  };

  S[177] = on => {
    const skyline=repeat(17,i=>{
      const x=23+i*39,h=Math.round(18+random(i)*46);
      return rect(x,254-h,34,h,blue)+repeat(2,j=>rect(x+7+j*14,264-h,6,6,white))+
        (i%3===1?path(`M${x} ${254-h}l17 -14l17 14Z`,'none',0,blue):'');
    });
    return section(skyline+line(23,255,683,255)+moon(184,132,48)+moon(534,71,48)+
      (on?repeat(2,i=>{
        const x=i?534:184,y=i?71:132;
        return group(line(x-48,y,x+48,y,ink,3)+repeat(9,j=>line(x-48+j*12,y-5,x-48+j*12,y+5,ink,2)),'','en-pop');
      })+txt(375,139,'1 対 1',30):''),
      on?'二つの円の横幅は同じです。同じ晩に同じズームで撮った写真でも、横幅はほぼ同じです。':'街の屋根に近い月と、空高い月。測る前に、どちらが大きく感じるか比べよう。模式図です。',
      '月に物差しを当てる');
  };

  S[178] = on => {
    const center=[155,149];
    const tracks=[51,86,127];
    const labels=['イオ','エウロパ','ガニメデ'];
    return section(disc(...center,28,blue)+line(29,149,282,149,grey,2,'4 6')+
      repeat(3,i=>disc(...center,tracks[i],'none',blue,2)+disc(155+(i?1:-1)*tracks[i],149,8,ink))+
      repeat(3,i=>{
        const y=70+81*i,n=[4,2,1][i];
        return txt(380,y+6,labels[i],23)+
          (on?repeat(n,j=>pop(disc(480+j*42,y,14,'none',blue,5)))+txt(668,y+8,n+'周'):line(462,y,676,y,grey,2));
      }),on?'外のガニメデが1周すると、内側から4周、2周、1周。三つの月は出発の位置に戻ります。':'円軌道に単純化した模型。ガニメデとエウロパが右に並ぶとき、イオは左にいます。',
      'ガニメデが1周するまで進める');
  };

  S[179] = on => {
    const r=96*1.83;
    const vortex=repeat(14,i=>oval(248+Math.sin(i*.65)*7,142, r*(1-i/15),88*(1-i/15),i?'none':ice,blue,i%5?2:5));
    return section(vortex+disc(248,142,9)+bracket(248-r,35,r*2)+txt(248,277,'1979年の大赤斑')+
      (on?pop(earth(561,142,96))+txt(561,277,'地球の直径')+bracket(465,35,192):''),
      on?'1979年の渦の幅は約23,300 km。地球の直径12,742 kmの約1.83倍です。横幅は同じ縮尺。':'木星の雲の中にある巨大な渦。地球の直径を真横に並べると、どちらが長いでしょう。',
      '地球を並べる');
  };

  S[180] = on => {
    const h=on?204*3.776/300:204*3.776/4;
    const mountain=path(`M411 236Q476 ${236-h*.12} 520 ${236-h}H546Q590 ${236-h*.12} 655 236Z`,'none',0,blue);
    const plume=repeat(19,i=>{
      const side=(i-9)/9;
      return path(`M181 236Q${181+side*32} ${28+side*side*30} ${181+side*122} ${32+side*side*67}`,blue,2);
    });
    return section(line(32,236,680,236,ink,2)+mountain+
      (on?group(plume,'','en-rise')+txt(355,55,'300 km'):txt(190,138,'足元を拡大'))+
      txt(181,280,'イオの噴煙')+txt(532,280,'富士山 3,776 m'),
      on?'同じ縦縮尺で、イオの地表から約300 kmの噴煙は富士山の標高の約80倍。形は模式図です。':'海面から4 kmまでの目盛りで富士山を見ています。高さ300 kmまで引いてみます。',
      '縦の縮尺を75分の1にする');
  };

  S[181] = on => {
    const water=(x,r)=>disc(x,132,r,ice,blue)+oval(x,132,r,r*.25,'none',blue)+oval(x,132,r*.25,r,'none',blue);
    return section(water(190,76)+txt(190,276,'地球の海')+
      (on?pop(water(521,76*Math.cbrt(2.09))):txt(521,143,'？',39))+
      txt(521,276,'エウロパの海'),
      on?'海水を球にした模型。海の深さを100 kmと仮定すると、地球の海の体積の約2.09倍です。':'地球の海水を一つの球に。エウロパの氷の下を海がぐるりと囲むとしたら？',
      '深さ100 kmの海を作る');
  };


  S[182] = on => {
    const stripes=repeat(10,i=>{
      const x=60+i*62;
      return path(`M${x} 42L${x-41} 211`,white,6)+line(x+5,42,x-36,211,grey,2);
    });
    return section(rect(16,30,688,190,ice)+stripes+
      (on?group(path('M45 172L142 140L320 131L549 81L675 72',white,77)+
          path('M45 172L142 140L320 131L549 81L675 72',blue,75)+
          path('M45 172L142 140L320 131L549 81L675 72',white,8),'','en-pop'):
        line(25,185,692,64,blue,8)+line(140,40,480,214,blue,3))+
      bracket(20,246,on?340:340*20/285)+txt(532,266,'横幅 約'+(on?20:285)+' km'),
      on?'別の場所の接写をもとにした模式図。筋が二本の尾根に分かれ、それぞれの幅は約1 kmです。':'エウロパの広い帯と細い筋。左下の物差しは10 km。別の場所を近くで見てみよう。',
      '細い筋を近くで見る');
  };

  S[183] = on => {
    const pair=(x,y,r,c)=>disc(x-r*.94,y,r,c,blue,3)+disc(x+r*.94,y,r,c,blue,3);
    return section(pair(144,82,28,ice)+pair(144,199,28,ice)+txt(144,274,'水素分子 2個')+
      line(357,31,357,235,grey,2)+
      (on?pop(pair(530,136,54,blue))+txt(530,274,'酸素分子 1個'):txt(530,147,'酸素分子は何個？')),
      on?'水素2分子につき酸素1分子が生じると仮定。表面全体で酸素の生成は毎秒12 ± 6 kgと推定されました。':'探査機が観測した水素イオンから、水素の量を見積もり、酸素との個数の比を考えます。模式図です。',
      '分子の数を比べる');
  };

  S[184] = on => {
    const h=on?112:56;
    const signal=delay=>path(`M384 154H411L422 79L433 154H${411+delay}L${422+delay} 111L${433+delay} 154H697`,blue,4);
    return section(rect(36,119,260,h,ice)+line(36,119,296,119)+line(36,119+h,296,119+h,ink,4)+
      rect(138,37,55,20,blue)+oval(165,47,10,25,ice,blue)+
      arrow(156,63,112,115)+arrow(112,115,144,63)+arrow(182,63,227,115+h,ink)+arrow(227,115+h,195,63,ink)+
      txt(165,279,'模型の深さ '+(on?100:50)+' m')+signal(on?224:112)+
      txt(421,57,'液面')+txt(on?646:534,87,'湖底')+bracket(422,192,on?224:112)+txt(542,279,'反射の時間差'),
      on?'液体の中で電波が往復する時間を使います。同じ液体なら、深さが2倍で時間差も2倍。波形は模式図です。':'タイタンの湖。液面と湖底から電波が返ります。底を深くすると、どちらの反射が遅くなる？',
      '湖底を50 m下げる');
  };

  S[185] = on => {
    const d=28, extent=10000/504*d;
    return section(
      (on?repeat(220,i=>{
        const u=random(i);
        return disc(106+u*extent,141+(random(i+290)-.5)*164*u,1.25+2*random(i+532),blue);
      })+draw(`M106 141h${extent}`,blue,2)+bracket(106,39,extent)+txt(382,79,'約10,000 km'):
      repeat(6,i=>line(117,141,179,128+i*5,grey,2)))+
      disc(92,141,d/2,blue)+line(106,209,106,231,ink,2)+
      repeat(20,i=>bracket(106+i*d,220,d,ink))+
      txt(369,271,'1目盛りは衛星の直径 504 km'),
      on?'エンケラドスの水蒸気は、直径の約20倍先まで観測されました。横の距離は同縮尺、粒は模式図です。':'左端の青い丸がエンケラドスです。右へ噴き出す水蒸気は何目盛り先まで届く？',
      '水蒸気の広がりを見る');
  };

  S[186] = on => {
    const shift=on?360*4/243:0;
    const ring=(x,n,t)=>disc(x,142,106,ice)+disc(x,142,91,'none',white,11)+
      line(x,142,x,24,ink,2,'4 6')+
      (n?draw(`M${x} 51A91 91 0 ${n>180?1:0} 1 ${pt(x,142,91,n-90)}`,blue,10):'')+
      line(x,142,...pt(x,142,91,n-90),blue,3)+disc(...pt(x,142,91,n-90),6,blue)+txt(x,285,t);
    return section(ring(192,on?359.99:0,on?'雲　360°':'雲')+ring(528,shift,on?'地面　約5.9°':'地面'),
      on?'金星の雲が約4地球日で一周する間、地面は約5.9°。地面が一周するには約243地球日かかります。':'金星の北側から見た回転の模型。雲と地面、同じ向きからスタートします。',
      '4地球日進める');
  };

  S[187] = on => {
    const r=127;
    const hex=q=>'M'+Array.from({length:6},(_,i)=>pt(210,140,q,60*i)).join('L')+'Z';
    return section(path(hex(r),blue,5,ice)+repeat(8,i=>path(hex(r-11-i*9),blue,2))+disc(210,140,28)+
      oval(210,140,19,10,'none',white)+txt(210,285,'六角形の幅')+
      (on?pop(earth(523,140,r*12756/30000))+txt(523,285,'地球の赤道直径')+bracket(523-r*12756/30000,220,2*r*12756/30000):'')+
      bracket(83,140,r*2,ink),
      on?'土星の北極を巡る風の帯は幅約3万 km。地球の赤道直径の約2.4倍です。横幅を同じ縮尺で比較。':'中心の丸い渦の外に、風の帯が六角形を描きます。左右の角を結ぶ幅を比べます。模式図です。',
      '地球を同じ縮尺で置く');
  };

  S[188] = on => {
    const pole=(x,y,angle)=>group(disc(0,0,22,blue)+path('M0 -22A22 22 0 0 1 0 22Z','none',0,ice),`translate(${x} ${y}) rotate(${angle})`)+
      line(x-24,y,x+24,y,ink,2)+disc(x+22,y,6,white,ink);
    return section(oval(357,146,224,108,'none',grey,5)+rays(357,146,31)+
      (on?draw('M357 38A224 108 0 0 0 357 254',blue,7):'')+
      pole(133,146,0)+pole(581,146,180)+pole(357,38,90)+pole(357,254,-90)+
      (on?txt(137,259,'昼　約42年')+txt(575,259,'夜　約42年'):txt(355,226,'約84年で1周',22)),
      on?'北極が日を浴びるのは軌道のおよそ半分。天王星では昼も夜も約42地球年です。':'天王星の軸は約98°傾いています。白い点が北極。中央の太陽が見えるのは軌道のどの部分？ 模式図です。',
      '北極の昼をたどる');
  };

  S[189] = on => {
    const km=2000/3600*(on?60:10),x=60+km*15;
    const cloud=path('M-38 12Q-57 -19 -23 -20Q-4 -67 20 -22Q66 -23 49 12Z','none',0,blue);
    return section(repeat(6,i=>path(`M${x-56} ${101+i*11}H${Math.max(25,x-86-48*i)}`,blue,2))+
      group(cloud,`translate(${x} 143)`)+line(60,218,660,218)+
      repeat(5,i=>line(60+i*150,208,60+i*150,230,ink,2)+txt(60+i*150,264,i*10+' km',21))+
      line(x,164,x,218,ink,2,'4 4')+txt(360,52,on?'60秒後　約33.3 km':'10秒後　約5.6 km',28),
      on?'秒速に直すと約556 m。風速が変わらないと仮定すると、60秒で約33.3 kmです。':'海王星の速い風を時速2,000 kmとして、雲が進む距離に換算した図です。',
      '1分まで進める');
  };

  S[190] = on => {
    // Two symmetric positions; the ion tail points away from the Sun.
    const x=on?501:219,d=on?1:-1;
    return section(rays(360,182,31)+path('M69 246Q360 -150 651 246',grey,3,'none','6 9')+
      line(x,94,360,182,grey,2,'4 5')+
      group(on?path('M0 0Q22 -28 -84 -67Q-38 -15 0 0Z',blue,2,ice):path('M0 0Q-68 17 -188 11Q-60 67 0 0Z',blue,2,ice),'translate('+x+' 94)')+
      draw(`M${x} 94l${135*d} -84.25`,blue,6)+disc(x,94,11,ink)+
      arrow(x+18,94+d*11,x+76,94+d*46,ink,4)+txt(360,278,on?'太陽から遠ざかる':'太陽に近づく'),
      on?'矢印は進む向き。青いイオンの尾は太陽風でほぼ太陽の反対へ。塵の尾は幅広く曲がります。模式図です。':'黒い矢印が彗星の進む向きです。太陽の近くを通り過ぎたあと、青い尾はどうなる？',
      '太陽の近くを通り過ぎる');
  };



  S[191] = on => {
    const wave=repeat(on?640:89,i=>{
      const m=i*50/640, a=75*(m<7?m/7:Math.exp(-(m-7)/10));
      return line(40+i,150-a*(.4+.6*random(i)),40+i,150+a*(.4+.6*random(720+i)),blue,2);
    });
    return section(line(40,150,680,150,grey,2)+wave+
      txt(129,45,'約7分で最大')+line(129,55,129,74,ink,2)+
      repeat(6,i=>line(40+i*128,241,40+i*128,250,ink,2)+txt(40+i*128,276,10*i+'分',21))+
      (on?draw('M40 240H680',blue,3)+txt(548,92,'背景にまぎれる')+arrow(631,104,678,143,ink,2):''),
      on?'アポロ12号の報告書では約50分。小さな揺れが長く続きました。波形は時間の目安を示す模式図です。':'月着陸船の一部が月に衝突。約7分後に最も大きく揺れます。揺れ始めから何分続く？ 波形は模式図です。',
      '最後の揺れまでたどる');
  };

  S[192] = on => {
    const craters=repeat(32,i=>{
      const r=102*Math.sqrt(random(i)), [x,y]=pt(201,147,r,i*137.5);
      return disc(x,y,3+random(400+i)*12,white,grey);
    });
    return section(disc(201,147,123,ice,blue)+craters+
      group(path('M79 147L97 143L112 146L133 142L157 141L183 146L219 141L245 144L274 147',on?blue:grey,on?6:4),'rotate(-13 201 147)')+
      (on?pop(path('M374 192L416 150L449 157L502 91L530 113L555 106L613 171L636 151L695 192Z',blue,3,ice)+
          path('M502 91L483 147L449 157ZM555 106L535 156L576 191Z','none',0,blue))+
          txt(528,239,'約1,300 kmの山並み',23):txt(527,153,'赤道に沿う筋は何？')),
      on?'イアペトゥスの赤道沿いに、写真で約1,300 km続く山並みが見えます。でき方はまだ謎です。模式図です。':'土星の衛星イアペトゥス。丸いクレーターの間を、左下から右上へ走る筋が見える？',
      '筋を横から見る');
  };

  S[193] = on => {
    const x=on?510:278;
    const rock=group(path('M-60 0L-55 -60L-22 -95L28 -84L56 -43L48 0Z',ink,3,ice)+
        path('M-55 -60L-17 -49L28 -84L-22 -95ZM-17 -49L-29 0L48 0Z','none',0,ink),`translate(${x} 210)`);
    return section(rect(25,174,670,36,ice)+rect(25,210,670,60,grey)+
      repeat(58,i=>disc(36+649*random(i),221+38*random(i+314),2,white))+
      (on?draw(`M236 211H${x}`,ink,6)+rect(73,164,x-130,10)+
        repeat(3,i=>arrow(74+i*107,92,157+i*107,92))+txt(223,63,'風')+
        txt(236,150,'厚さ3〜6 mmの氷')+txt(345,253,'石の跡',22,ink):'')+rock+
      txt(634,202,'水',22)+txt(634,253,'泥',22,ink),
      on?'風と水の流れで薄い氷が動き、石を押しました。石は底の泥に跡を残します。厚みを強調した模式図です。':'デスバレーの湖底に浅く水がたまった冬の朝。重い石を、何が横から押す？',
      '薄氷を動かす');
  };

  S[194] = on => {
    const d=7+40/60, end=pt(360,261,218,-90-d);
    return section(arrow(360,261,360,43,ink,3)+txt(403,38,'真北',22,ink)+
      arrow(360,261,...end,blue,4)+txt(289,38,'磁北',22)+disc(360,261,7,ink)+
      txt(164,161,'西へ 7°40′',28)+txt(462,224,'1 km',23,ink)+
      (on?bracket(end[0],61,360-end[0])+line(364,61,494,61,blue,2,'4 6')+pop(txt(572,71,'約133 m',29)):
          txt(545,128,'西へのずれは？')),
      on?'磁北を向いて1 km進むと、真北の線から西へ約133 m。磁北と真北の差は場所や時期で変わります。':'東京付近で磁北が真北より西へ7°40′傾く例です。方位磁針の北へ1 km進むと？',
      '西へのずれを測る');
  };

  S[195] = on => {
    const port=repeat(13,i=>{
      const h=[23,18,32,17,30,24,50,22,34,16,37,22,25][i],x=58+i*46;
      return rect(x,206-h,39,h)+path(`M${x-3} ${206-h}l23 -14l22 14Z`,'none',0,blue)+rect(x+7,211-h,10,9,white);
    })+rect(655,151,12,55)+rect(648,141,26,10);
    return section(rect(24,207,672,74,ice)+repeat(17,i=>line(32+37*i,222+(i%3)*16,61+37*i,222+(i%3)*16,white,4))+
      (on?pop(group(port,'translate(0 278) scale(1 -1)'))+txt(360,46,'上の空気は暖かい'):txt(360,82,'いつもの港'))+
      port+line(24,207,696,207)+txt(360,258,'富山湾',22),
      on?'海面近くに冷たい空気、その上に暖かい空気。光が下へ曲がり、上に逆さの街が見えます。蜃気楼の模式図です。':'魚津から約8.5 km先の生地の港を見ています。屋根の向きに注目。模式図です。',
      '蜃気楼の日を見る');
  };

  S[196] = on => {
    return section(rect(191,59,485,51,ice)+txt(100,94,'太陽の光',23)+
      rect(311,59,5,51,ink)+rect(554,59,5,51,ink)+
      rect(191,173,485,51,ink)+txt(100,208,'ナトリウム',23)+
      (on?pop(rect(311,173,5,51,white)+rect(554,173,5,51,white))+
        line(313,111,313,172,blue,2,'4 5')+line(556,111,556,172,blue,2,'4 5')+
        bracket(313,39,243)+txt(313,266,'589.0 nm')+txt(556,266,'589.6 nm'):txt(430,208,'どの位置が光る？',22,white)),
      on?'約0.6 nm離れた2本。太陽の大気にあるナトリウムが、光を出すときと同じ波長の光を吸収します。':'太陽光を波長順に並べたときの暗い線です。ナトリウムが出す光と位置を比べる模式図です。',
      'ナトリウムの光を重ねる');
  };

  S[197] = on => {
    const jupiter=disc(85,142,36,ice,blue)+path('M54 126Q82 133 116 126M52 155Q82 164 118 155',blue,6)+disc(76,159,5,white);
    return section(oval(544,142,90,90,'none',grey,3)+jupiter+txt(86,223,'木星')+
      line(85,142,454,142,blue,3,'6 6')+disc(112,142,7,ink)+earth(454,142,16)+txt(451,103,'近いとき',21)+
      earth(634,142,16)+txt(635,103,'遠いとき',21)+
      (on?draw('M472 142H616',blue,5)+bracket(454,189,180)+txt(541,273,'差は約16分38秒',25):
        txt(545,274,'地球の軌道',22)),
      on?'地球の軌道の直径ぶんだけ遠いと、光は約16分38秒余計にかかります。イオの食を比べるための理想化した図です。':'木星の衛星イオの食を観測します。木星が近いときと遠いときで、光の到着時刻はどう変わる？',
      '光が余分に進む道を見る');
  };

  S[198] = on => {
    const grid=repeat(100,i=>rect(434+(i%10)*22,24+Math.floor(i/10)*22,18,18,i<50?blue:(on&&i<59?ink:ice)));
    return section(moon(194,141,118)+disc(on?263:284,107,16,blue)+grid+
      txt(542,278,on?'合わせて約59%':'一度に約50%')+txt(194,291,on?'別の日の月':'ある日の月',20),
      on?'見る角度が少しずつ変わる「秤動」で、月面全体の約59%が見えます。黒は別の日に見えた分。模式図です。':'青い丸は「危難の海」。月のふちまでのすき間に注目。右の100マスは月面全体を表します。',
      '別の日の月と合わせる');
  };

  S[199] = on => {
    const r=111, depth=200*r/1188.3;
    return section((on?repeat(5,i=>disc(205,151,r+(i+1)*depth/5,'none',blue,2)):disc(205,151,r+4,'none',blue,3))+
      disc(205,151,r,ink)+line(205,151,205+r,151,white,2)+disc(205,151,4,white)+
      txt(212,186,'半径',21,white)+txt(211,215,'1,188 km',22,white)+
      (on?bracket(205+r,151,depth,blue)+line(334,151,443,151,blue,2,'4 4')+
        txt(563,143,'高さ200 km超',26)+txt(564,184,'半径の約6分の1',21):txt(521,153,'青いもやの高さは？')),
      on?'青いもやは地表から200 kmを超えて見えました。200 kmは冥王星の半径の約6分の1。外側の線は高さの目安です。':'地球から遠く離れた冥王星。探査機から見えた青いもやの層を、半径と同じ縮尺で比べます。',
      '高さ200 kmの線を引く');
  };


  S[200] = on => {
    const galaxies=repeat(110,i=>{
      const x=414+23*(i%11)+random(i)*14, y=37+20*Math.floor(i/11)+random(i+122)*14;
      return group(oval(0,0,3+random(55+i)*6,2+random(i+400)*2,ice)+disc(0,0,1.7,blue),`translate(${x} ${y}) rotate(${i*137.5})`);
    });
    return section(moon(146,136,104)+rect(282,129,16,14,ink)+line(298,129,402,29,blue,2)+line(298,143,402,244,blue,2)+
      rect(402,29,273,215,blue)+(on?pop(galaxies):star(537,131,14))+
      txt(146,281,'満月')+txt(537,281,on?'約5,500個':'ハッブルの視野'),
      on?'ハッブルの深宇宙画像XDFに写った銀河は約5,500個。右の印1つで約50個を表します。配置は模式図です。':'黒い窓の見かけの横幅は満月の約13分の1。この狭い範囲に、いくつ銀河が見つかったでしょう。',
      '小さな窓をのぞく');
  };

  S[201] = on => {
    const grid=repeat(64,i=>rect(440+(i%8)*27,26+Math.floor(i/8)*27,23,23,on&&i===0?ink:blue));
    return section(disc(177,134,104,ice,blue)+disc(on?211:325,117,13,ink)+
      bracket(73,252,208)+txt(177,286,'恒星の直径')+grid+
      txt(548,283,on?'1マス分が暗くなる':'光を64等分'),
      on?'直径が8分の1なら面積は64分の1。恒星の円盤が一様に光るとすると、明るさは約1.56%減ります。':'黒い惑星の直径は恒星の8分の1。恒星の前を通る間、何マス分の光が隠れるでしょう。',
      '惑星を通過させる');
  };

  S[202] = on => {
    const row=(y,t,r,label)=>txt(55,y+8,t)+line(91,y,503,y,grey,2,'5 6')+
        (r?draw(`M${299-r} ${y}h${r*2}`,blue,7)+disc(299-r,y,5,ink)+disc(299+r,y,5,ink):'')+txt(606,y+8,label,22);
    return section((on?disc(299,167,100,ice,blue,2):'')+row(107,'A',80,'3.2秒　64 km')+
      (on?row(167,'B',100,'4.0秒　80 km')+row(37,'C',0,'消えず'):star(300,167,25,blue)+txt(300,254,'影の速さ　毎秒20 km')),
      on?'地点AとBで星が隠れた長さは64 kmと80 km。Cでは見えたまま。円は結果に合う形の一例です。':'小惑星の影が毎秒20 kmで動く模型です。地点Aで星が隠れた3.2秒から、直径までわかる？',
      '観測地点を増やす');
  };

  S[203] = on => {
    const ring=(x,d,t)=>disc(x,139,95,'none',ice,19)+line(x,139,x,23,grey,2,'4 5')+
      (on?draw(`M${x} 44A95 95 0 1 0 ${pt(x,139,95,-90-d)}`,blue,13):'')+
      line(x,139,...pt(x,139,95,-90-(on?d:0)),ink,3)+disc(...pt(x,139,95,-90-(on?d:0)),10,ink)+
      txt(x,281,t);
    return section(ring(186,359.99,on?'赤道付近　360°':'赤道付近')+ring(534,250,on?'極の近く　250°':'極の近く'),
      on?'赤道付近は約25日、極の近くは約36日で1周します。25日後、目印の向きは約110°ずれます。':'太陽の異なる緯度に、目印を一つずつ置きました。真上から見た回転角の模式図です。',
      '25日後を見る');
  };

  S[204] = on => {
    const x=on?457:205,y=on?159:225;
    return section(rect(34,110,652,54,ice)+rect(34,164,652,42,grey)+rect(34,206,652,58,blue)+
      txt(113,147,'浅い層',21)+txt(347,245,'深い層',21,white)+
      line(x,y,x,24,ink,2,'5 7')+disc(x,y,8,ink)+arrow(x,y,on?674:x,on?53:27,ink,4)+
      txt(on?332:360,61,on?'ふち寄り　約64°':'中心　0°'),
      on?'斜めに見ると上の層を長く通ります。温度の低い浅い層の光が多く届くので、ふちが暗く見えます。':'太陽の光が来る層を横から見た模式図です。中心では奥の熱い層から光が届きます。',
      'ふちの光をたどる');
  };

  S[205] = on => {
    return section(path('M344 97L697 113V183L344 199Z','none',0,grey)+
      rays(85,148,50)+txt(85,267,'太陽')+earth(344,148,51)+txt(344,267,'地球')+
      disc(609,148,27,ink)+txt(609,267,'月')+
      (on?disc(344,148,57,'none',blue,4)+draw('M122 103L344 92L587 140M122 193L344 204L587 156',blue,4)+
        disc(609,148,26,white,ink,3)+txt(363,48,'大気を通る光'):txt(363,48,'大気がないとしたら')),
      on?'大気で青い光は散らされやすく、残った赤みの強い光が曲がって月に届きます。青い線は光の道を表します。':'地球の影の中に月があります。空気がなければ、太陽の光は月に届きません。皆既月食の模式図です。',
      '地球に大気を戻す');
  };

  S[206] = on => {
    const phase=(x,right)=>group(disc(0,0,104,blue)+path(`M0 -104A104 104 0 0 1 0 104A83.2 104 0 0 ${right?1:0} 0 -104Z`,'none',0,white)+
        disc(0,0,104,'none',ink,2),`translate(${x} 135)`);
    return section(phase(184,false)+txt(184,280,'地球から見る月　10%')+
      (on?pop(phase(537,true))+txt(537,280,'月から見る地球　90%')+arrow(418,135,301,135):
        txt(537,143,'月から見る地球は？')),
      on?'月からは地球の円盤の約90%が明るく見えます。地球で反射した太陽光が月の夜を照らすのが地球照です。':'月の円盤の10%が太陽に照らされる例です。同じとき、地球は月からどんな形に見える？ 大きさは模式図です。',
      '月から地球を見る');
  };

  S[207] = on => {
    const stars=repeat(84,i=>star(40+634*random(i),35+172*random(i+202),1+random(i+123)*4,white));
    return section(rect(25,19,670,201,blue)+stars+
      (on?repeat(190,i=>{
        const theta=i*137.5*rad,r=random(i)**.55;
        return disc(371+Math.cos(theta)*r*109,115+Math.sin(theta)*r*44,2,ice);
      })+txt(353,269,'太陽の反対側　対日照'):
        path('M110 220Q249 161 374 35Q329 131 301 220Z','none',0,ice)+txt(355,269,'夜明け前の東の空　黄道光'))+
      path('M25 199L102 210L197 198L261 215L303 203L415 210L473 190L515 199L596 180L695 211V229H25Z','none',0,ink),
      on?'太陽を取り巻くちりが太陽光を散らします。太陽と反対の空に淡く浮かぶ光は対日照。明るさを強調した模式図です。':'夜明け前、地平線から斜めに伸びる黄道光。太陽の反対側の空にも、似た光が見えます。',
      '太陽の反対側を見る');
  };

  S[208] = on => {
    const r=116/190;
    return section(disc(182,141,116,ice,blue)+disc(233,116,r,ink)+txt(182,293,'太陽全体',21)+
      (on?disc(233,116,5,'none',blue,2)+line(233,111,544,41,blue,2)+line(233,121,544,241,blue,2)+
        pop(disc(544,141,100,ice,blue)+disc(544,141,r*20,ink))+txt(544,286,'水星の周りを20倍'):
        txt(522,151,'水星はどこ？',30)),
      on?'水星の見かけの直径は、太陽の約190分の1。太陽を約1,900秒角、水星を約10秒角とした例です。':'太陽の手前を水星が通ります。左の円の中に、とても小さな黒い点が一つ。見かけの大きさをそろえた模式図です。',
      '黒い点の周りを20倍にする');
  };

})();

