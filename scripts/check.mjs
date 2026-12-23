// 공개 전에 남은 일을 보여준다: 빈 정보, 임시 사진, 폼 전송 주소, 도메인
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import * as data from '../src/data/site.ts';
import { images } from '../src/data/images.ts';

const todo = new Set([...JSON.stringify(data).matchAll(/\{\{(.+?)\}\}/g)].map((m) => m[1].split('|')[0]));
const made = JSON.parse(readFileSync(new URL('./placeholders.json', import.meta.url), 'utf8'));
const temp = [], missing = [];
for (const key of Object.keys(images)) {
  const file = new URL(`../public/img/${key}.jpg`, import.meta.url);
  if (!existsSync(file)) missing.push(key);
  else if (createHash('sha1').update(readFileSync(file)).digest('hex') === made[key]) temp.push(key);
}
const show = (name, list) => console.log(`\n${name}: ${list.length}개${list.length ? '\n  ' + list.join(', ') : ''}`);
show('채울 정보', [...todo]);
show('임시 사진', temp);
show('없는 사진', missing);
console.log(`\n폼 전송 주소: ${data.site.formEndpoint || '비어 있음 (신청이 전송되지 않습니다)'}`);
console.log(`도메인: ${data.site.url || '비어 있음 (공유 이미지가 꺼져 있습니다)'}`);
