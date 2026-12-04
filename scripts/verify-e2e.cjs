const { chromium } = require('playwright');
const OUT = process.env.SHOTS_DIR || 'test-results/shots';
require('fs').mkdirSync(OUT, { recursive: true });
const URL = process.env.APP_URL || 'http://localhost:4173/';
const results = [];
const check = (name, ok, info = '') => { results.push({ name, ok, info }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name} ${info}`); };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.evaluate(() => document.fonts.ready);

  const word = (line, id) => page.locator(`.line[data-line="${line}"] [data-word="${id}"]`);
  const box = async (loc) => loc.boundingBox();
  const rtVisible = () => page.evaluate(() => getComputedStyle(document.querySelector('.jp rt')).visibility);
  const counts = () => page.evaluate(() => ({ pron: document.querySelectorAll('.pron').length, trans: document.querySelectorAll('.trans').length }));

  // 초기 상태
  check('첫 화면: 샘플 제목', (await page.locator('.song-picker__title').textContent()) === '읽기 연습용 샘플');
  check('초기: 원문만 표시', (await rtVisible()) === 'hidden' && JSON.stringify(await counts()) === '{"pron":0,"trans":0}');
  await page.screenshot({ path: `${OUT}/01-initial.png` });

  // 1. 토글
  const tog = (label) => page.getByRole('button', { name: label, exact: true });
  const mado1Before = await box(word('l01', 'mado'));
  await tog('히라가나').click();
  check('1. 히라가나 ON', (await rtVisible()) === 'visible');
  const mado1After = await box(word('l01', 'mado'));
  check('1. 후리가나 토글 시 원문 위치 불변', Math.abs(mado1Before.y - mado1After.y) < 0.5 && Math.abs(mado1Before.x - mado1After.x) < 0.5, `${mado1Before.y}→${mado1After.y}`);
  await tog('한글 발음').click();
  check('1. 한글 발음 ON', (await counts()).pron === 5);
  await tog('번역').click();
  check('1. 셋 동시 ON', (await rtVisible()) === 'visible' && (await counts()).trans === 5);
  await page.screenshot({ path: `${OUT}/02-all-on.png` });
  await tog('히라가나').click();
  check('1. 히라가나만 OFF', (await rtVisible()) === 'hidden' && (await counts()).pron === 5);
  await tog('한글 발음').click(); await tog('번역').click();
  check('1. 전부 OFF', JSON.stringify(await counts()) === '{"pron":0,"trans":0}' && (await rtVisible()) === 'hidden');
  // 読んだ에서 読 위에만 よ
  const yondaRuby = await word('l03', 'yonda').evaluate((el) => [...el.querySelectorAll('ruby')].map((r) => r.firstChild.textContent + ':' + r.querySelector('rt').textContent).join(','));
  check('1. 読んだ 후리가나는 読→よ 하나', yondaRuby === '読:よ', yondaRuby);
  const hiraRt = await word('l04', 'sorosoro').evaluate((el) => el.querySelectorAll('rt').length);
  check('1. 히라가나 단어에는 후리가나 없음', hiraRt === 0);
  check('원문에 임의 띄어쓰기 없음', (await page.locator('.line[data-line="l03"] .jp').evaluate((el) => { const c = el.cloneNode(true); c.querySelectorAll('rt').forEach((r) => r.remove()); return c.textContent; })) === '昨日もらった手紙を電車の中でもう一度読んだ。');

  // 스크롤 보정: 문서를 충분히 길게 한 뒤 3번 소절을 맨 위에 두고 다른 옵션을 켭니다.
  await tog('번역').click();
  await page.evaluate(() => { const z = document.querySelector('.line[data-line="l03"] .line__zone'); const hb = document.querySelector('.topbar').getBoundingClientRect().bottom; window.scrollBy(0, z.getBoundingClientRect().top - hb - 5); });
  await page.waitForTimeout(100);
  const t0 = await page.evaluate(() => document.querySelector('.line[data-line="l03"] .line__zone').getBoundingClientRect().top);
  await tog('한글 발음').click();
  await page.waitForTimeout(100);
  const t1 = await page.evaluate(() => document.querySelector('.line[data-line="l03"] .line__zone').getBoundingClientRect().top);
  await tog('한글 발음').click(); await tog('번역').click();
  await page.waitForTimeout(100);
  const t2 = await page.evaluate(() => document.querySelector('.line[data-line="l03"] .line__zone').getBoundingClientRect().top);
  check('1. 옵션 변경 후 읽던 소절 위치 유지', Math.abs(t0 - t1) < 2 && Math.abs(t0 - t2) < 2, `${t0.toFixed(1)}→${t1.toFixed(1)}→${t2.toFixed(1)}`);
  await page.evaluate(() => window.scrollTo(0, 0));

  // 2. 読んだ
  await word('l03', 'yonda').click();
  const pop = page.locator('.popover');
  await pop.waitFor();
  const ptext = await pop.innerText();
  check('2. 読んだ 팝오버: よんだ/読む/읽었다', ptext.includes('読んだ') && ptext.includes('よんだ') && ptext.includes('読む') && ptext.includes('읽었다'), JSON.stringify(ptext));
  const pb = await box(pop), wb = await box(word('l03', 'yonda'));
  const gap = pb.y >= wb.y ? pb.y - (wb.y + wb.height) : wb.y - (pb.y + pb.height);
  check('2. 팝오버가 단어 바로 곁 + 화면 안', gap < 20 && pb.x >= 0 && pb.x + pb.width <= 390, `gap=${gap.toFixed(1)} x=${pb.x.toFixed(0)}..${(pb.x + pb.width).toFixed(0)}`);
  check('2. 선택 단어 강조', await word('l03', 'yonda').evaluate((el) => el.classList.contains('word--selected')));
  await page.screenshot({ path: `${OUT}/03-yonda-popover.png` });
  // 다른 단어 → 내용 변경
  await word('l03', 'kinou').click();
  check('B. 다른 단어 누르면 내용 변경', (await pop.innerText()).includes('어제'));
  check('C. 문법 없는 단어에는 문법 보기 없음', (await pop.locator('.grammar-toggle').count()) === 0);
  await page.keyboard.press('Escape');
  check('B. Esc로 닫힘', (await pop.count()) === 0);
  await word('l01', 'mado').click();
  await page.mouse.click(200, 800);
  check('B. 바깥 누르면 닫힘', (await pop.count()) === 0);
  // 가장자리 단어
  await word('l02', 'kaze').click();
  const eb = await box(pop);
  check('B. 왼쪽 가장자리 단어도 화면 안', eb.x >= 0 && eb.x + eb.width <= 390, `${eb.x.toFixed(0)}`);
  await page.keyboard.press('Escape');

  // 3. 帰ろう 문법
  await word('l04', 'kaerou').click();
  check('3. 문법 보기 버튼 표시', (await pop.locator('.grammar-toggle').count()) === 1);
  check('3. 펼치기 전에는 설명 숨김', (await pop.locator('.grammar-note').count()) === 0);
  await pop.getByRole('button', { name: '문법 보기' }).click();
  const g = await pop.innerText();
  check('3. 帰ろう 문법: 돌아가자 제안', g.includes('돌아가자') && g.includes('제안'), JSON.stringify(g));
  await page.screenshot({ path: `${OUT}/04-kaerou-grammar.png` });
  await word('l04', 'ni').click();
  await pop.getByRole('button', { name: '문법 보기' }).click();
  const gn = await pop.innerText();
  const spanned = await page.locator('.line[data-line="l04"] .word--span').evaluateAll((els) => els.map((e) => e.dataset.word));
  check('C. に 팝오버에서 家に帰る 설명 + 구절 강조', gn.includes('家に帰る') && gn.includes('목적지') && spanned.includes('ie') && spanned.includes('kaerou'), spanned.join(','));
  await page.screenshot({ path: `${OUT}/05-ni-grammar.png` });
  await page.keyboard.press('Escape');

  // 4. 필기: 窓에 동그라미
  await page.getByRole('radio', { name: '필기' }).click();
  const drawCircle = async (b, pad = 6) => {
    const cx = b.x + b.width / 2, cy = b.y + b.height / 2, rx = b.width / 2 + pad, ry = b.height / 2 + pad;
    await page.mouse.move(cx + rx, cy);
    await page.mouse.down();
    for (let i = 1; i <= 36; i++) { const a = (i / 36) * Math.PI * 2; await page.mouse.move(cx + rx * Math.cos(a), cy + ry * Math.sin(a)); }
    await page.mouse.up();
  };
  // mouse 드래그 대신 실제 포인터 경로를 쓰기 위해 hasTouch 컨텍스트에서도 mouse 이벤트 사용
  const madoBox = await box(word('l01', 'mado'));
  await drawCircle(madoBox);
  check('D. 필기 모드에서 획 그리기 → 팝오버 안 열림', (await pop.count()) === 0);
  const strokeBox = async (line) => page.locator(`.line[data-line="${line}"] .ink path[data-stroke]`).first().boundingBox();
  const centerIn = (s, w) => { const cx = s.x + s.width / 2, cy = s.y + s.height / 2; return cx > w.x && cx < w.x + w.width && cy > w.y && cy < w.y + w.height; };
  check('4. 窓 획 생성, 연결 단어=mado', (await page.locator('.line[data-line="l01"] .ink path[data-stroke-anchor="mado"]').count()) === 1);
  await tog('히라가나').click(); await tog('번역').click();
  await page.waitForTimeout(100);
  const s4 = await strokeBox('l01'), w4 = await box(word('l01', 'mado'));
  check('4. 후리가나·번역 ON 뒤에도 획이 窓 위에', centerIn(s4, w4), `stroke=(${s4.x.toFixed(0)},${s4.y.toFixed(0)}) word=(${w4.x.toFixed(0)},${w4.y.toFixed(0)})`);
  await page.screenshot({ path: `${OUT}/06-mado-circle.png` });

  // 5. 긴 소절 뒤쪽 단어
  const yb = await box(word('l03', 'yonda'));
  await drawCircle(yb, 4);
  const anchor5 = await page.locator('.line[data-line="l03"] .ink path[data-stroke]').first().getAttribute("data-stroke-anchor");
  check('5. 読んだ 획의 연결 단어', anchor5 === 'yonda', anchor5);
  await page.screenshot({ path: `${OUT}/07-long-390.png` });
  for (const w of [320, 600, 1024, 390]) {
    await page.setViewportSize({ width: w, height: 844 });
    await page.waitForTimeout(200);
    const s = await strokeBox('l03'), wb2 = await box(word('l03', 'yonda'));
    const lines = await page.locator('.line[data-line="l03"] .jp').evaluate((el) => Math.round(el.getBoundingClientRect().height));
    check(`5. 폭 ${w}px: 획이 読んだ 위에 유지`, centerIn(s, wb2), `textHeight=${lines} stroke=(${s.x.toFixed(0)},${s.y.toFixed(0)}) word=(${wb2.x.toFixed(0)},${wb2.y.toFixed(0)})`);
    if (w === 320 || w === 1024) await page.screenshot({ path: `${OUT}/08-long-${w}.png` });
  }

  // 6. 반복 소절 독립
  check('6. 마지막 窓を開けた。에는 필기 없음', (await page.locator('.line[data-line="l05"] .ink path[data-stroke]').count()) === 0);
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('kaze:ink:v1:sample-reading')));
  check('6. 저장 키가 소절별', !!stored.l01 && !!stored.l03 && !stored.l05, Object.keys(stored).join(','));

  // 지우개/실행취소
  await page.getByRole('button', { name: '실행 취소' }).click();
  check('D. 실행 취소', (await page.locator('.line[data-line="l03"] .ink path[data-stroke]').count()) === 0);
  await page.getByRole('button', { name: '실행 취소' }).click();
  check('D. 실행 취소 2회 → 窓 획도 제거', (await page.locator('.line[data-line="l01"] .ink path[data-stroke]').count()) === 0);
  await drawCircle(await box(word('l01', 'mado')));
  await page.getByRole('button', { name: '지우개' }).click();
  const sb = await strokeBox('l01');
  await page.mouse.move(sb.x + sb.width, sb.y + sb.height / 2); await page.mouse.down(); await page.mouse.move(sb.x + sb.width + 2, sb.y + sb.height / 2 + 2); await page.mouse.up();
  check('D. 지우개로 획 삭제', (await page.locator('.line[data-line="l01"] .ink path[data-stroke]').count()) === 0);
  await page.getByRole('button', { name: '실행 취소' }).click();
  check('D. 지우개 실행 취소 → 복원', (await page.locator('.line[data-line="l01"] .ink path[data-stroke]').count()) === 1);
  await page.getByRole('button', { name: '펜' }).click();
  await drawCircle(await box(word('l03', 'yonda')), 4);

  // 터치(손가락) 그리기
  const cdp = await ctx.newCDPSession(page);
  const wb5 = await box(word('l05', 'aketa'));
  const tp = (x, y) => [{ x, y, id: 1 }];
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(wb5.x, wb5.y + wb5.height + 4) });
  for (let i = 1; i <= 10; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(wb5.x + i * wb5.width / 10, wb5.y + wb5.height + 4) });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  check('D. 손가락(터치)으로 밑줄', (await page.locator('.line[data-line="l05"] .ink path[data-stroke]').count()) === 1);
  // 여백에서 한 손가락 스크롤 / 가사 위에서는 스크롤 대신 필기
  const drag = async (x, y0, y1) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y: y0 }] });
    for (let i = 1; i <= 20; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y0 + (y1 - y0) * i / 20 }] }); await page.waitForTimeout(16); }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForTimeout(300);
  };
  await page.evaluate(() => window.scrollTo(0, 0));
  await drag(380, 500, 300);
  const y1 = await page.evaluate(() => scrollY);
  check('D. 오른쪽 여백 한 손가락 스크롤', y1 > 50, `0→${y1}`);
  await page.evaluate(() => window.scrollTo(0, 0));
  const z2 = await box(page.locator('.line[data-line="l02"] .line__zone'));
  const nStrokes = await page.locator('.ink path[data-stroke]').count();
  await drag(z2.x + 40, z2.y + z2.height / 2, z2.y + z2.height / 2 - 30);
  check('D. 가사 영역 드래그는 스크롤 없이 필기', (await page.evaluate(() => scrollY)) === 0 && (await page.locator('.ink path[data-stroke]').count()) === nStrokes + 1);
  await page.getByRole('button', { name: '실행 취소' }).click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.getByRole('button', { name: '다음 소절' }).click();
  await page.waitForTimeout(700);
  check('D. 다음 소절 버튼 스크롤', (await page.evaluate(() => scrollY)) > 0);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `${OUT}/09-write-mode.png` });

  // 레이저: 그린 뒤 잠시 보이다가 사라지고 저장되지 않음
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.getByRole('button', { name: '레이저' }).click();
  const beforeLaser = await page.evaluate(() => localStorage.getItem('kaze:ink:v1:sample-reading'));
  await drawCircle(await box(word('l02', 'kaze')));
  check('레이저 획 표시', (await page.locator('.ink__laser--fading').count()) === 1);
  check('레이저는 저장 안 됨', (await page.evaluate(() => localStorage.getItem('kaze:ink:v1:sample-reading'))) === beforeLaser);
  await page.waitForTimeout(2100);
  check('레이저 획 사라짐', (await page.locator('.ink__laser--fading').count()) === 0);
  check('필기 모드에서 문법 점선 숨김', (await word('l04', 'kaerou').evaluate((el) => getComputedStyle(el).textDecorationLine)) === 'none');
  await page.getByRole('button', { name: '펜' }).click();

  // 7. 새로고침 복원 + 읽기 모드 클릭
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  const restored = {
    l01: await page.locator('.line[data-line="l01"] .ink path[data-stroke]').count(),
    l03: await page.locator('.line[data-line="l03"] .ink path[data-stroke]').count(),
    l05: await page.locator('.line[data-line="l05"] .ink path[data-stroke]').count(),
  };
  check('7. 새로고침 후 복원', restored.l01 === 1 && restored.l03 === 1 && restored.l05 === 1, JSON.stringify(restored));
  const s7 = await strokeBox('l01'), w7 = await box(word('l01', 'mado'));
  check('7. 복원 위치도 窓 위', centerIn(s7, w7));
  check('읽기 모드 문법 점선 표시', (await word('l04', 'kaerou').evaluate((el) => getComputedStyle(el).textDecorationLine)) === 'underline');
  check('7. 읽기 모드로 시작', (await page.getByRole('radio', { name: '읽기' }).getAttribute('aria-checked')) === 'true');
  const hitTop = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.closest('[data-word]')?.dataset.word, { x: w7.x + w7.width / 2, y: w7.y + w7.height / 2 });
  check('7. 필기 위 지점의 최상단 요소가 단어', hitTop === 'mado', hitTop);
  await page.mouse.click(w7.x + w7.width / 2, w7.y + w7.height / 2);
  check('7. 필기 위의 窓 클릭 → 뜻풀이', (await pop.count()) === 1 && (await pop.innerText()).includes('창문'));
  await page.screenshot({ path: `${OUT}/10-after-reload.png` });
  await page.keyboard.press('Escape');

  // 곡 목록
  await page.locator('.song-picker__button').click();
  check('곡 목록 열림', (await page.locator('.song-menu__item').count()) === 1);
  await page.screenshot({ path: `${OUT}/11-song-menu.png` });
  await page.keyboard.press('Escape');

  check('콘솔 오류 없음', errors.length === 0, errors.join(' | '));
  await browser.close();
  const fails = results.filter((r) => !r.ok);
  console.log(`\n${results.length - fails.length}/${results.length} passed`);
  process.exit(fails.length ? 1 : 0);
})();
