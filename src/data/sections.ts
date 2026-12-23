import { pains, services, strength, results, reviews, about, rules, process, price, fit, faq, contact } from './site';

// 순서를 바꾸거나 on을 false로 하면 화면, 메뉴, 하단 탭, 배경색이 함께 바뀝니다.
// fixed가 있는 섹션은 고유 배경을 쓰고, 나머지는 흰색과 연한 색을 번갈아 씁니다.
const list = [
  { id: 's01', menu: '', on: true, fixed: 'deep' },
  { id: 's02', menu: pains.menu, on: true, fixed: 'main' },
  { id: 's03', menu: services.menu, on: true },
  { id: 's05', menu: strength.menu, on: true },
  { id: 's06', menu: results.menu, on: true, band: true },
  { id: 's08', menu: reviews.menu, on: true },
  { id: 's10', menu: about.menu, on: true },
  { id: 's12', menu: rules.menu, on: true, fixed: 'deep' },
  { id: 's13', menu: process.menu, on: true },
  { id: 's14', menu: price.menu, on: true, band: true },
  { id: 's15', menu: fit.menu, on: true },
  { id: 's18', menu: faq.menu, on: true },
  { id: 's19', menu: contact.menu, on: true, fixed: 'contact' },
] satisfies { id: string; menu: string; on: boolean; fixed?: string; band?: boolean }[];

let n = 0;
export const sections = list
  .filter((s) => s.on)
  .map((s) => ({ ...s, band: 'band' in s, bg: 'fixed' in s ? s.fixed : n++ % 2 ? 'tint' : 'white' }));

export const menu = sections.filter((s) => s.menu).map((s) => ({ id: s.id, label: s.menu }));
export const pick = (...ids: string[]) => ids.flatMap((id) => menu.filter((m) => m.id === id));
