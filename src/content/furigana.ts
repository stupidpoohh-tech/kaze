import type { Word } from "./types";

/** 원문 한 조각. rt가 있으면 그 위에 후리가나를 붙입니다. */
export interface Segment {
  text: string;
  rt?: string;
}

const RUBY = /\{([^|{}]+)\|([^|{}]+)\}/g;
const KANJI = /[㐀-鿿豈-﫿々〆ヶ]/;

/** "{読|よ}んだ" → [{text:"読", rt:"よ"}, {text:"んだ"}] */
export function parseForm(form: string): Segment[] {
  const out: Segment[] = [];
  let last = 0;
  for (const m of form.matchAll(RUBY)) {
    if (m.index > last) out.push({ text: form.slice(last, m.index) });
    out.push({ text: m[1], rt: m[2] });
    last = m.index + m[0].length;
  }
  if (last < form.length) out.push({ text: form.slice(last) });
  return out;
}

/** 화면에 보이는 원문 표기(괄호 제거). */
export const surface = (form: string) => parseForm(form).map((s) => s.text).join("");

/** 후리가나를 적용한 전체 읽기. */
export const derivedReading = (form: string) => parseForm(form).map((s) => s.rt ?? s.text).join("");

export const wordReading = (w: Word) => w.reading ?? derivedReading(w.form);
export const wordBase = (w: Word) => w.base ?? surface(w.form);

/** 후리가나 없이 남은 한자가 있는지(입력 실수 점검용). */
export const hasBareKanji = (form: string) =>
  parseForm(form).some((s) => !s.rt && KANJI.test(s.text));
