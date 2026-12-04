// 가져오기 흐름 검증: 시험용 자료(src/content/fixtures/import-sample.md)를 붙여 넣어 곡으로 저장하고 확인합니다.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const OUT = process.env.SHOTS_DIR || 'test-results/shots';
fs.mkdirSync(OUT, { recursive: true });
const URL = process.env.APP_URL || 'http://localhost:4173/';
const md = fs.readFileSync(path.join(__dirname, '../src/content/fixtures/import-sample.md'), 'utf8');
let fails = 0, total = 0;
const check = (n, ok, info = '') => { total++; if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n} ${info}`); };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(URL);
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  await page.locator('.song-picker__button').click();
  await page.getByRole('button', { name: '＋ 가사 자료 가져오기' }).click();
  await page.locator('.dialog__source').fill(md);
  const preview = await page.locator('.dialog__preview').innerText();
  check('미리 보기 요약', preview.includes('読みの練習') && preview.includes('소절 5'), JSON.stringify(preview));
  check('경고 표시', preview.includes('확인할 점'));
  await page.locator('.dialog__meta input').first().fill('1집 · 시험 앨범');
  await page.locator('.dialog__meta input').nth(1).fill('2');
  await page.screenshot({ path: `${OUT}/20-import-dialog.png` });
  await page.getByRole('button', { name: '저장하고 열기' }).click();
  check('저장 후 곡 열림', (await page.locator('.song-picker__title').textContent()) === '読みの練習');
  check('주소에 곡 ID', /#\/songs\/song-/.test(page.url()), page.url());

  const l2 = page.locator('.line[data-line="l02"]');
  const plain = await l2.locator('.jp').evaluate((el) => { const c = el.cloneNode(true); c.querySelectorAll('rt').forEach((r) => r.remove()); return c.textContent; });
  check('원문 보존', plain === '昨日もらった手紙を電車の中でもう一度読んだ', plain);
  const rts = await l2.locator('rt').allTextContents();
  check('줄 전체 후리가나', rts.includes('きのう') && rts.includes('よ'), rts.join(','));
  await l2.locator('[data-word]', { hasText: '読' }).click();
  check('문법 없는 단어는 안 열림', (await page.locator('.popover').count()) === 0);
  await l2.locator('[data-word]', { hasText: '電' }).click();
  const g = await page.locator('.popover').innerText();
  check('문법 제목·설명', g.includes('で는 동작의 장소') && g.includes('~에서'), JSON.stringify(g));
  await page.screenshot({ path: `${OUT}/21-import-grammar.png` });
  await page.keyboard.press('Escape');

  // 필기: 단어가 없는 줄(04)에도 쓸 수 있고, 반복 줄 05는 01과 따로 저장
  await page.locator('.pen-fab').click();
  const draw = async (b) => {
    await page.mouse.move(b.x, b.y + b.height / 2); await page.mouse.down();
    for (let i = 1; i <= 10; i++) await page.mouse.move(b.x + (b.width * i) / 10, b.y + b.height / 2 + (i % 2) * 4);
    await page.mouse.up();
  };
  await draw(await page.locator('.line[data-line="l04"] .jp').boundingBox());
  await draw(await page.locator('.line[data-line="l01"] [data-word]').first().boundingBox());
  const counts = await page.evaluate(() => Object.fromEntries(['l01', 'l04', 'l05'].map((id) => [id, document.querySelectorAll(`.line[data-line="${id}"] .ink path[data-stroke]`).length])));
  check('단어 없는 줄 필기 + 반복 줄 독립', counts.l01 === 1 && counts.l04 === 1 && counts.l05 === 0, JSON.stringify(counts));
  await page.reload();
  await page.waitForTimeout(200);
  check('새로고침 후 마지막 곡·필기 유지', (await page.locator('.song-picker__title').textContent()) === '読みの練習' &&
    (await page.locator('.line[data-line="l04"] .ink path[data-stroke]').count()) === 1);
  // 다른 곡과 왕복(곡 선택 창: 앨범 > 곡)
  await page.locator('.song-picker__button').click();
  const titles = await page.locator('.song-browser__album span').allTextContents();
  check('곡 목록: 앨범 > 곡', titles.includes('1집 · 시험 앨범') && titles[0] === '1집 · HELP EVER HURT NEVER' && !titles.includes('샘플'), titles.join('|'));
  await page.locator('.song-browser__mobile-album select').selectOption('user-album:1집 · 시험 앨범');
  check('트랙 번호 표시', (await page.locator('.song-browser__track', { hasText: '読みの練習' }).locator('.song-browser__number').textContent()) === '02');
  await page.screenshot({ path: `${OUT}/22-album-menu.png` });
  await page.locator('.song-browser__mobile-album select').selectOption('love-all-serve-all');
  await page.locator('.song-browser__track:not([disabled])').first().click();
  check('다른 곡으로 이동', (await page.locator('.song-picker__title').textContent()) !== '読みの練習');
  await page.locator('.song-picker__button').click();
  await page.getByRole('searchbox', { name: '전체 곡 검색' }).fill('読みの練習');
  await page.locator('.song-browser__track', { hasText: '読みの練習' }).click();
  check('다른 곡 다녀와도 필기 유지', (await page.locator('.line[data-line="l01"] .ink path[data-stroke]').count()) === 1);
  // 다시 가져오기 → 덮어쓰기, 필기 유지
  await page.locator('.song-picker__button').click();
  await page.getByRole('button', { name: '＋ 가사 자료 가져오기' }).click();
  await page.locator('.dialog__source').fill(md);
  await page.getByRole('button', { name: '덮어쓰고 열기 (필기 유지)' }).click();
  check('덮어쓰기 후 필기 유지', (await page.locator('.line[data-line="l01"] .ink path[data-stroke]').count()) === 1);
  // 삭제
  page.once('dialog', (d) => d.accept());
  await page.locator('.song-picker__button').click();
  await page.getByRole('button', { name: '＋ 가사 자료 가져오기' }).click();
  await page.locator('.dialog__saved .btn', { hasText: '삭제' }).click();
  await page.getByRole('button', { name: '닫기' }).click();
  check('삭제 후 목록에서 사라짐', (await page.locator('.song-picker__title').textContent()) !== '読みの練習');
  check('콘솔 오류 없음', errors.length === 0, errors.join(' | '));
  await browser.close();
  console.log(`\n${total - fails}/${total} passed`);
  process.exit(fails ? 1 : 0);
})();
