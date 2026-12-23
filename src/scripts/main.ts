const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);
// 움직임은 누구에게나 재생하고, 맨 아래의 버튼으로 끌 수 있다 (선택은 기억된다)
const calm = () => document.documentElement.classList.contains('calm');

// 움직임 끄기, 켜기
const root = document.documentElement, motion = $<HTMLButtonElement>('.motion-btn')!, video = $<HTMLVideoElement>('.scene video');
const applyMotion = () => {
  motion.textContent = calm() ? motion.dataset.play! : motion.dataset.pause!;
  if (calm()) video?.pause();
  else video?.play().catch(() => {});
};
motion.addEventListener('click', () => {
  root.classList.toggle('calm');
  try { localStorage.motion = calm() ? 'off' : 'on'; } catch { /* 저장이 막혀 있으면 이번 방문에만 적용된다 */ }
  applyMotion();
});
applyMotion();

// 메뉴 색, 떠 있는 신청 바
const nav = $('#nav')!, float = $('#float'), form = $<HTMLFormElement>('#form'), apply = $('#s19');
const onScroll = () => {
  nav.classList.toggle('solid', scrollY > 60);
  float?.classList.toggle('off', scrollY < innerHeight * 0.7 || (!!apply && apply.getBoundingClientRect().top < innerHeight));
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 단어 바뀌는 줄
const word = $('#word');
if (word) {
  const words = word.dataset.words!.split('|');
  let i = 0, n = words[0].length, back = true;
  const type = () => {
    if (calm()) return void setTimeout(type, 500);
    n += back ? -1 : 1;
    if (n < 0) { n = 0; back = false; i = (i + 1) % words.length; }
    word.textContent = words[i].slice(0, n) || '\u200b';
    const full = !back && n === words[i].length;
    if (full) back = true;
    setTimeout(type, full ? 1700 : back ? 55 : 120);
  };
  setTimeout(type, 1700);
}

// 숫자가 올라간다. 아직 비어 있는 {{항목}}은 건너뛴다
for (const el of document.querySelectorAll<HTMLElement>('.count')) {
  const text = el.textContent!, end = Number(text.replace(/,/g, ''));
  if (calm() || !text || Number.isNaN(end)) continue;
  const t0 = performance.now();
  const up = (t: number) => {
    const k = Math.min(1, Math.max(0, (t - t0) / 1400));
    el.textContent = k < 1 ? Math.round(end * (1 - (1 - k) ** 3)).toLocaleString('ko-KR') : text;
    if (k < 1) requestAnimationFrame(up);
  };
  requestAnimationFrame(up);
}

// 스크롤하면 제목과 카드가 차례로 올라온다
const rise = new IntersectionObserver(
  (es) => {
    for (const e of es) if (e.isIntersecting) { e.target.classList.add('in-view'); rise.unobserve(e.target); }
  },
  { rootMargin: '0px 0px -8% 0px' },
);
for (const el of document.querySelectorAll<HTMLElement>('.head, .sub, .grid > *, .proof > *, .rules > *, .fit > *, .faq > *, .compare, .portrait, .s10 .body, .career, .svc, .info, .form, .band .in')) {
  el.classList.add('rise');
  el.style.setProperty('--d', `${el.matches('.grid > *, .proof > *, .rules > *, .fit > *') ? ([...el.parentElement!.children].indexOf(el) % 4) * 0.11 : 0}s`);
  rise.observe(el);
}

// 서랍, 크게 보기
const drawer = $<HTMLDialogElement>('#drawer')!, box = $<HTMLDialogElement>('#lightbox')!;
$('#burger')!.addEventListener('click', () => drawer.showModal());
for (const d of [drawer, box])
  d.addEventListener('click', (e) => {
    const t = e.target as Element;
    if (t === d || t.closest('[data-close], a')) d.close();
  });
document.addEventListener('click', (e) => {
  const z = (e.target as Element).closest<HTMLElement>('[data-zoom]');
  if (!z) return;
  const img = box.querySelector('img')!;
  img.src = z.dataset.zoom!;
  img.alt = z.querySelector('img')!.alt;
  box.showModal();
});

// 카드 뒤집기: 안 보이는 면은 키보드와 화면낭독기에서도 빠진다
for (const card of document.querySelectorAll('.flip')) {
  const faces = [...card.querySelectorAll<HTMLElement>('.face')];
  faces[1].inert = true;
  faces.forEach((face, i) =>
    face.querySelector('button')!.addEventListener('click', () => {
      card.classList.toggle('on', i === 0);
      faces[i].inert = true;
      faces[1 - i].inert = false;
      faces[1 - i].querySelector('button')!.focus({ preventScroll: true });
    }),
  );
}

// 흐르는 띠: 올리거나 만지면 멈추고, 손으로 넘길 수 있다
{
  for (const el of document.querySelectorAll<HTMLElement>('.flow')) {
    const ul = el.querySelector('ul')!;
    const one = ul.scrollWidth - 18;
    const items = [...ul.children];
    for (let filled = 0; filled < innerWidth + one; filled += one)
      for (const li of items) {
        const c = li.cloneNode(true) as HTMLElement;
        c.setAttribute('aria-hidden', 'true');
        c.querySelectorAll('button').forEach((b) => (b.tabIndex = -1));
        ul.append(c);
      }
    let pos = 0, hold = false, seen = false;
    const stop = () => (hold = true), go = () => ((hold = false), (pos = el.scrollLeft));
    el.addEventListener('pointerenter', stop);
    el.addEventListener('pointerleave', go);
    el.addEventListener('focusin', stop);
    el.addEventListener('focusout', go);
    const tick = () => {
      if (!seen) return;
      if (!hold && !calm()) el.scrollLeft = pos = (pos + 0.5) % one;
      requestAnimationFrame(tick);
    };
    new IntersectionObserver(([e]) => {
      const was = seen;
      seen = e.isIntersecting;
      if (seen && !was) tick();
    }).observe(el);
  }
}

// 진행 과정: 화면 가운데에 온 단계의 그림을 보여준다
const steps = [...document.querySelectorAll('.step')];
const pics = document.querySelectorAll('.stage-pics img');
const io = new IntersectionObserver(
  (es) => {
    for (const e of es) {
      if (!e.isIntersecting) continue;
      const n = steps.indexOf(e.target);
      pics.forEach((p, i) => p.classList.toggle('on', i === n));
      $('.stage-n')!.textContent = `${n + 1} / ${steps.length}`;
      $('.stage-bar i')!.style.transform = `scaleX(${(n + 1) / steps.length})`;
    }
  },
  { rootMargin: '-45% 0px -45% 0px' },
);
steps.forEach((s) => io.observe(s));

// 신청 폼: 서버가 성공이라고 답했을 때만 완료 화면을 보인다
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = form.querySelector('button')!, label = btn.textContent, fail = $('#fail')!, done = $('#done')!;
  fail.hidden = true;
  btn.disabled = true;
  btn.textContent = form.dataset.sending!;
  let ok = false;
  try {
    const url = form.dataset.endpoint;
    if (url) ok = (await fetch(url, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15000) })).ok;
  } catch {
    // 통신 실패도 아래에서 같은 안내를 보인다
  }
  btn.disabled = false;
  btn.textContent = label;
  if (!ok) return void (fail.hidden = false);
  form.hidden = true;
  done.hidden = false;
  done.focus();
});
