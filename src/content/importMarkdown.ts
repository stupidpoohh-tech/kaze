/**
 * 가사 학습 자료(마크다운 표)를 곡 데이터로 바꿉니다.
 *
 * 읽는 표(머리글로 구분):
 *  - 소절 표: | 줄 | 원문 | 히라가나 | 한글 발음 | 해석 |
 *  - 단어 표: | 줄 | 누를 단어·표현 | 읽기 | 기본형 또는 구성 | 뜻 |
 *  - 문법 표: | 줄 | 클릭할 표현 | 문법 제목 | 설명 |
 * 그 밖에 본문의 `31→09` 같은 표기는 "31번 줄은 09번 줄과 같음"으로 읽습니다.
 * 줄 칸의 "01·13"처럼 여러 줄, 표현 칸의 "A／B"처럼 여러 표현을 쓸 수 있습니다.
 */
import type { GrammarNote, Line, Song, Token, Word } from "./types";
import { alignReading, formOf, hasKanji } from "./align";
import type { RubySpan } from "./align";

export interface ImportResult {
  song: Song;
  warnings: string[];
  stats: { lines: number; words: number; grammar: number };
}

type Row = Record<string, string>;

const stripMd = (s: string) => s.replace(/\*\*|`/g, "").replace(/\\\|/g, "|").trim();

function parseTables(md: string): { header: string[]; rows: string[][] }[] {
  const tables: { header: string[]; rows: string[][] }[] = [];
  let cur: string[][] | null = null;
  const split = (line: string) =>
    line.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map((c) => c.trim());
  for (const raw of md.split(/\r?\n/)) {
    if (raw.trim().startsWith("|")) {
      (cur ??= []).push(split(raw));
    } else if (cur) {
      push(cur);
      cur = null;
    }
  }
  if (cur) push(cur);
  function push(t: string[][]) {
    if (t.length < 2) return;
    const body = t.slice(1).filter((r) => !r.every((c) => /^:?-{2,}:?$/.test(c)));
    tables.push({ header: t[0].map(stripMd), rows: body });
  }
  return tables;
}

function rowsOf(table: { header: string[]; rows: string[][] }, cols: Record<string, (h: string) => boolean>): Row[] {
  const idx: Record<string, number> = {};
  for (const [key, test] of Object.entries(cols)) idx[key] = table.header.findIndex(test);
  return table.rows.map((r) => {
    const row: Row = {};
    for (const [key, i] of Object.entries(idx)) row[key] = i >= 0 ? stripMd(r[i] ?? "") : "";
    return row;
  });
}

const lineNums = (cell: string) =>
  cell.split(/[·・,、\s]+/).map((x) => parseInt(x, 10)).filter((n) => Number.isFinite(n));
const lineId = (n: number) => `l${String(n).padStart(2, "0")}`;
const splitParts = (cell: string) => cell.split(/[／/]/).map((s) => s.trim()).filter(Boolean);

/** 제목으로 고정 ID를 만듭니다. 같은 제목을 다시 가져오면 ID와 필기가 유지됩니다. */
export function songIdFromTitle(title: string) {
  let h = 5381;
  for (const c of title) h = ((h * 33) ^ c.codePointAt(0)!) >>> 0;
  return `song-${h.toString(36)}`;
}

function titleOf(md: string) {
  const h1 = /^#\s+(.+)$/m.exec(md)?.[1]?.trim() ?? "가져온 곡";
  const quoted = /[〈「『《](.+?)[〉」』》]/.exec(h1)?.[1];
  return stripMd(quoted ?? h1.replace(/가사\s*학습\s*자료/, "")).trim() || "가져온 곡";
}

/** 본문의 "앨범: …", "트랙: 3" 줄(선택). 가져오기 창에서 바꿀 수 있습니다. */
export function metaOf(md: string): { album?: string; track?: number } {
  const album = /^\s*[-*>]?\s*\**앨범\**\s*[:：]\s*(.+)$/m.exec(md)?.[1];
  const track = /^\s*[-*>]?\s*\**트랙\**(?:\s*번호)?\s*[:：]\s*(\d+)/m.exec(md)?.[1];
  return { album: album ? stripMd(album) : undefined, track: track ? parseInt(track, 10) : undefined };
}

interface Range {
  start: number;
  end: number;
  word: Omit<Word, "id" | "form">;
}

export function importMarkdown(md: string): ImportResult {
  const warnings: string[] = [];
  const tables = parseTables(md);
  const has = (t: { header: string[] }, ...keys: string[]) => keys.every((k) => t.header.some((h) => h.includes(k)));

  const lineRows: Row[] = [];
  const wordRows: Row[] = [];
  const grammarRows: Row[] = [];
  for (const t of tables) {
    if (has(t, "원문", "해석")) {
      lineRows.push(...rowsOf(t, {
        no: (h) => h === "줄" || h.includes("번호"),
        text: (h) => h.includes("원문"),
        hira: (h) => h.includes("히라가나"),
        pron: (h) => h.includes("발음"),
        trans: (h) => h.includes("해석") || h.includes("번역"),
      }));
    } else if (has(t, "누를")) {
      wordRows.push(...rowsOf(t, {
        no: (h) => h === "줄",
        expr: (h) => h.includes("누를"),
        reading: (h) => h.includes("읽기"),
        base: (h) => h.includes("기본형"),
        meaning: (h) => h.includes("뜻"),
      }));
    } else if (has(t, "문법") || has(t, "설명")) {
      grammarRows.push(...rowsOf(t, {
        no: (h) => h === "줄",
        expr: (h) => h.includes("표현"),
        title: (h) => h.includes("제목"),
        explanation: (h) => h.includes("설명"),
      }));
    }
  }
  if (!lineRows.length) warnings.push("소절 표(원문·해석 열이 있는 표)를 찾지 못했습니다.");

  const words = wordRows
    .filter((r) => r.expr)
    .map((r) => ({ nums: lineNums(r.no), expr: r.expr, reading: r.reading, base: r.base, meaning: r.meaning, used: false }));

  const lines: Line[] = [];
  const byNum = new Map<number, Line>();
  let grammarCount = 0;

  for (const row of lineRows) {
    const n = parseInt(row.no, 10);
    if (!Number.isFinite(n) || !row.text) continue;
    const text = row.text;
    const hira = row.hira === "—" || row.hira === "-" ? "" : row.hira;
    let spans: RubySpan[] = hira ? alignReading(text, hira) ?? [] : [];
    const lineAligned = !hasKanji(text) || spans.length > 0;
    if (!lineAligned) warnings.push(`${n}번 줄: 원문과 히라가나를 맞추지 못해 단어 읽기로 후리가나를 붙입니다.`);

    // 1) 단어 범위: 이 줄에 지정된 단어 → 다른 줄에 지정됐지만 이 줄에도 나오는 단어
    const ranges: Range[] = [];
    const free = (s: number, e: number) => ranges.every((r) => e <= r.start || s >= r.end);
    const place = (expr: string, word: Range["word"]) => {
      let from = 0;
      for (;;) {
        const i = text.indexOf(expr, from);
        if (i < 0) return false;
        if (free(i, i + expr.length)) {
          ranges.push({ start: i, end: i + expr.length, word });
          return true;
        }
        from = i + 1;
      }
    };
    const toWord = (w: (typeof words)[number]) => ({
      reading: w.reading || undefined,
      base: w.base || undefined,
      meaning: w.meaning,
    });
    const byLen = (a: { expr: string }, b: { expr: string }) => b.expr.length - a.expr.length;
    for (const w of words.filter((w) => w.nums.includes(n)).sort(byLen)) {
      if (place(w.expr, toWord(w))) w.used = true;
    }
    for (const w of words.filter((w) => !w.nums.includes(n) && (w.expr.length >= 2 || hasKanji(w.expr))).sort(byLen)) {
      place(w.expr, toWord(w));
    }

    // 2) 문법 표현 위치. 단어와 겹치지 않는 표현은 그 자체를 누를 수 있는 단어로 만듭니다.
    const notes: { row: number; ranges: [number, number][] }[] = [];
    grammarRows.forEach((g, gi) => {
      if (!lineNums(g.no).includes(n)) return;
      const found: [number, number][] = [];
      for (const part of splitParts(g.expr)) {
        const i = text.indexOf(part);
        if (i < 0) continue;
        const e = i + part.length;
        if (free(i, e)) ranges.push({ start: i, end: e, word: { meaning: g.title || g.expr } });
        found.push([i, e]);
      }
      if (found.length) notes.push({ row: gi, ranges: found });
    });

    // 3) 토큰 만들기
    ranges.sort((a, b) => a.start - b.start);
    const tokens: Token[] = [];
    const rangeIds = new Map<Range, string>();
    let pos = 0;
    const pushPlain = (s: number, e: number) => {
      if (e <= s) return;
      const form = formOf(text, spans, s, e) ?? text.slice(s, e);
      tokens.push({ id: `p${s}`, plain: form });
    };
    for (const r of ranges) {
      pushPlain(pos, r.start);
      const surf = text.slice(r.start, r.end);
      let form = lineAligned ? formOf(text, spans, r.start, r.end) : null;
      if (form === null && hasKanji(surf)) {
        const own = r.word.reading ? alignReading(surf, r.word.reading) : null;
        form = own ? formOf(surf, own, 0, surf.length) : null;
      }
      if (form === null) {
        form = surf;
        if (hasKanji(surf)) warnings.push(`${n}번 줄 "${surf}": 후리가나를 정하지 못했습니다.`);
      }
      const id = `w${r.start}`;
      rangeIds.set(r, id);
      tokens.push({ id, form, ...r.word });
      pos = r.end;
    }
    pushPlain(pos, text.length);
    if (!lineAligned) spans = [];

    // 4) 문법 연결
    const grammar: GrammarNote[] = notes.map(({ row, ranges: found }) => {
      const g = grammarRows[row];
      const ids = ranges
        .filter((r) => found.some(([s, e]) => r.start < e && r.end > s))
        .map((r) => rangeIds.get(r)!);
      return { id: `g${row + 1}`, triggers: ids, span: ids, target: g.expr, title: g.title || undefined, explanation: g.explanation };
    });
    grammarCount += grammar.length;

    const line: Line = { id: lineId(n), tokens, pronunciation: row.pron, translation: row.trans, grammar };
    lines.push(line);
    byNum.set(n, line);
  }

  // 반복 줄: 31→09
  const repeats = [...md.matchAll(/(\d{1,3})\s*→\s*(\d{1,3})/g)].map((m) => [+m[1], +m[2]] as const);
  for (const [to, from] of repeats) {
    if (byNum.has(to)) continue;
    const src = byNum.get(from);
    if (!src) {
      warnings.push(`${to}→${from}: ${from}번 줄이 없습니다.`);
      continue;
    }
    const copy: Line = { ...structuredClone(src), id: lineId(to) };
    lines.push(copy);
    byNum.set(to, copy);
  }
  lines.sort((a, b) => parseInt(a.id.slice(1), 10) - parseInt(b.id.slice(1), 10));

  for (const w of words) if (!w.used) warnings.push(`단어 "${w.expr}"를 지정한 줄(${w.nums.join("·")})에서 찾지 못했습니다.`);
  grammarRows.forEach((g) => {
    const nums = lineNums(g.no);
    const found = nums.some((n) => byNum.get(n)?.grammar?.some((x) => x.target === g.expr));
    if (!found) warnings.push(`문법 "${g.expr}"를 지정한 줄(${nums.join("·")})에서 찾지 못했습니다.`);
  });

  const title = titleOf(md);
  const meta = metaOf(md);
  const song: Song = { id: songIdFromTitle(title), title, lines, album: meta.album, track: meta.track };
  const wordCount = lines.reduce((a, l) => a + l.tokens.filter((t) => "form" in t).length, 0);
  return { song, warnings, stats: { lines: lines.length, words: wordCount, grammar: grammarCount } };
}
