const toDataUri = (width: number, height: number, body: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}' viewBox='0 0 ${width} ${height}'>${body}</svg>`)}`;

const pine = (x: number, y: number, size: number, fill: string) =>
  `<path fill='${fill}' d='M${x} ${y - size}l${size * 0.2} ${size * 0.36}h-${size * 0.08}l${size * 0.18} ${size * 0.3}h-${size * 0.1}l${size * 0.16} ${size * 0.34}h-${size * 0.72}l${size * 0.16}-${size * 0.34}h-${size * 0.1}l${size * 0.18}-${size * 0.3}h-${size * 0.08}z'/>`;

export const CABIN = toDataUri(800, 500, `
  <defs>
    <linearGradient id='sky' x2='0' y2='1'><stop stop-color='#2f4a75'/><stop offset='.55' stop-color='#c77f86'/><stop offset='.8' stop-color='#f6c08d'/></linearGradient>
    <linearGradient id='snow' x2='0' y2='1'><stop stop-color='#f3e6e4'/><stop offset='1' stop-color='#b9c4dc'/></linearGradient>
    <radialGradient id='glow'><stop stop-color='#ffd98a' stop-opacity='.75'/><stop offset='1' stop-color='#ffd98a' stop-opacity='0'/></radialGradient>
  </defs>
  <rect width='800' height='500' fill='url(#sky)'/>
  <circle cx='610' cy='236' r='34' fill='#ffe3b0'/>
  <path d='M0 300 130 170 210 246 330 120 470 280 560 212 690 312 800 240V500H0Z' fill='#6d6f97'/>
  <path d='M330 120 382 180 350 172 330 192 306 170 282 170Z M130 170 164 203 138 200 120 212 104 196Z' fill='#e9d5dc'/>
  <path d='M0 352C160 290 300 330 430 322S680 300 800 340V500H0Z' fill='#454f74'/>
  ${[30, 78, 122, 176, 640, 690, 738, 786].map((x, index) => pine(x, 372 + (index % 3) * 8, 118 + (index % 4) * 16, '#2b3957')).join('')}
  <path d='M0 392C180 342 380 366 520 372S720 376 800 362V500H0Z' fill='url(#snow)'/>
  <ellipse cx='408' cy='394' rx='210' ry='64' fill='url(#glow)'/>
  <path d='M408 214 520 396H296Z' fill='#5a3a34'/><path d='M408 246 494 396H322Z' fill='#7b4d40'/>
  <path d='M408 204 536 404H512L408 240 304 404H280Z' fill='#f7f0f2'/>
  <path d='M408 276 440 330H376Z' fill='#ffd27a'/><path d='M352 344h42v36h-42z' fill='#ffd27a'/><path d='M414 340h36v56h-36z' fill='#3c2826'/>
  <path d='M373 344v36M352 362h42M408 276v54' stroke='#7b4d40' stroke-width='4'/>
  <path d='M462 226h20v52l-20-32z' fill='#5a3a34'/><path d='M459 220h26v9h-26z' fill='#f7f0f2'/>
  <path d='M474 208c-12-18 14-24 2-44s10-24 4-40' fill='none' stroke='#fff' stroke-opacity='.45' stroke-width='9' stroke-linecap='round'/>
  ${pine(236, 432, 150, '#1f2c47')}${pine(588, 424, 132, '#1f2c47')}${pine(180, 450, 104, '#263555')}
  <path d='M432 396C440 430 380 450 404 500H470C440 452 470 430 450 396Z' fill='#dfe3ee'/>
`);

export const SOUP = toDataUri(800, 320, `
  <rect width='800' height='320' fill='#2f4a45'/>
  <path d='M0 0H250L150 320H0Z' fill='#e8dcc6'/><path d='M40 0 0 128M120 0 20 320M200 0 100 320' stroke='#cf7f55' stroke-width='6' opacity='.55'/>
  <circle cx='400' cy='172' r='142' fill='#1e322f' opacity='.45'/>
  <circle cx='400' cy='160' r='140' fill='#f5efe4'/><circle cx='400' cy='160' r='118' fill='#dfd3bf'/><circle cx='400' cy='160' r='112' fill='#e8893a'/>
  <path d='M322 150c20-58 122-64 146-12 20 46-46 78-86 58-36-18-18-62 20-58 28 4 26 34 6 36' fill='none' stroke='#fbeedb' stroke-width='11' stroke-linecap='round'/>
  <g fill='#6f8f3f'><ellipse cx='352' cy='216' rx='8' ry='4' transform='rotate(30 352 216)'/><ellipse cx='446' cy='214' rx='8' ry='4' transform='rotate(-40 446 214)'/><ellipse cx='424' cy='98' rx='8' ry='4'/><ellipse cx='330' cy='106' rx='8' ry='4' transform='rotate(-50 330 106)'/><ellipse cx='480' cy='176' rx='8' ry='4' transform='rotate(70 480 176)'/></g>
  <path d='M396 160c-6-26 14-40 34-40 0 24-12 40-34 40Zm-4 4c-22 8-36-2-42-18 20-6 36 0 42 18Z' fill='#3f7a48'/>
  <path d='M610 40c22 0 34 24 34 50 0 22-10 36-22 42v150c0 16-24 16-24 0V132c-12-6-22-20-22-42 0-26 12-50 34-50Z' fill='#d9dee0'/>
  <g fill='#d9793a'><path d='M700 210c40-22 90 6 88 52s-60 60-100 40-32-70 12-92Z'/></g><path d='M722 214c-14 28-14 60 4 92M752 216c14 26 12 60-6 88' stroke='#b85f27' stroke-width='6' fill='none'/>
`);

export const COVERS = {
  lanterns: toDataUri(300, 300, `<rect width='300' height='300' fill='#1d2547'/><circle cx='150' cy='300' r='190' fill='#3b3a78'/><circle cx='150' cy='300' r='140' fill='#7a4a8c'/><circle cx='150' cy='300' r='90' fill='#e2725b'/><circle cx='150' cy='300' r='44' fill='#ffc46b'/>
    <g fill='#ffc46b'><rect x='62' y='62' width='30' height='40' rx='13'/><rect x='136' y='34' width='26' height='34' rx='11'/><rect x='212' y='78' width='32' height='42' rx='14'/></g><path d='M77 0v62M149 0v34M228 0v78' stroke='#ffc46b' stroke-width='2'/>`),
  harbour: toDataUri(300, 300, `<rect width='300' height='300' fill='#f0dfc4'/><circle cx='206' cy='100' r='46' fill='#e4572e'/><path d='M0 170h300v130H0z' fill='#17616b'/><path d='M0 200q38-20 75 0t75 0 75 0 75 0v20q-38 20-75 0t-75 0-75 0-75 0zM0 250q38-20 75 0t75 0 75 0 75 0v20q-38 20-75 0t-75 0-75 0-75 0z' fill='#4fa3a5'/><path d='M96 60v104H34zM106 84v80h50z' fill='#17323a'/><path d='M28 174h138l-20 26H50z' fill='#17323a'/>`),
  static: toDataUri(300, 300, `<rect width='300' height='300' fill='#e8b4a0'/><g fill='#2d2a32'><rect x='30' y='120' width='22' height='60'/><rect x='66' y='84' width='22' height='132'/><rect x='102' y='50' width='22' height='200'/><rect x='138' y='100' width='22' height='100'/><rect x='174' y='30' width='22' height='240'/><rect x='210' y='92' width='22' height='116'/><rect x='246' y='130' width='22' height='40'/></g><circle cx='185' cy='150' r='54' fill='#f7f3ee' fill-opacity='.85'/>`),
};

interface PortraitLook {
  background: string;
  skin: string;
  hair: string;
  shirt: string;
  cut: 'short' | 'long' | 'bun' | 'beard';
}

const FRINGE = 'M30 40c-1-15 7-23 18-23s19 8 18 23c-6-2-11-6-14-11-4 6-12 10-22 11Z';
const CROP = 'M30 39c-3-17 7-25 19-25 11 0 20 8 17 25-2-6-4-9-7-12-7 3-16 3-23 1-3 3-5 6-6 11Z';

const portrait = ({ background, skin, hair, shirt, cut }: PortraitLook) => toDataUri(96, 96, `
  <rect width='96' height='96' fill='${background}'/>
  ${cut === 'long' ? `<path fill='${hair}' d='M25 74c-3-14 0-28 2-39 2-13 10-21 21-21s19 8 21 21c2 11 5 25 2 39Z'/>` : ''}
  ${cut === 'bun' ? `<circle cx='48' cy='13' r='9' fill='${hair}'/>` : ''}
  <path fill='${shirt}' d='M10 96c1-20 17-28 38-28s37 8 38 28Z'/>
  <path fill='${skin}' d='M40 52h16v16a8 8 0 0 1-16 0Z'/><path fill='#000' fill-opacity='.12' d='M40 56h16v5c-5 4-11 4-16 0Z'/>
  <ellipse cx='48' cy='39' rx='17' ry='20' fill='${skin}'/>
  ${cut === 'beard' ? `<path fill='${hair}' d='M31 40c0 13 7 21 17 21s17-8 17-21c-3 5-8 6-17 6s-14-1-17-6Z'/><path d='M43 51q5 3 10 0' stroke='${skin}' stroke-width='2' fill='none' stroke-linecap='round'/>` : `<path d='M43 49q5 4 10 0' stroke='#6b3b32' stroke-width='2' fill='none' stroke-linecap='round'/>`}
  <g fill='#33262a'><circle cx='41.500' cy='40' r='1.700'/><circle cx='54.500' cy='40' r='1.700'/></g>
  <path fill='${hair}' d='${cut === 'short' || cut === 'beard' ? CROP : FRINGE}'/>
`);

export const PORTRAITS = {
  tereza: portrait({ background: '#f4d6c6', skin: '#f0c0a0', hair: '#6d3322', shirt: '#24525c', cut: 'long' }),
  marek: portrait({ background: '#cfe0e6', skin: '#e8b48f', hair: '#3a2a25', shirt: '#b5523b', cut: 'beard' }),
  amina: portrait({ background: '#f2dfae', skin: '#8f5a3f', hair: '#231a1c', shirt: '#4b5fa8', cut: 'bun' }),
  viktor: portrait({ background: '#d8e4cf', skin: '#f2c9ae', hair: '#c08a45', shirt: '#33413b', cut: 'short' }),
};
