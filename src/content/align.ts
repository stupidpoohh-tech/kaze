/**
 * 원문과 히라가나 읽기를 맞춰 한자 구간별 후리가나를 찾습니다.
 * 예: ("荒れ狂う", "あれくるう") → 荒→あ, 狂→くる
 * 가나는 그대로 대응시키고, 한자 덩어리는 그 사이의 읽기를 차지합니다.
 * 영문·공백·문장부호는 읽기에서 무시합니다.
 */

export interface RubySpan {
  start: number;
  end: number;
  rt: string;
}

const KANJI = /[㐀-鿿豈-﫿々〆ヶ]/;
const KANA = /[ぁ-ゟァ-ヺー]/;

export const toHiragana = (s: string) =>
  s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
export const hasKanji = (s: string) => KANJI.test(s);

type Kind = "kanji" | "kana" | "other";
const kindOf = (c: string): Kind => (KANJI.test(c) ? "kanji" : KANA.test(c) ? "kana" : "other");

function runs(s: string) {
  const out: { kind: Kind; text: string; start: number }[] = [];
  [...s].forEach((c, i) => {
    // 서로게이트 쌍이 없는 범위만 다루므로 문자 인덱스 = 코드 단위 인덱스로 봅니다.
    const k = kindOf(c);
    const last = out[out.length - 1];
    if (last && last.kind === k) last.text += c;
    else out.push({ kind: k, text: c, start: i });
  });
  return out;
}

/** 맞추기에 실패하면 null. 한자가 없으면 빈 배열. */
export function alignReading(surface: string, reading: string): RubySpan[] | null {
  const rs = runs(surface);
  if (!rs.some((r) => r.kind === "kanji")) return [];
  const target = toHiragana(reading).replace(/[^ぁ-ゟー]/g, "");
  let pattern = "^";
  const kanjiRuns: typeof rs = [];
  for (const r of rs) {
    if (r.kind === "kanji") {
      pattern += "(.+?)";
      kanjiRuns.push(r);
    } else if (r.kind === "kana") pattern += toHiragana(r.text);
  }
  pattern += "$";
  const m = new RegExp(pattern, "u").exec(target);
  if (!m) return null;
  return kanjiRuns.map((r, i) => ({ start: r.start, end: r.start + r.text.length, rt: m[i + 1] }));
}

/**
 * surface[s, e) 구간을 {한자|읽기} 표기로 만듭니다.
 * 후리가나 구간이 경계에 걸려 잘리면 null.
 */
export function formOf(surface: string, spans: RubySpan[], s: number, e: number): string | null {
  let out = "";
  let i = s;
  for (const sp of spans) {
    if (sp.end <= s || sp.start >= e) continue;
    if (sp.start < s || sp.end > e) return null;
    out += clean(surface.slice(i, sp.start)) + `{${surface.slice(sp.start, sp.end)}|${sp.rt}}`;
    i = sp.end;
  }
  return out + clean(surface.slice(i, e));
}

const clean = (t: string) => t.replace(/[{}|]/g, "");
