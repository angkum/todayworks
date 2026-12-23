// 없는 사진만 임시 이미지로 만든다. 이미 있는 파일은 덮어쓰지 않는다.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { images } from '../src/data/images.ts';

const G = '#1552C4', D = '#0B1D30', S = '#E7EEF9', Y = '#FFCB3D', T = '#46545F', L = '#D3DEEC';
const r = (x, y, w, h, f, q = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
const t = (x, y, s, str, f = D, w = 700, a = 'start') =>
  `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${f}" text-anchor="${a}">${str}</text>`;
const tick = (x, y) => r(x, y, 44, 44, G, 12) + `<path d="M${x + 11} ${y + 23}l8 8 15-17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
const lines = (x, y, ws, gap = 40, h = 16) => ws.map((w, i) => r(x, y + i * gap, w, h, L, 8)).join('');

const paper = (title, body) =>
  r(0, 0, 900, 900, S, 0) + r(90, 80, 720, 820, '#fff', 24) + t(140, 170, 46, title, D, 800) + t(760, 166, 24, '예시 양식', G, 700, 'end') + r(140, 200, 620, 4, G, 0) + body;

const post = (x, y, c) => r(x, y, 190, 236, '#59616C', 8) + r(x, y, 190, 120, c, 8) + r(x + 16, y + 142, 150, 12, '#8A929C', 6) + r(x + 16, y + 168, 120, 9, '#747D88', 5) + r(x + 16, y + 188, 138, 9, '#747D88', 5);
const scene = `<defs>
  <linearGradient id="w" x1="0" x2="1"><stop offset="0" stop-color="#3B4655"/><stop offset=".45" stop-color="#5A6573"/><stop offset="1" stop-color="#465160"/></linearGradient>
  <linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6B6A70"/><stop offset="1" stop-color="#48474F"/></linearGradient>
  <linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#A9B0BA"/><stop offset="1" stop-color="#D9DDE2"/></linearGradient>
  <filter id="b1"><feGaussianBlur stdDeviation="6"/></filter><filter id="b2"><feGaussianBlur stdDeviation="7"/></filter></defs>
  <rect width="1920" height="1080" fill="url(#w)"/>
  <g filter="url(#b2)"><path d="M130 0l24 1080M640 0l10 1080" stroke="#2F3947" stroke-width="7"/><path d="M1500 0h420v70l-420-40z" fill="#A5B2C2"/><path d="M0 1010l1920-60v130H0z" fill="#27303C"/></g>
  <g filter="url(#b1)"><path d="M850-30L1712 40 1808 838 950 996z" fill="url(#s)" stroke="#12161D" stroke-width="22" stroke-linejoin="round"/>
    <g transform="translate(985 150) rotate(-3.2) skewX(5)">${post(0, 0, '#6E7F96')}${post(220, 0, '#7D7466')}${post(440, 0, '#66807A')}${post(0, 270, '#7B6F83')}${post(220, 270, '#64809B')}${post(440, 270, '#85756C')}</g></g>
  <g filter="url(#b1)">
    <path d="M640 1080c-8-150-14-260 6-338 14-52 62-74 116-84l70 0c52 12 84 40 96 92 16 70 18 200 14 330z" fill="url(#t)"/>
    <path d="M862 742c26 8 44 40 58 92l26 62 118-10c16-2 24 22 8 30l-140 44c-24 8-42-2-52-22l-62-124z" fill="#A98774"/>
    <path d="M836 690c44 6 78 40 92 96l12 44-78 32-50-92z" fill="#D3D8DE"/>
    <path d="M746 590h74v72c-18 26-58 26-76 4z" fill="#97755F"/>
    <path d="M722 500c0-62 36-98 88-98 48 0 74 34 74 84l12 36-14 8c0 54-24 88-64 88-54 0-96-50-96-118z" fill="#AD8A76"/>
    <path d="M700 520c-14-88 34-146 112-146 56 0 88 32 86 78-34 4-66 0-92-14 2 30-8 48-26 58l-8 44c-10 36-24 52-34 56-22-18-34-44-38-76z" fill="#14161B"/></g>
  <g filter="url(#b2)"><path d="M1500 1080c-8-96 44-158 126-158 86 0 134 66 124 158z" fill="#11151C"/><path d="M1220 1080c0-58 36-92 88-92 50 0 86 34 86 92z" fill="#1A202A"/></g>`;

// 아래 자료는 모두 가상의 예시라 그림 안에 '예시'라고 적어 둔다
const tag = (x, y) => r(x - 92, y - 34, 92, 46, '#FFE08A', 10) + t(x - 46, y - 3, 24, '예시', '#3D2E00', 700, 'middle');
const chart = (x, y, w, h, v) => {
  const m = Math.max(...v) * 1.1, p = v.map((n, i) => [x + (w * i) / (v.length - 1), y + h - (h * n) / m]);
  return [0, 1, 2, 3].map((i) => r(x, y + (h * i) / 3, w, 2, L, 0)).join('') + `<path d="M${x} ${y + h}L${p.map((q) => q.join(' ')).join('L')}L${x + w} ${y + h}z" fill="${G}" opacity=".14"/><polyline points="${p.map((q) => q.join()).join(' ')}" fill="none" stroke="${G}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>` + p.map((q) => `<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="#fff" stroke="${G}" stroke-width="5"/>`).join('');
};
const panel = (title, body) => r(0, 0, 1056, 516, '#fff', 0) + t(52, 82, 38, title, D, 800) + tag(1010, 82) + body;
const chat = (w, h, who, msgs, s = 34) => {
  let y = 190;
  return r(0, 0, w, h, '#DCE6F3', 0) + r(0, 0, w, 116, '#fff', 0) + t(48, 74, 38, who, D, 800) + tag(w - 40, 76) + msgs.map(([me, ...ls]) => {
    const bw = Math.max(...ls.map((l) => l.length)) * s * 0.93 + 56, bh = ls.length * s * 1.5 + 38, x = me ? w - bw - 40 : 40, top = y;
    y += bh + 30;
    return r(x, top, bw, bh, me ? '#BBD2FA' : '#fff', 24) + ls.map((l, i) => t(x + 28, top + 22 + s * (1.02 + i * 1.5), s, l, D, 500)).join('');
  }).join('');
};

const art = {
  'a-1': scene,
  'd-1': r(0, 0, 1000, 1450, S, 0) + r(50, 50, 900, 1400, '#fff', 24) + t(110, 150, 52, '6개월 결과 보고', D, 800) + tag(890, 146) + t(110, 205, 28, '카페, 블로그 월 방문자', T, 500) +
    [['시작', '900명'], ['지금', '4,200명']].map(([k, v], i) => r(110 + i * 400, 250, 380, 150, i ? G : S, 18) + t(142 + i * 400, 304, 28, k, i ? '#fff' : T, 600) + t(142 + i * 400, 366, 48, v, i ? '#fff' : D, 800)).join('') +
    chart(120, 470, 760, 330, [900, 1300, 1900, 2600, 3400, 4200]) + t(110, 900, 36, '방문이 많았던 글', D, 800) +
    ['○○동 조용한 카페, 콘센트 자리 정리', '비 오는 날 가기 좋은 디저트 카페', '○○역에서 걸어서 5분, 주차 안내'].map((s, i) => r(110, 930 + i * 96, 780, 80, S, 14) + t(140, 981 + i * 96, 30, s, D, 600)).join('') +
    t(110, 1290, 36, '다음 달에 할 일', D, 800) + ['메뉴 소개 글 2편 새로 쓰기', '오래된 글 3편 정보 고치기'].map((s, i) => t(110, 1345 + i * 50, 30, `${i + 1}. ${s}`, T, 500)).join(''),
  'e-1': panel('월 방문자 변화', chart(70, 150, 916, 290, [900, 1300, 1900, 2600, 3400, 4200])),
  'e-2': panel('손님이 검색한 말', [['○○동 카페 추천', 92], ['○○역 디저트', 74], ['조용한 카페', 58], ['주차되는 카페', 41]].map(([s, v], i) => t(52, 172 + i * 84, 32, s, D, 600) + r(400, 146 + i * 84, 600, 30, S, 15) + r(400, 146 + i * 84, v * 6, 30, G, 15)).join('')),
  'e-3': panel('검색에 보이는 글', [0, 1, 2].map((i) => r(52, 124 + i * 122, 952, 104, i ? S : '#DCE8FD', 16) + r(72, 142 + i * 122, 68, 68, i ? L : G, 12) + t(166, 172 + i * 122, 30, ['○○동 조용한 카페, 콘센트 자리 정리', '비 오는 날 가기 좋은 디저트 카페', '○○역에서 걸어서 5분, 주차 안내'][i], D, 700) + r(166, 190 + i * 122, 520, 12, '#C2CFDF', 6)).join('')),
  'e-4': panel('월 문의 건수', [3, 4, 6, 9, 11, 14].map((v, i) => r(80 + i * 156, 430 - v * 19, 100, v * 19, i === 5 ? G : '#A9C4F3', 10) + t(130 + i * 156, 416 - v * 19, 28, `${v}건`, D, 700, 'middle') + t(130 + i * 156, 474, 26, `${i + 1}개월`, T, 500, 'middle')).join('')),
  'f-1': chat(1116, 836, '카페 사장님', [[0, '대표님 오늘 오신 손님이', '블로그 보고 오셨대요!'], [1, '정말 반가운 소식이네요.', '어떤 글을 보셨는지 여쭤보셨나요?'], [0, '콘센트 자리 정리한 글이요.', '그거 대표님이 쓰자고 하신 거잖아요.']], 38),
  'f-2': chat(1116, 836, '인테리어 사장님', [[0, '이번 달 견적 문의가', '벌써 열 건 넘었습니다.'], [1, '시공 과정 글에서 많이 들어왔어요.', '다음 달에는 비용 글을 써 볼게요.'], [0, '보고서가 쉬워서', '저도 이제 뭐가 뭔지 알겠어요.']], 38),
  'g-1': chat(900, 900, '영어 학원 원장님', [[0, '학부모님이 상담 오셔서', '글 다 읽고 왔다고 하세요.'], [1, '질문에 답한 글이', '효과가 있었네요.'], [0, '상담이 훨씬 편해졌어요.']], 40),
  'g-2': chat(900, 900, '펜션 사장님', [[0, '평일인데 문의가 왔어요!'], [1, '지난주에 올린', '평일 여행 글 덕분입니다.'], [0, '비수기 걱정했는데', '다행입니다.']], 40),
  'g-3': chat(900, 900, '꽃집 사장님', [[0, '제가 한 말이 그대로', '제목이 됐네요.'], [1, '손님이 제일 많이', '묻는 말이었어요.'], [0, '우리 가게 글 같아서', '좋아요.']], 40),
  'g-4': chat(900, 900, '정비소 사장님', [[0, '전화로 물어보면', '바로 답해 주셔서 좋아요.'], [1, '제가 직접 관리하니까요.', '언제든 편하게 주세요.'], [0, '담당자 안 바뀌는 게', '제일 큽니다.']], 40),
  'j-1': `<defs><linearGradient id="jb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#DCE7F8"/><stop offset="1" stop-color="#9FBBE8"/></linearGradient></defs><rect width="900" height="1125" fill="url(#jb)"/>
    <path d="M120 1125c6-210 70-300 210-338l120-36 120 36c140 38 204 128 210 338z" fill="#16335F"/><path d="M372 760l78 120 78-120-20-60H392z" fill="#fff"/><path d="M372 760l78 120-66 60-54-150zM528 760l-78 120 66 60 54-150z" fill="#0F2546"/>
    <path d="M386 640h128v104c-34 48-94 48-128 0z" fill="#D9A98C"/><ellipse cx="450" cy="520" rx="134" ry="164" fill="#EABFA2"/>
    <path d="M308 530c-22-150 44-226 150-226 104 0 156 78 134 222-10-66-34-104-64-122-70 22-140 18-178-2-24 26-38 66-42 128z" fill="#1B1D24"/>
    <path d="M376 508q20-14 40 0M484 508q20-14 40 0" fill="none" stroke="#1B1D24" stroke-width="8" stroke-linecap="round"/><circle cx="396" cy="534" r="9" fill="#1B1D24"/><circle cx="504" cy="534" r="9" fill="#1B1D24"/><path d="M450 540l-10 44h18" fill="none" stroke="#C48F72" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M404 618q46 36 92 0" fill="none" stroke="#A85B4B" stroke-width="8" stroke-linecap="round"/>` + r(300, 1040, 300, 52, '#FFE08A', 12) + t(450, 1076, 26, '예시 그림', '#3D2E00', 700, 'middle'),
  'c-1': paper('주제 기획표', ['손님이 묻는 말', '글 주제', '쓰는 이유', '올리는 날'].map((s, i) =>
    t(140, 290 + i * 148, 30, s, G) + lines(140, 316 + i * 148, [620, [420, 520, 360, 240][i]], 34)).join('')),
  'c-2': paper('원고 검수표', ['사실과 다른 내용이 없는가', '과장된 표현이 없는가', '손님의 질문에 답하는가', '사진과 글이 맞는가', '연락 방법이 보이는가'].map((s, i) =>
    tick(140, 258 + i * 112) + t(210, 292 + i * 112, 34, s) + r(140, 332 + i * 112, 620, 2, L, 0)).join('')),
  'c-3': paper('월간 보고서', ['이번 달에 한 일', '달라진 점', '다음 달에 할 일'].map((s, i) =>
    r(140, 250 + i * 196, 620, 172, i === 2 ? '#FFF5D6' : S, 18) + t(172, 306 + i * 196, 34, s) + r(172, 336 + i * 196, 520, 16, '#fff', 8) + r(172, 372 + i * 196, 380, 16, '#fff', 8)).join('')),
  'o-1': r(340, 110, 680, 800, '#fff', 32) + t(400, 220, 54, '상담 신청서', D, 800) +
    ['이름', '연락처', '업종과 지역'].map((s, i) => t(400, 310 + i * 145, 32, s, T) + r(400, 328 + i * 145, 560, 76, S, 16)).join('') + r(400, 770, 560, 92, G, 20) + t(680, 830, 38, '상담 신청하기', '#fff', 800, 'middle'),
  'o-2': r(180, 170, 1000, 130, '#fff', 65) + t(250, 252, 44, '우리 동네에서 손님이 찾는 말', D) + `<g fill="none" stroke="${G}" stroke-width="12" stroke-linecap="round"><circle cx="1090" cy="230" r="26"/><path d="M1110 250l22 22"/></g>` +
    [0, 1, 2].map((i) => r(180, 350 + i * 190, 1000, 160, '#fff', 24) + r(210, 380 + i * 190, 100, 100, i ? S : Y, 18) + lines(350, 396 + i * 190, [620 - i * 90, 760, ], 44, 20)).join(''),
  'o-3': [['손님의 질문', '#fff', 170, 180], ['우리 가게의 답', '#fff', 700, 180], ['이번 달 주제', '#fff', 170, 540], ['먼저 쓸 글', Y, 700, 540]].map(([s, c, x, y]) =>
    r(x, y, 490, 320, c, 28) + t(x + 44, y + 86, 42, s, D, 800) + ['', '', ''].map((_, i) => r(x + 44, y + 130 + i * 48, [400, 330, 250][i], 18, c === Y ? '#E9B21C' : L, 9)).join('')).join(''),
  'o-4': r(230, 100, 900, 830, '#fff', 32) + r(230, 100, 900, 96, G, 32) + r(230, 160, 900, 36, G, 0) + t(280, 164, 38, '오늘의 글', '#fff', 800) + t(1080, 164, 32, '발행', Y, 800, 'end') +
    t(290, 290, 46, '손님이 가장 많이 묻는 것부터', D, 800) + lines(290, 336, [780, 700], 42, 18) + r(290, 440, 780, 260, S, 20) + `<circle cx="420" cy="560" r="52" fill="${Y}"/><path d="M290 680l210-120 150 90 170-140 250 170v20H290z" fill="${G}"/>` + lines(290, 750, [780, 720, 520], 46, 18),
  'o-5': r(180, 140, 1000, 740, '#fff', 32) + t(240, 250, 54, '이번 달 보고', D, 800) + ['한 일', '달라진 점', '다음에 바꿀 것'].map((s, i) =>
    r(240, 310 + i * 178, 880, 150, i === 2 ? '#FFF5D6' : S, 20) + tick(276, 363 + i * 178) + t(350, 398 + i * 178, 40, s) + r(680, 366 + i * 178, 390, 16, '#fff', 8) + r(680, 402 + i * 178, 280, 16, '#fff', 8)).join(''),
};

const blank = ({ w, h, what }, key) => {
  const s = Math.min(w, h) / 14;
  return r(0, 0, w, h, '#E4EAF1', 0) + t(w / 2, h / 2 - s, s * 0.8, `사진 자리 ${key}`, '#40505F', 700, 'middle') + t(w / 2, h / 2 + s * 0.4, s * 0.72, what, '#40505F', 400, 'middle') + t(w / 2, h / 2 + s * 1.6, s * 0.72, `${w} × ${h}px`, '#40505F', 400, 'middle');
};

const MANIFEST = new URL('./placeholders.json', import.meta.url);
const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
for (const [key, slot] of Object.entries(images)) {
  const file = new URL(`../public/img/${key}.jpg`, import.meta.url);
  if (existsSync(file)) continue;
  const bg = key[0] === 'o' ? r(0, 0, slot.w, slot.h, S, 0) : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${slot.w}" height="${slot.h}" font-family="Pretendard, Malgun Gothic, sans-serif">${bg}${art[key] ?? blank(slot, key)}</svg>`;
  const buf = await sharp(Buffer.from(svg)).jpeg({ quality: 90, chromaSubsampling: '4:4:4' }).toBuffer();
  writeFileSync(file, buf);
  manifest[key] = createHash('sha1').update(buf).digest('hex');
  console.log('만듦', key);
}
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1));
