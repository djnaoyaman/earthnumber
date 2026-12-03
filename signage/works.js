import {rainArt,waterArt,moonArt} from './artwork.js';

/*
 * Move to "approved" only after external-source checks, visual and interaction
 * review, and the corresponding public exhibit. See tools/approve.mjs.
 */
export const works = Object.freeze([
  {
    id: 'rain', number: '33 / RAINFALL', label: '雨', title: '屋根に降った雨、ぜんぶで何L？',
    status: 'approved', amount: '100', unit: 'L', qualifier: '集めた水',
    caption: '屋根 100 m² に、深さ 1 mm の雨。',
    context: '青い1マスは 1 m²、集まる水は 1 L。雨を全部集めた場合です。出典：気象庁。',
    anchor: '../discoveries.html#rain-volume',
    render: () => rainArt,
  },
  {
    id: 'water', number: '07 / WATER', label: '水', title: '地球の水を、球にしたら。',
    status: 'approved', amount: '272.8', unit: 'km', qualifier: '液体の淡水の球の直径',
    caption: '海や氷も含めたすべての水、液体の淡水、湖と川だけの淡水を比べます。',
    context: '地球と水の三球は同じ縮尺。破線は球の位置を示す印です。出典：USGS。',
    anchor: '../index.html#water',
    render: () => waterArt,
  },
  {
    id: 'moon', number: '32 / EARTH & MOON', label: '月', title: '月は、どれだけ遠ざかる？',
    status: 'approved', amount: '3.80', unit: 'm', qualifier: '100年で増えるきょり',
    caption: '今と同じ速さで、1 年に約 3.8 cm ずつ遠ざかる場合。',
    context: '月の絵は模式図。ものさしは、地球と月のきょりが「増える分」だけを示します。出典：NASA。',
    anchor: '../discoveries.html#moon-recession',
    render: () => moonArt,
  },
]);
