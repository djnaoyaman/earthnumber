// Earth Number 001–034. Each projection uses the model and units in its linked exhibit.
(() => {
  'use strict';
  const scene = window.ENScenes, B='#0033ad', L='#e9f2ff', G='#dce0e0', K='#000', W='#fff', N='none';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const label=(x,y,s,z=24,col=B,anchor='middle')=>`<text x="${x}" y="${y}" style="fill:${col};text-anchor:${anchor};font-size:${z}px;font-weight:600">${s}</text>`;
  const path=(d,c=B,w=2,f=N,a='')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" ${a}/>`;
  const disk=(x,y,r,f=B,c=N,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
  const box=(x,y,w,h,f=B,c=N)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${c}" stroke-width="2"/>`;
  const group=(svg,t='',cls='')=>`<g transform="${t}" class="${cls}">${svg}</g>`;
  const pop=s=>group(s,'','en-pop');
  const mark=(x,y,w,col=B)=>path(`M${x} ${y-8}v16m0 -8h${w}m0 -8v16`,col,2);
  const ticks=(x,y,width,count,h=12)=>repeat(count+1,i=>path(`M${x+i*width/count} ${y}v${i%5?h:h+10}`,B));
  const dash='stroke-dasharray="6 7"', draw='class="en-draw" pathLength="1"';
  const globe=(x,y,r,f=L,c=B)=>disk(x,y,r,f,c)+[.38,.76].map(k=>
    `<ellipse cx="${x}" cy="${y}" rx="${r*k}" ry="${r}" stroke="${c}" stroke-width="2" fill="none"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*k}" stroke="${c}" stroke-width="2" fill="none"/>`).join('')+
    path(`M${x-r} ${y}h${2*r}M${x} ${y-r}v${2*r}`,c);
  const sun=(x,y,r)=>disk(x,y,r)+repeat(24,i=>group(path(`M${x} ${y-r-5}v-10`,B,3),`rotate(${i*15} ${x} ${y})`));
  const sea=(x,y,n,step)=>path(`M${x} ${y}`+repeat(n,()=>`q${step/4} -10 ${step/2} 0t${step/2} 0`),B,3);
  const flat=(art,note,action)=>({art,note,action});
  scene[1]=on=>{
    const x=182+(on?-1:1)*90*1.524;
    return flat(disk(182,150,137.16,N,B)+disk(182,150,90,N,G)+
      path(`M272 150H${x}`,B,4,N,draw)+sun(182,150,17)+disk(272,150,12,B,W)+disk(x,150,10,K,W)+
      label(182,209,'太陽',21)+label(229,119,'地球',21)+label(on?30:335,211,'火星',21,K)+
      label(523,89,on?'太陽をはさんで反対':'太陽から見て同じ側')+
      label(523,166,on?'3.78 億 km':'0.78 億 km',47)+label(523,216,on?'光で約20分59秒':'光で約4分21秒',24,K),
      on?'太陽の反対側まで回ると、距離は約0.78億 kmから約3.78億 kmに。円軌道の模型です。':'地球を固定して、火星を軌道の反対側へ移します。2つの星を結ぶ線はどうなる？','火星を半周させる');
  };
  scene[2]=on=>{
    const rows=['地球の自転（赤道）','地球の公転','太陽系の銀河公転'], km=[1.86,119,920];
    return flat(repeat(5,i=>path(`M${62+i*149} 58V251`,G,2,N,dash))+
      repeat(3,i=>{const y=72+82*i,x=62+(on?km[i]*.596:0);
        return label(62,y-24,rows[i],22,K,'start')+label(658,y-24,on?'約'+km[i]+' km':'0 km',24,B,'end')+
          path(`M62 ${y}H658`,G,3)+path(`M62 ${y}H${x}`,B,6,N,on?draw:'')+disk(x,y,8);
      })+label(62,281,'0',20)+label(360,281,'500',20)+label(658,281,'1,000 km',20),
      on?'同じ4秒で、赤道の自転は約1.86 km、地球の公転は約119 km。基準が違うので足しません。':'地軸、太陽、銀河の中心。それぞれを基準に、4秒で進む距離を同じ目盛りで比べます。','4秒進める');
  };
  scene[3]=on=>{
    const h=248*50/12742*50;
    return flat(disk(166,150,124+h/50,B)+disk(166,150,124,L)+mark(42,150,248)+label(166,132,'直径 1 m',26)+
      path('M290 147L388 62M290 153L388 238',G,2,N,dash)+
      (on?box(388,62,280,176,L)+box(388,62,280,h,B)+label(528,94,'上空 50 km まで',21,W)+label(528,187,'地表',22,K)+label(528,274,'50倍の拡大図',21)
        :box(388,62,280,176,W,G)+label(528,162,'？ mm',40))+
        label(528,42,on?'約 3.92 mm':'模型の片側の厚さ',26),
        on?'模型の表面から約3.92 mm。実際の大気は高度50 kmより上にも続きます。':'地球の平均直径は12,742 km。これを1 mにすると、青いふちはどのくらい薄くなる？','ふちを50倍にする');
  };
  scene[4]=on=>{
    const radii=[6371,6336,3471,1221].map(n=>n*132/6371);
    return flat(on?repeat(4,i=>disk(202,150,radii[i],[K,L,B,W][i]))+
      [.35,55,112,132].map((dy,i)=>{
        const x=[202,244,248,202][i],y=18+dy,ey=[38,105,173,239][i];
        return path(`M${x} ${y}H360L390 ${ey}H422`,K,2)+disk(x,y,5,K,W)+
         label(440,ey+7,['地殻','マントル','外核（液体）','内核（固体）'][i],24,B,'start')+
         label(440,ey+36,['厚さ35 kmの例','深さ約2,900 kmまで','深さ約5,150 kmまで','中心まで'][i],20,K,'start');
      }).join(''):globe(202,150,132)+path('M202 150H405',K,3)+disk(202,150,6,K)+label(545,126,'地表から中心へ')+label(545,185,'6,371 km',42),
      on?'外側から地殻、マントル、外核、内核。外核と内核はどちらも鉄が主成分です。':'地球の半径は約6,371 km。中心へ向かう途中で、液体の層には出会う？','地球を切り開く');
  };
  scene[5]=on=>{
    const v=[32,30,15,14,9],names=['鉄','酸素','ケイ素','マグネシウム','その他'];
    return flat(repeat(100,i=>{const j=[32,62,77,91,100].findIndex(n=>i<n),x=44+(i%10)*26,y=20+Math.floor(i/10)*26;
      return box(x,y,23,23,on?[B,K,L,W,G][j]:L,on&&(j===2||j===3)?B:N)+(on&&j===3?path(`M${x} ${y+23}l23 -23`,B):'');
    })+repeat(5,i=>{const y=56+i*51;
      return box(370,y-21,23,23,[B,K,L,W,G][i],i===2||i===3?B:N)+(i===3?path(`M370 ${y+2}l23 -23`):'')+label(410,y,names[i],21,K,'start')+label(680,y,on?v[i]+'%':'？',26,B,'end');
    }),on?'地球全体の質量のうち鉄が約32%、酸素が約30%。この2つで約62%を占めるという推定です。':'中心まで含めて地球の重さを100マスに分けます。鉄と酸素、どちらが多い？','元素ごとに塗り分ける');
  };
  scene[6]=on=>{
    const x=357+31*(10-6);
    return flat(disk(164,153,119,L)+repeat(96,i=>group(path('M164 34v'+(i%4?6:15),B,i%4?2:4),`rotate(${i*3.75} 164 153)`))+
      label(124,94,'24時',20)+label(238,161,'6',22)+label(164,232,'12',22)+label(89,161,'18',22)+disk(164,153,7)+
      (on?group(path('M164 153V34',B,4)+disk(164,34,7), 'rotate(-.025 164 153)')+path('M172 34L333 76',B,2,N,dash):'')+
      label(512,79,'最後の10秒')+path('M357 141H667',K,3)+ticks(357,141,310,10)+
      label(357,195,'10秒前',20)+label(667,195,'今',20)+
      (on?path(`M${x} 100V164`,B,4)+disk(x,141,8)+label(512,258,'23時59分54秒',32):label(512,258,'何秒前？',31)),
      on?'ホモ・サピエンスが現れた約30万年前は、24時のわずか約6秒前です。':'地球が生まれた約45.4億年前を0時、今を24時として、最後の10秒をのぞきます。','登場時刻に印をつける');
  };
  scene[7]=on=>flat(globe(157,138,122)+label(157,291,'地球 12,742 km',21)+
    [1385,272.8,56.2].map((n,i)=>{const y=57+92*i;
      return (on?disk(363,y,122*n/12742)+path(`M386 ${y}h39`,B,2,N,dash):label(363,y+9,'？',28))+
        label(446,y-5,['すべての水','液体の淡水','湖と川の淡水'][i],22,K,'start')+label(446,y+27,on?'直径 '+['1,385','272.8','56.2'][i]+' km':'直径 ？',22,B,'start');
    }).join(''),on?'海も氷も含めた全ての水が、直径約1,385 kmの球に。3つの水球と地球は同縮尺です。':'地球と同じ縮尺で、3つの水の量を球にします。いちばん小さな球は見えるかな？','水を球に集める');
  scene[8]=on=>flat(box(58,55,196,163,L)+repeat(30,i=>group(path('M0 -10L-12 9H12ZM0 7V15',B,3,B),`translate(${76+i%6*32} ${72+Math.floor(i/6)*32})`))+
    label(156,36,'森林面積の純減',22,K)+label(156,253,'年平均 412万 ha',24)+label(156,284,'2015〜2025年',20,K)+
    path('M312 22V278',G)+label(513,36,'2025年のCO₂純吸収量',22,K)+
    repeat(2,i=>{const x=418+i*177,w=[11.7,13.2][i]*5;
      return label(x,81,i?'陸':'海')+(on?path(`M${x} 96V178`,B,w)+path(`M${x-52} 176h104l-52 44Z`,N,0,B)+label(x,253,i?'約13.2':'約11.7',26):label(x,165,'？',40));
    })+label(513,284,'Gt CO₂ / 年',20,K),
    on?'陸の純吸収は年約13.2 Gtの推定で、森林以外も含みます。矢印の軸の幅が量を表します。':'森が減った面積はha、吸収されたCO₂の重さはGt。海と陸が取り込んだ量を見てみよう。','海と陸の吸収量を映す');
  scene[9]=on=>flat(globe(138,150,109)+path('M29 150H247',K,5)+label(138,286,'赤道 約40,075 km',20,K)+
    repeat(8,i=>{const x=327+(i%4)*100,y=i<4?88:188;
      return disk(x,y,39,N,G,6)+(on?(i<7?disk(x,y,39,N,B,7):path(`M${x} ${y-39}a39 39 0 0 1 0 78`,B,7,N,draw)):i?'':disk(x,y-39,6));
    })+label(478,277,on?'1秒で約7.5周分':'ひとつの輪が1周分',26),
    on?'真空中を1秒で約30万km進む光。赤道の長さに換算すると約7周半です。':'赤道と同じ長さを光が進むには約0.134秒。1秒で輪はいくつ青くなる？','光を1秒進める');
  scene[10]=on=>{
    const spiral=(x,n)=>repeat(n,i=>{const a=i*2.39996323,r=97*Math.sqrt((i+.5)/1000);return disk(x+r*Math.cos(a),135+r*Math.sin(a),2.1);});
    return flat(repeat(3,i=>{const x=128+i*232;return disk(x,135,103,L)+(i===0||on?spiral(x,10**(i+1)):label(x,147,'？',42))+label(x,278,on||!i?['10²² 個','10²³ 個','10²⁴ 個'][i]:'× 10',26);}),
      on?'観測できる宇宙で、およそ10²²〜10²⁴個。点1つが星10²¹個分で、配置は模式図です。':'銀河の数と銀河あたりの星の数を掛けて推定します。点1つを星10²¹個分として、桁を変えると？','10倍ずつ増やす');
  };
  scene[11]=on=>{
    const rate=1361*Math.PI*6371000**2*3600/1e18;
    return flat(sun(90,103,54)+repeat(7,i=>path(`M169 ${55+i*16}H430`,B,3,N,on?draw:dash))+globe(431,103,64)+
      label(606,90,on?'1時間':'10分',26,K)+label(606,136,'約'+Math.round(rate/(on?1:6))+' EJ',29)+
      box(47,205,625,20,L)+box(47,205,625*rate/(on?1:6)/650,20,B)+
      path(`M${47+625*600.31/650} 182v64`,K,4)+label(647,274,'世界の1年分（2025年）',22,K,'end'),
      on?'地球に届く太陽光は約57.7分で世界の年間供給量600.31 EJと同量に。発電量とは異なります。':'10分間に地球へ届く太陽光と、世界で1年間に供給されたエネルギーを比べます。','1時間に延ばす');
  };
  scene[12]=on=>flat(path('M60 140C10 123 33 53 88 61C115 6 192 19 205 66C266 52 272 141 220 141Z',B,3,L)+
    path('M144 91L96 189H141L117 267L206 150H157L181 91Z',N,0,B)+
    (on?repeat(44,i=>disk(310+35*(i%11),65+43*Math.floor(i/11),11)):mark(306,131,362)+label(487,105,'1 秒',34))+
    label(485,263,on?'平均 約44回':'点1つが発光1回',27),
    on?'雲の中も含めて毎秒約44回。1995〜2000年の衛星観測による世界平均の推定で、位置は模式図です。':'地上に落ちる雷も、雲の中で光る雷も数えます。1秒間の世界平均を点で表すと？','1秒分の雷を並べる');
  scene[13]=on=>{
    // Radii share one scale. Only filled area represents the released energy.
    const radius=112;
    return flat(disk(170,127,radius/Math.sqrt(1000))+
      path('M170 140V215',B,2,N,dash)+
      (on?pop(disk(515,127,radius)+label(515,141,'約1,000倍',32,W)):label(515,140,'？倍',44))+
      label(170,272,'M6.0',29,K)+label(515,272,'M8.0',29,K),
      on?'Mが2大きいと、放出エネルギーは約1,000倍。青い円の面積で比べています。':'小さな青い点がM6.0の放出エネルギーです。M8.0を同じ基準で描くと、どんな円になる？','M8の円を描く');
  };
  scene[14]=on=>flat(disk(161,139,116,L,B)+globe(161,139,103,W)+
    (on?path('M267 80H305V142H385',B,3,N,draw)+disk(267,80,5)+
      disk(533,115,88,L,B)+disk(533,115,76,W,B)+label(533,125,'大気',28)+
      path('M415 203H651M435 203L412 264H654L631 203',B,4,L)+label(533,247,'約5,100兆 t',29,K):
      path('M415 203H651M435 203L412 264H654L631 203',B,4,L)+label(533,247,'？ t',29,K)+label(533,123,'空気だけを量る',24))+
      label(161,286,'地球と大気',22,K),
      on?'地球全体の大気は約5,100兆トン。水蒸気の量などで少し変わります。青い層は模式図です。':'地球を包む空気を、すべて集めてはかりに載せると？ 青い層の厚さは強調しています。','大気だけを量る');
  scene[15]=on=>{
    const nucleus=disk(150,128,100,L,B,3)+disk(150,128,92,N,B,1);
    const loop=i=>{
      const t=i*Math.PI/180,r=57+21*Math.sin(7*t)+6*Math.cos(13*t);
      return [(150+r*Math.cos(3*t)).toFixed(1),(128+r*Math.sin(3*t)).toFixed(1)];
    };
    const coil=path('M'+repeat(360,i=>loop(i).join(' ')+' ')+'Z',B,3.5)+
      repeat(18,i=>disk(...loop(i*20),5,W,B,2));
    const strand=repeat(2,i=>path('M328 132'+repeat(4,()=>'q22 '+(i?77:-77)+' 44 0t44 0'),i?B:'#6692e5',5));
    const km=repeat(20,i=>path('M'+(327+72*(i%5))+' '+(82+32*Math.floor(i/5))+'h61',B,9,N,draw));
    return flat(nucleus+coil+mark(50,248,200)+label(150,288,on?'核の直径 6 cm':'核の直径 6 µm',26)+
      (on?label(501,42,'1万倍に拡大',25,K)+km+label(501,218,'横線1本で 1 km',23,K)+label(501,283,'DNA 約20 km',42):
        label(504,56,'核の中のDNA',25,K)+strand+mark(328,202,352)+label(504,267,'約2 m',46)),
      on?'直径6 cmの球に、約20 kmのDNA。時速4 kmで端まで歩くと5時間です。核と横線は別の縮尺で描いています。':'ヒトの細胞の核を一つ。直径が6 µmの核に、全長約2 mのDNAが収まっています。図は核とDNAを別々の縮尺で描いた例です。','核とDNAを1万倍にする');
  };
  scene[16]=on=>{
    const icons=[
      path('M-42 -12Q-36 -26 5 -18L21 -23L35 -18L45 -4L35 2L22 1L13 14V31H3V13H-24V31H-33V11ZM-41 -10L-47 13M20 -21l-2 -11M33 -18l6 -10',B,4,B),
      disk(0,-23,10)+path('M-18 11L-10 -5Q0 -13 10 -5L18 11M-7 0V32M7 0V32',B,9)+box(-9,-7,18,19,B),
      path('M-49 -19Q-38 -20 -32 -10Q-22 -20 -14 -14L-24 -3C-23 16 12 -28 46 -2Q58 12 36 19Q-10 36 -32 9Q-36 4 -36 -2Z',B,3,B)];
    return flat(repeat(3,i=>{
      const x=130+i*231,side=158*Math.sqrt([100,60,7][i]/100);
      return (on?box(x-side/2,190-side,side,side,B)+label(x,277,['約59.9%','約35.9%','約4.2%'][i],25):
       group(icons[i],`translate(${x} 110) scale(1.6)`))+label(x,230,['家畜','人','野生'][i],23,K);
    })+path('M24 191H696',G),
      on?'四角の面積が炭素の重さです。世界の哺乳類のうち、人と家畜で約95.8%との推計です（2018年）。':'哺乳類の体に含まれる炭素を合計します。家畜、人、野生のうち、いちばん重いのは？','炭素の重さを比べる');
  };
  scene[17]=on=>flat(repeat(100,i=>{
    const x=56+(i%10)*27,y=27+Math.floor(i/10)*27;
    return path(`M${x-10} ${y+10}q-2 -22 20 -20q2 22 -20 20Z`,N,0,on&&i<14?B:G)+path(`M${x-9} ${y+9}l13 -13`,W,2);
    })+label(515,87,'記載された種',26,K)+label(515,170,on?'約14%':'？ %',56)+label(515,228,on?'未記載は約86%':'真核生物の全種を100に',21,K),
    on?'2011年の研究では、真核生物の種のうち記載済みは約14%。残りの約86%は未記載と推定されました。':'葉1枚で1%分。動物や植物など、真核生物のうち当時のデータベースに載っていた種を青くします。','記載済みの割合を示す');
  scene[18]=on=>{
    const forest=repeat(3,i=>{const x=122+i*61,y=i===1?80:108;return path(`M${x} 206V${y}`,B,9)+disk(x,y,i===1?54:39,B,W,3);});
    const city=repeat(3,i=>{const x=446+i*61,h=[91,169,122][i];return box(x,207-h,55,h,K)+repeat(3,i=>box(x+10+14*i,220-h,7,h-33,W));});
    return flat((on?box(94,31,178,178,B)+box(449,31,178,178,K)+label(183,131,'約1.1兆 t',28,W)+label(538,131,'約1.1兆 t',28,W):forest+city)+
      label(360,135,on?'≈':'？',46)+label(183,265,'世界の生き物',24,K)+label(538,265,'使用中の人工物',24,K),
      on?'2020年ごろ、どちらも約1.1兆トンとの推定です。四角の面積は水分を除いた重さを表します。':'植物や動物、微生物を合わせた重さと、使われている建物や道路などの重さ。水分を除くと？','乾燥質量で比べる');
  };
  scene[19]=on=>{
    const rows=[['再生',9,B],['焼却',19,'#618edb'],['埋め立て',50,'#b9d4ff'],['管理外',22,'#354260']];
    const grid=repeat(100,i=>{
      const fill=on?rows[i<9?0:i<28?1:i<78?2:3][2]:(i<15?B:G);
      return box(32+i%10*25,13+Math.floor(i/10)*25,21,21,fill);
    });
    return flat(grid+label(155,291,'1マスが重さの1％',23,K)+
      (on?repeat(4,i=>{
        const [name,pct,color]=rows[i],y=62+i*61;
        return box(333,y-23,23,23,color)+label(376,y,name,28,i?K:B,'start')+label(676,y,pct+'％',i?33:48,i?K:B,'end');
      }):label(495,77,'再生のために回収',30)+label(495,169,'約15％',70)+label(495,235,'世界全体・2019年',24,K)),
      on?'再生できたのは約9％。集めた15マスのうち、約6マス分は選別などで取り除かれました。管理外には野焼きや不法投棄などが含まれます。':'2019年、世界のプラスチックごみの重さを100マスにすると、再生のために集めたのは約15マス。全部が再生できたでしょうか。','ごみの行方を見る');
  };
  scene[20]=on=>{
    const cube=(x,y)=>group(path('M0 -56L51 -28V30L0 58L-51 30V-28Z',B,2,L)+path('M-51 -28L0 0L51 -28V30L0 58V0',B,2,B)+
      repeat(6,i=>disk(-39+24*(i%2),-10+13*(i%2)+14*Math.floor(i/2),3)),`translate(${x} ${y})`);
    let art='';
    const side=on?2:1;
    for(let k=0;k<side;k++)for(let j=0;j<side;j++)for(let i=0;i<side;i++)
      art+=cube(178+(i-j)*56, on?151+(i+j)*31-k*65:148);
    return flat(art+label(507,68,'一辺 '+side+' km',24,K)+label(507,121,'体積 '+side**3+' km³',26)+
      label(507,206,on?'4,000 t':'500 t',49)+label(507,253,'液体の水だけ',22,K),
      on?'一辺が2倍になると、体積は8倍。中の水滴の重さも500トンから4,000トンになります。':'雲を立方体にして、水滴が1 m³あたり0.5 gあると仮定します。一辺が2倍になると？','雲の一辺を2倍にする');
  };
  scene[21]=on=>flat(path('M24 270Q360 126 696 270V295H24Z',N,0,B)+path('M24 249Q360 105 696 249',B,3)+
    repeat(17,i=>{const x=62+i*37,y=on?175+((x-360)/336)**2*72:105+((i*83)%53);
      return path(`M${x+13} ${y-42}l-13 42`,B,2)+disk(x,y,4,K);})+
    box(221,6,278,61,W)+label(360,48,on?'1日で約100 t':'1時間で約4.2 t',29)+label(360,262,'地球',25,W),
    on?'大気に入る量を1日約100トンとした計算例です。地面に積もる量とは異なります。':'宇宙のちりが同じペースで大気に入るとして、24時間分を集めると？ 粒の位置と数は模式図です。','24時間分を集める');
  scene[22]=on=>flat(label(358,37,'1 秒',22,K)+box(63,56,594,18,L)+ticks(63,74,594,10,7)+
    (on?box(63,56,594*.0018,18,B)+path('M63 98V171M69 98L657 171',G,2,N,dash)+label(384,144,'100倍に拡大',21,K)+
      box(63,180,594,18,L)+box(63,180,594*.18,18,B)+ticks(63,198,594,10,7)+
      label(63,246,'0',20)+label(641,246,'10 ms',20)+label(360,278,'100年で約 ＋1.8 ms',26):
      globe(360,191,75)+path('M250 191C250 251 470 251 470 191L462 203M470 191L479 204',B,4)),
    on?'紀元前720年〜2015年の長期傾向では、1日の長さが100年あたり約1.8ミリ秒伸びました。':'昔の日食の記録などを調べると、地球の自転はどう変わってきたのでしょう。','100年分の差を拡大する');
  scene[23]=on=>{
    const cells=repeat(1000,i=>`M${35+i%50*9} ${59+Math.floor(i/50)*9}h7v7h-7Z`);
    return flat(on?path(cells,N,0,G)+path(cells.split('Z').slice(0,287).join('Z')+'Z',N,0,B)+label(587,132,'28.7%',39)+label(587,179,'287 / 1,000',23,K):
      sea(30,79,22,30)+path('M257 60H463L439 85H280ZM293 60V32H387V60',B,3,B)+
      path('M360 89L199 220L289 206L374 240L434 197L527 211Z',N,0,L)+
      repeat(9,i=>path(`M360 89L${209+38*i} ${[218,213,206,219,235,225,198,203,209][i]}`,B,2,N,dash))+
      path('M30 215L105 179L199 220L289 206L374 240L434 197L527 211L586 243L690 196',B,4)+label(360,286,'船から深さを測る模式図',22,K),
      on?'2026年4月版のGEBCOで、基準の細かさで地図にできた海底は28.7%。マスは面積の割合です。':'海の深さごとに、地図に必要な細かさが決まっています。基準を満たした海底を1,000マスで見ると？','測れた割合を映す');
  };
  scene[24]=on=>flat(repeat(9,i=>sea(34,69+i*18,6,41))+label(156,266,'海水 1億 t',26,K)+
    (on?path('M380 91l32 -20h111l-32 20Z',B,2,L)+path('M491 91l32 -20v111l-32 20Z',B,2,K)+box(380,91,111,111,B)+
      label(435,156,'1 g',29,W)+mark(380,42,111)+label(435,30,'約3.7 mm',20)+
      path('M380 215h300',B,3)+ticks(380,215,300,10)+label(380,270,'0',21)+label(664,270,'1 cm',21):
      path('M436 74H626M480 74V133L430 225H632L582 133V74',B,3,L)+label(530,196,'？ g',32)),
    on?'測定例からの換算で金は約1 g。立方体にすると一辺約3.7 mmです。定規と立方体は同縮尺の拡大図です。':'大西洋の一部と北東太平洋で測った濃度を使います。海水に溶けている金だけを立方体にすると？','金をひとまとめにする');
  scene[25]=on=>{
    const near=566*40075/65000;
    // Fold a 566-unit line into 12 equal sloping segments.
    const dy=Math.sqrt((566/12)**2-26**2);
    return flat(path(`M72 220h${near}`,K,6)+disk(72,220,6,K)+disk(72+near,220,6,K)+
      label(72,266,'赤道1周　約40,075 km',23,K,'start')+
      (on?path('M72 112H638',B,6,N,draw)+disk(72,112,6)+disk(638,112,6)+
        path(`M${72+near} 106V216`,B,2,N,dash)+label(72,78,'中央海嶺の全長　約65,000 km',24,B,'start'):
        path('M72 135'+repeat(12,i=>`l26 ${i%2?dy:-dy}`),B,6)+label(227,56,'世界の中央海嶺',24)+label(539,128,'？ km',36)),
      on?'世界に連なる中央海嶺は赤道約1.62周分。青い線と黒い線の長さは同縮尺です。':'海底の山脈のつながりを青い折れ線にしました。まっすぐ伸ばすと黒い線を越えるかな？','山脈をまっすぐにする');
  };
  scene[26]=on=>{
    const offset=on?260:0;
    return flat(label(350,47,on?'100年後':'スタート',26,K)+
      path('M40 203V124L91 109L136 86L178 119L225 112V203Z',B,3,L)+label(131,167,'A 固定',23)+
      group(path('M225 203V112L266 96L307 116L340 91L395 109L420 104V203Z',B,3,B)+label(322,167,'B',29,W),`translate(${offset} 0)`)+
      (on?path('M225 86V216',K,2,N,dash)+path('M230 150H474L454 136M474 150L454 164',B,4,N,draw):'')+
      path('M225 221H485',K)+ticks(225,221,260,5,10)+label(225,274,'0 m',21,K)+label(485,274,on?'5 m':'？ m',25),
      on?'年5 cmで動くと、100年間で5 m。Aを基準にしたBのずれを示す模式図です。':'Aから見てBが毎年5 cmずつ右へずれるとします。Bの左端は100年でどこまで進む？','100年進める');
  };
  scene[27]=on=>{
    const x=t=>91+540*(t-4500)/2500;
    return flat(sun(76,86,25)+label(146,50,'太陽の表面　約5,500℃',22,K,'start')+
      path('M141 86H637M141 180H637',G,2)+disk(x(5500),86,11)+
      disk(76,180,35,L,B)+disk(76,180,20)+disk(76,180,9,W)+label(146,151,'核の境目での鉄の融点',22,K,'start')+
      (on?box(x(5500),170,x(6500)-x(5500),20,L,B)+disk(x(6000),180,8)+label(537,153,'約6,000℃',22):
      label(536,165,'？ ℃',28))+
      path('M91 233H631',B)+ticks(91,233,540,5,9)+repeat(6,i=>label(91+108*i,285,(4500+i*500).toLocaleString('en-US')+'℃',20,K)),
      on?'境目の圧力での鉄の融点は約6,000±500℃と推定。幅を考えると太陽表面の約5,500℃に近い値です。':'地球の内核と外核の境目で鉄が溶ける温度を、太陽の表面の温度と同じ目盛りで比べます。','推定の幅を重ねる');
  };
  scene[28]=on=>{
    const stems=[86,198,349,441,617];
    const mushroom=(x,i)=>group(path('M-5 0L-10 -28H10L5 0Z',B,3,L)+path('M-38 -28Q0 -90 38 -28Z',B,3,B),`translate(${x} 105) scale(${[1.12,.72,1.36,.89,1.06][i]})`);
    let hyphae='';
    if(on)for(const x of stems){
      const branch=(a,b,angle,l,n)=>{
        const cx=a+l*Math.cos(angle),cy=b+l*Math.sin(angle);
        hyphae+=path(`M${a} ${b}L${cx} ${cy}`,B,Math.max(2,n),N,draw);
        if(n){branch(cx,cy,angle-.49,l*.66,n-1);branch(cx,cy,angle+.49,l*.66,n-1);}
      };
      branch(x,105,Math.PI/2,47,4);
    }
    return flat(stems.map(mushroom).join('')+box(20,106,680,125,L)+path('M20 105H700',K,3)+hyphae+
      (on?path('M86 152Q143 194 198 152T349 152T441 152T617 152',B,4,N,draw)+label(360,275,'同じ個体の範囲　約9.65 km²',25):
      label(360,178,'地面の下では？',26)),
      on?'米国オレゴン州では同じ菌の個体が約9.65 km²の範囲で見つかりました。菌糸のつながりは模式図です。':'キノコのかさは離れて見えます。土の中に広がった菌糸をたどってみると？','地下の菌糸を見る');
  };
  scene[29]=on=>{
    const ant=path('M-4 -4L-9 -16L-22 -20M1 -4L1 -19L-6 -26M6 -4L17 -15L26 -15M-4 4L-9 16L-22 20M1 4L1 19L-6 26M6 4L17 15L26 15M18 -4L25 -11L34 -12M18 4L25 11L34 12',B,3)+disk(-15,0,11)+disk(1,0,6)+disk(14,0,8);
    return flat((on?repeat(25,i=>group(ant,`translate(${74+(i%5)*62} ${39+Math.floor(i/5)*49}) scale(.77)`))+label(195,285,'1つの印が10万匹',21,K):
      group(ant,'translate(198 145) scale(4.6)'))+label(529,87,on?'人ひとりあたり':'地球全体の推計',23,K)+
      label(529,160,on?'約250万匹':'約2京匹',44)+label(529,218,'人口を80億人と仮定',20,K),
      on?'推定約2京匹を80億人で割ると、ひとりあたり約250万匹です。':'世界にいるアリは約2京匹との推定です。80億人で同じ数ずつ分けると？','ひとり分を数える');
  };
  scene[30]=on=>flat(path('M360 30V271',G,2)+repeat(2,i=>{
    const x=178+364*i;
    return label(x,36,i?'細菌':'ヒトの細胞',24,K)+
      (on?repeat([30,38][i],j=>disk(x-126+j%10*28,78+Math.floor(j/10)*38,10,B))+label(x,264,i?'約38兆個':'約30兆個',28):
       (i?group(box(-45,-28,90,56,L)+disk(-45,0,28,L)+disk(45,0,28,L)+path('M-45 -28H45a28 28 0 0 1 0 56H-45a28 28 0 0 1 0 -56Z',B,3)+path('M-17 6q8 -16 16 0t17 0M70 0q24 -31 46 -11',B,3),`translate(${x} 149) rotate(-30)`):disk(x,149,70,L,B,3)+disk(x-12,136,23)+disk(x+28,181,8)+disk(x-37,175,6)));
    }),on?'1点が1兆個。70 kgの成人男性モデルでは、細菌はヒトの細胞の約1.3倍と推定されました。個人差があります。':'体重70 kgの成人男性を想定した研究で、細菌の数とヒトの細胞の数を比べます。','1兆個ずつ点にする');
  scene[31]=on=>{
    const end=.321*2*Math.PI;
    return flat((on?disk(183,149,123,L)+path(`M183 149V26A123 123 0 0 1 ${183+123*Math.sin(end)} ${149-123*Math.cos(end)}Z`,N,0,B)+
      label(242,117,'Fe',30,W)+label(146,207,'その他',22,K):globe(183,149,123))+
      path('M385 219L420 126H613L648 219Z',B,3,L)+path('M387 123H646',B,6)+
      label(517,83,on?'鉄だけ':'地球全体',24)+label(517,186,on?'約32.1 kg':'100 kg',32,K),
      on?'地球全体の質量の約32.1%が鉄という組成モデルです。100 kgにすると、そのうち約32.1 kgです。':'地球まるごとの重さを100 kgに縮めます。中心の核や、岩の中にある鉄を合わせると？','鉄の分だけ量る');
  };
  scene[32]=on=>{
    const x=on?601:116;
    return flat((on?disk(111,110,64,N,G,3)+path('M189 111H516L499 99M516 111L499 123',B,4,N,draw):'')+
      disk(x,110,64,L,B,3)+disk(x-27,92,14,G)+disk(x+19,144,11,G)+disk(x+31,89,7,G)+
      label(360,70,on?'100年分の増加':'1年分の増加',23,K)+label(360,161,on?'約3.80 m':'約3.8 cm',32)+
      path('M111 201H601',K,2)+repeat(101,i=>path(`M${111+4.9*i} 201v${i%10?9:23}`,B,2))+
      path(`M${x} 181V230`,K,4)+label(111,266,'0',22)+label(360,266,'1目盛りが1年分',21,K)+label(601,266,'100年分',21),
      on?'年平均約3.8 cmのペースが続けば、100年で約3.80 m遠ざかる計算です。月は模式図です。':'月までの距離は年平均で約3.8 cm増えます。増えた分だけを目盛りで追います。','100年分を並べる');
  };
  scene[33]=on=>{
    // The two arrays use the same 10 × 10 indices. One roof tile feeds one bottle.
    const roof=group(repeat(100,i=>box((i%10)*10,Math.floor(i/10)*10,9,9,on||i===90?B:G)), 'matrix(1.57 .69 -1.57 .69 191 60)');
    const wall=path('M34 129V182L191 251L348 182V129L191 198Z',B,2,L)+path('M191 198V251M230 234v-32l31 -14v32M106 178v24l33 14v-24Z',B,3);
    const bottle=(x,y,full)=>group(path('M-3 -9H3V-6L6 -3V9H-6V-3L-3 -6Z',full?B:G,2,full?B:W)+
      (full?path('M-3 -1V5',W,2):''),`translate(${x} ${y})`);
    return flat(wall+roof+path('M34 129L191 60L348 129L191 198Z',B,2)+
      repeat(10,i=>path(`M${75+26*i} ${14+(i%3)*9}l-9 23`,B,3))+
      path('M363 139H406L393 126M406 139L393 152',B,4)+
      repeat(100,i=>bottle(449+i%10*23,34+Math.floor(i/10)*22,on||i===90))+
      label(190,288,'1マス ＝ 1 m²',22,K)+label(554,288,on?'1 L × 100本 ＝ 100 L':'1本 ＝ 1 L',25),
      on?'1 mmの雨で1 m²ごとに1 L。100 m²の屋根からすべて集めると、100 Lになります。':'屋根を真上から見ると、1 m²のマスが100個。1 mmの雨で、青い1マスから1 L集まります。','屋根全体の雨を集める');
  };
  scene[34]=on=>{
    const sub=path('M-46 0A46 26 0 1 0 46 0A46 26 0 1 0 -46 0M-46 0L-66 -15V15Z',B,3,B)+
      disk(16,0,15,W)+disk(16,0,8,L)+path('M-10 -23V-33H1',B,5)+path('M-31 -4h15m-15 8h15',W,2);
    const y=on?168:67;
    return flat(box(23,66,372,220,L)+sea(23,65,12,31)+group(sub,`translate(202 ${y})`)+
      (on?repeat(4,i=>group(path('M202 78V122L192 109M202 122L212 109',B,4),`rotate(${90*i} 202 168) translate(0 ${i%2?-28:0})`)):'')+
      label(548,61,on?'水深 100 m':'海面 0 m',25,K)+label(548,127,on?'約10.9 気圧':'1.0 気圧',35)+
      path('M421 153H678',G)+label(548,201,'空気　1.0 気圧',23,K)+label(548,245,on?'水　約9.9 気圧':'水　0 気圧',23,K),
      on?'水深100 mでは水の分が約9.9気圧。空気を合わせると約10.9気圧です。矢印は押す向きの模式図です。':'海面では空気の重さで1気圧。潜水艇が海の中へ進むと、どの方向から押される？','水深100 mまで潜る');
  };
})();
