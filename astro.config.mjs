import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

// 브라우저는 더블클릭해 연 파일(file://)에서 /로 시작하는 주소와 외부 모듈 스크립트를 읽지 못한다.
// 그래서 완성된 파일의 주소를 상대 주소로 바꾸고 스크립트를 HTML 안에 넣는다. 웹 서버에서도 똑같이 동작한다.
const openByDoubleClick = {
  name: 'open-by-double-click',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      for (const path of (await readdir(root, { recursive: true })).map((p) => p.replaceAll('\\', '/'))) {
        if (!/\.(html|css)$/.test(path)) continue;
        const up = '../'.repeat(path.split('/').length - 1) || './';
        let text = await readFile(root + path, 'utf8');
        if (path.endsWith('.css')) text = text.replace(/url\((["']?)\/(?!\/)/g, `url($1${up}`);
        else {
          for (const [tag, src] of text.matchAll(/<script type="module" src="\/([^"]+)"><\/script>/g)) {
            const js = await readFile(root + src, 'utf8');
            if (/<\/script|\bimport\s*["'({*]|\bfrom\s*["']/.test(js)) throw new Error(`HTML 안에 넣을 수 없는 스크립트: ${src}`);
            text = text.replace(tag, () => `<script type="module">${js}</script>`);
          }
          text = text.replace(/(\s(?:href|src|data-zoom|data-logo)=")\/(?!\/)([^"]*)"/g, (_, attr, to) => `${attr}${up}${to === '' || to.endsWith('/') ? to + 'index.html' : to}"`);
        }
        await writeFile(root + path, text);
      }
    },
  },
};

export default defineConfig({ devToolbar: { enabled: false }, integrations: [openByDoubleClick] });
