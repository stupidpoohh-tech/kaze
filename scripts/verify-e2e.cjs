// 학습 화면 검증(휴대폰 폭 390px, Chromium). 사용: npm run build && npm run preview 후 node scripts/verify-e2e.cjs
// 시험 자료(src/content/fixtures/e2e-sample.md, 직접 작성한 예문)를 가져오기로 넣은 뒤 확인합니다.
const { chromium } = require('playwright');
const OUT = process.env.SHOTS_DIR || 'test-results/shots';
require('fs').mkdirSync(OUT, { recursive: true });
const URL = process.env.APP_URL || 'http://localhost:4173/';
const MD = require('fs').readFileSync(require('path').join(__dirname, '../src/content/fixtures/e2e-sample.md'), 'utf8');
const TEXT = { mado: '窓', aketa: '開けた', kaze: '風', moratta: 'もらった', yonda: '読んだ', sorosoro: 'そろそろ', ie: '家', ni: 'に', kaerou: '帰ろう' };
let total = 0, fails = 0;
const check = (name, ok, info = '') => { total++; if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name} ${info}`); };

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
  await page.locator('.song-picker__button').click();
  await page.getByRole('button', { name: '＋ 가사 자료 가져오기' }).click();
  await page.locator('.dialog__source').fill(MD);
  await page.getByRole('button', { name: '저장하고 열기' }).click();
  await page.waitForTimeout(200);
  const SONG = decodeURIComponent(/#\/songs\/([^/?#]+)/.exec(page.url())[1]);
  const INK_KEY = `kaze:ink:v1:${SONG}`;

  const word = (line, id) => page.locator(`.line[data-line="${line}"] [data-text="${TEXT[id]}"]`);
  const wid = (line, id) => word(line, id).getAttribute('data-word');
  const box = (loc) => loc.boundingBox();
  const pop = page.locator('.popover');
  const counts = () => page.evaluate(() => ({ pron: document.querySelectorAll('.pron').length, trans: document.querySelectorAll('.trans').length }));
  const strokes = (line) => page.locator(`.line[data-line="${line}"] .ink path[data-stroke]`);
  const centerIn = (s, w) => { const cx = s.x + s.width / 2, cy = s.y + s.height / 2; return cx > w.x && cx < w.x + w.width && cy > w.y && cy < w.y + w.height; };
  const pronBtn = page.getByRole('button', { name: '한글 발음', exact: true });
  const fab = page.locator('.pen-fab');

  // 표시: 히라가나·번역 상시, 한글 발음만 토글
  check('시험 자료 열림', (await page.locator('.song-picker__title').textContent()) === '읽기 연습');
  check('히라가나 상시 표시', (await page.evaluate(() => getComputedStyle(document.querySelector('.jp rt')).visibility)) === 'visible');
  check('번역 상시 표시, 발음은 꺼짐', JSON.stringify(await counts()) === '{"pron":0,"trans":5}');
  check('히라가나·번역 토글 없음', (await page.getByRole('button', { name: '히라가나', exact: true }).count()) === 0 && (await page.getByRole('button', { name: '번역', exact: true }).count()) === 0);
  check('읽기/필기 토글 없음', (await page.getByRole('radio', { name: '필기' }).count()) === 0);
  const yondaRuby = await word('l03', 'yonda').evaluate((el) => [...el.querySelectorAll('ruby')].map((r) => r.firstChild.textContent + ':' + r.querySelector('rt').textContent).join(','));
  check('読んだ 후리가나는 読→よ 하나', yondaRuby === '読:よ', yondaRuby);
  check('히라가나 단어에는 후리가나 없음', (await word('l04', 'sorosoro').evaluate((el) => el.querySelectorAll('rt').length)) === 0);
  await page.screenshot({ path: `${OUT}/01-initial.png` });
  const w0 = await pronBtn.evaluate((el) => el.getBoundingClientRect().width);
  await pronBtn.click();
  check('한글 발음 ON', (await counts()).pron === 5 && (await pronBtn.getAttribute('aria-pressed')) === 'true');
  check('토글 너비 고정', Math.abs((await pronBtn.evaluate((el) => el.getBoundingClientRect().width)) - w0) < 0.5);
  await page.screenshot({ path: `${OUT}/02-pron-on.png` });
  await pronBtn.click();
  check('한글 발음 OFF', (await counts()).pron === 0);

  // 스크롤 보정
  await page.evaluate(() => { const z = document.querySelector('.line[data-line="l03"] .line__zone'); const hb = document.querySelector('.topbar').getBoundingClientRect().bottom; window.scrollBy(0, z.getBoundingClientRect().top - hb - 5); });
  await page.waitForTimeout(100);
  const zTop = () => page.evaluate(() => document.querySelector('.line[data-line="l03"] .line__zone').getBoundingClientRect().top);
  const t0 = await zTop();
  await pronBtn.click(); await page.waitForTimeout(100);
  const t1 = await zTop();
  await pronBtn.click(); await page.waitForTimeout(100);
  const t2 = await zTop();
  check('발음 토글 후 읽던 소절 위치 유지', Math.abs(t0 - t1) < 2 && Math.abs(t0 - t2) < 2, `${t0.toFixed(1)}→${t1.toFixed(1)}→${t2.toFixed(1)}`);
  await page.evaluate(() => window.scrollTo(0, 0));

  // 문법만 클릭
  await word('l01', 'mado').click();
  check('문법 없는 단어는 눌러도 아무것도 안 열림', (await pop.count()) === 0);
  check('문법 없는 단어는 버튼이 아님', (await word('l01', 'mado').getAttribute('role')) === null);
  await word('l03', 'yonda').click();
  await pop.waitFor();
  const ptext = await pop.innerText();
  check('読んだ → 문법 설명 바로 표시', ptext.includes('〜む → 〜んだ') && ptext.includes('読んだ(읽었다)') && !ptext.includes('기본형') && !ptext.includes('문법 보기'), JSON.stringify(ptext));
  const pb = await box(pop), wb = await box(word('l03', 'yonda'));
  const gap = pb.y >= wb.y ? pb.y - (wb.y + wb.height) : wb.y - (pb.y + pb.height);
  check('팝오버가 단어 바로 곁 + 화면 안', gap < 20 && pb.x >= 0 && pb.x + pb.width <= 390, `gap=${gap.toFixed(1)}`);
  await page.screenshot({ path: `${OUT}/03-yonda-grammar.png` });
  await word('l04', 'kaerou').click();
  const g = await pop.innerText();
  check('帰ろう → 돌아가자 제안', g.includes('돌아가자') && g.includes('제안'), JSON.stringify(g));
  await page.screenshot({ path: `${OUT}/04-kaerou-grammar.png` });
  await word('l04', 'ni').click();
  const gn = await pop.innerText();
  const spanned = await page.locator('.line[data-line="l04"] .word--span').evaluateAll((els) => els.map((e) => e.dataset.text));
  check('に → 家に帰る + 구절 강조', gn.includes('家に帰る') && gn.includes('목적지') && spanned.includes('家') && spanned.includes('帰ろう'), spanned.join(','));
  await page.keyboard.press('Escape');
  check('Esc로 닫힘', (await pop.count()) === 0);
  await word('l03', 'moratta').click();
  await page.mouse.click(200, 800);
  check('바깥 누르면 닫힘', (await pop.count()) === 0);

  // 필기
  check('연필 버튼 위치: 우측 하단', await fab.evaluate((el) => { const r = el.getBoundingClientRect(); return r.right > 350 && r.bottom > 780; }));
  await fab.click();
  check('연필 버튼 → 필기 모드', (await fab.getAttribute('aria-pressed')) === 'true' && (await page.locator('.writebar').count()) === 1);
  const fb = await box(fab), bar = await box(page.locator('.writebar'));
  check('필기 중 연필 버튼이 도구 막대 위에', fb.y + fb.height <= bar.y);
  const drawCircle = async (b, pad = 6) => {
    const cx = b.x + b.width / 2, cy = b.y + b.height / 2, rx = b.width / 2 + pad, ry = b.height / 2 + pad;
    await page.mouse.move(cx + rx, cy); await page.mouse.down();
    for (let i = 1; i <= 36; i++) { const a = (i / 36) * Math.PI * 2; await page.mouse.move(cx + rx * Math.cos(a), cy + ry * Math.sin(a)); }
    await page.mouse.up();
  };
  await drawCircle(await box(word('l01', 'mado')));
  check('필기 중 획 그려도 팝오버 안 열림', (await pop.count()) === 0);
  check('窓 획 연결 단어=窓', (await page.locator(`.line[data-line="l01"] .ink path[data-stroke-anchor="${await wid('l01', 'mado')}"]`).count()) === 1);
  check('필기 모드에서 문법 점선 숨김', (await word('l04', 'kaerou').evaluate((el) => getComputedStyle(el).textDecorationLine)) === 'none');
  await page.getByRole('button', { name: '한글 발음', exact: true }).click();
  await page.waitForTimeout(100);
  check('발음 ON 뒤에도 획이 窓 위에', centerIn(await box(strokes('l01').first()), await box(word('l01', 'mado'))));
  await page.getByRole('button', { name: '한글 발음', exact: true }).click();
  await page.screenshot({ path: `${OUT}/05-write.png` });

  // 긴 소절 + 화면 폭
  await drawCircle(await box(word('l03', 'yonda')), 4);
  check('読んだ 획 연결', (await strokes('l03').first().getAttribute('data-stroke-anchor')) === (await wid('l03', 'yonda')));
  for (const w of [320, 600, 1024, 390]) {
    await page.setViewportSize({ width: w, height: 844 });
    await page.waitForTimeout(200);
    const s = await box(strokes('l03').first()), wb2 = await box(word('l03', 'yonda'));
    check(`폭 ${w}px: 획이 読んだ 위에 유지`, centerIn(s, wb2), `stroke=(${s.x.toFixed(0)},${s.y.toFixed(0)}) word=(${wb2.x.toFixed(0)},${wb2.y.toFixed(0)})`);
    if (w === 320 || w === 1024) await page.screenshot({ path: `${OUT}/06-long-${w}.png` });
  }
  check('마지막 窓を開けた。에는 필기 없음', (await strokes('l05').count()) === 0);
  const stored = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)), INK_KEY);
  check('저장 키가 소절별', !!stored.l01 && !!stored.l03 && !stored.l05, Object.keys(stored).join(','));

  // 지우개/실행 취소/레이저
  await page.getByRole('button', { name: '실행 취소' }).click();
  check('실행 취소', (await strokes('l03').count()) === 0);
  await page.getByRole('button', { name: '지우개' }).click();
  const sb = await box(strokes('l01').first());
  await page.mouse.move(sb.x + sb.width, sb.y + sb.height / 2); await page.mouse.down(); await page.mouse.move(sb.x + sb.width + 2, sb.y + sb.height / 2 + 2); await page.mouse.up();
  check('지우개로 획 삭제', (await strokes('l01').count()) === 0);
  await page.getByRole('button', { name: '실행 취소' }).click();
  check('지우개 실행 취소 → 복원', (await strokes('l01').count()) === 1);
  await page.getByRole('button', { name: '레이저' }).click();
  const before = await page.evaluate((k) => localStorage.getItem(k), INK_KEY);
  await drawCircle(await box(word('l02', 'kaze')));
  check('레이저 획 표시', (await page.locator('.ink__laser--fading').count()) === 1);
  check('레이저는 저장 안 됨', (await page.evaluate((k) => localStorage.getItem(k), INK_KEY)) === before);
  await page.waitForTimeout(2100);
  check('레이저 획 사라짐', (await page.locator('.ink__laser--fading').count()) === 0);
  await page.getByRole('button', { name: '펜' }).click();
  await drawCircle(await box(word('l03', 'yonda')), 4);
  await drawCircle(await box(word('l04', 'kaerou')), 4);

  // 터치
  const cdp = await ctx.newCDPSession(page);
  const drag = async (x, y0, y1) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y: y0 }] });
    for (let i = 1; i <= 20; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y0 + (y1 - y0) * i / 20 }] }); await page.waitForTimeout(16); }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForTimeout(300);
  };
  const wb5 = await box(word('l05', 'aketa'));
  await drag(wb5.x + 4, wb5.y + wb5.height / 2, wb5.y + wb5.height / 2 - 20);
  check('손가락(터치)으로 필기', (await strokes('l05').count()) === 1);
  await page.evaluate(() => window.scrollTo(0, 0));
  await drag(380, 500, 300);
  check('오른쪽 여백 한 손가락 스크롤', (await page.evaluate(() => scrollY)) > 50);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.getByRole('button', { name: '다음 소절' }).click();
  await page.waitForTimeout(700);
  check('다음 소절 버튼 스크롤', (await page.evaluate(() => scrollY)) > 0);
  await page.evaluate(() => window.scrollTo(0, 0));

  // 읽기로 돌아오기
  await fab.click();
  check('연필 버튼 다시 → 읽기 모드', (await fab.getAttribute('aria-pressed')) === 'false' && (await page.locator('.writebar').count()) === 0);
  await page.waitForTimeout(150);
  check('모드 전환 후에도 획이 窓 위에', centerIn(await box(strokes('l01').first()), await box(word('l01', 'mado'))));

  // 새로고침 복원 + 필기 위 문법 클릭
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  const restored = { l01: await strokes('l01').count(), l03: await strokes('l03').count(), l04: await strokes('l04').count(), l05: await strokes('l05').count() };
  check('새로고침 후 복원', restored.l01 === 1 && restored.l03 === 1 && restored.l04 === 1 && restored.l05 === 1, JSON.stringify(restored));
  check('복원 위치도 窓 위', centerIn(await box(strokes('l01').first()), await box(word('l01', 'mado'))));
  const kb = await box(word('l04', 'kaerou'));
  await page.mouse.click(kb.x + kb.width / 2, kb.y + kb.height / 2);
  check('필기 위의 帰ろう 클릭 → 문법 설명', (await pop.count()) === 1 && (await pop.innerText()).includes('돌아가자'));
  await page.screenshot({ path: `${OUT}/07-after-reload.png` });
  await page.keyboard.press('Escape');

  // 곡 목록: 앨범 > 곡
  await page.locator('.song-picker__button').click();
  const albumTitles = await page.locator('.song-browser__album span').allTextContents();
  check('곡 목록: 앨범 > 곡, 샘플 없음', albumTitles[0] === '1집 · HELP EVER HURT NEVER' && !albumTitles.includes('샘플') && albumTitles.includes('앨범 미지정'), albumTitles.join('|'));
  await page.screenshot({ path: `${OUT}/08-song-menu.png` });
  await page.getByRole('button', { name: '곡 선택 닫기' }).click();

  check('콘솔 오류 없음', errors.length === 0, errors.join(' | '));
  await browser.close();
  console.log(`\n${total - fails}/${total} passed`);
  process.exit(fails ? 1 : 0);
})();
