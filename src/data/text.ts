import * as data from './site';

// {{항목|예시}}는 예시로 보여주고, 예시가 없는 {{항목}}은 눈에 띄는 표시로 바꾼다. site.ts의 문구에만 쓴다.
const TOKEN = /\{\{([^|}]+)(?:\|([^}]*))?\}\}/g;
export const plain = (s: string) => s.replace(TOKEN, (_, name, sample) => sample ?? `{{${name}}}`);
export const rich = (s: string) =>
  s.replace(TOKEN, (_, name, sample) => sample ?? `<mark class="todo">{{${name}}}</mark>`).replace(/\n/g, '<br>');
// 제목의 둘째 줄은 색을 달리한다
export const titled = (s: string, cls: string) => {
  const [a, ...b] = s.split('\n');
  return b.length ? `${rich(a)}<br><span class="${cls}">${rich(b.join('\n'))}</span>` : rich(a);
};
export const filled = (s: string) => !s.includes('{{');
// 예시가 하나라도 남아 있으면 검토용 시안이다
export const draft = !filled(JSON.stringify(data));
