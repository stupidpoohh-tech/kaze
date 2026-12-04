import md from "./fixtures/import-sample.md?raw";
import { describe, expect, it } from "vitest";
import { alignReading } from "./align";
import { importMarkdown } from "./importMarkdown";
import { surface } from "./furigana";
import { isPlain, isWord } from "./types";
import type { Line } from "./types";
import { validateSongs } from "./validate";

const text = (l: Line) => l.tokens.map((t) => (isWord(t) ? surface(t.form) : isPlain(t) ? surface(t.plain) : t.punct)).join("");

describe("alignReading", () => {
  it("한자 구간별 읽기를 찾는다", () => {
    expect(alignReading("荒れ狂う", "あれくるう")).toEqual([
      { start: 0, end: 1, rt: "あ" },
      { start: 2, end: 3, rt: "くる" },
    ]);
    expect(alignReading("息せき切って", "いきせききって")?.map((s) => s.rt)).toEqual(["いき", "き"]);
    expect(alignReading("行き先", "いきさき")?.map((s) => s.rt)).toEqual(["い", "さき"]);
    expect(alignReading("窓を開けた ah", "まどを あけた")?.map((s) => s.rt)).toEqual(["まど", "あ"]);
  });
});

describe("importMarkdown", () => {
  const r = importMarkdown(md);
  const line = (id: string) => r.song.lines.find((l) => l.id === id)!;
  const word = (l: Line, s: string) => l.tokens.filter(isWord).find((w) => surface(w.form) === s);

  it("제목·줄 수·반복 줄", () => {
    expect(r.song.title).toBe("読みの練習");
    expect(r.song.lines.map((l) => l.id)).toEqual(["l01", "l02", "l03", "l04", "l05"]);
    expect(text(line("l05"))).toBe("窓を開けた ah");
    expect(validateSongs([r.song])).toEqual([]);
  });
  it("원문을 그대로 보존한다", () => {
    expect(text(line("l02"))).toBe("昨日もらった手紙を電車の中でもう一度読んだ");
    expect(text(line("l03"))).toBe("そろそろ家に帰ろう (帰ろう)");
  });
  it("단어에 읽기·기본형·뜻이 붙고 후리가나가 한자에만 붙는다", () => {
    const yonda = word(line("l02"), "読んだ")!;
    expect(yonda.form).toBe("{読|よ}んだ");
    expect(yonda.base).toBe("読む（よむ）");
    expect(yonda.meaning).toBe("읽었다");
    // 단어로 지정되지 않은 한자에도 줄 전체 읽기로 후리가나가 붙는다
    const plains = line("l02").tokens.filter(isPlain).map((p) => p.plain).join("");
    expect(plains).toContain("{昨日|きのう}");
    expect(word(line("l02"), "電車の中で")!.form).toBe("{電車|でんしゃ}の{中|なか}で");
  });
  it("문법: 여러 단어에 걸친 표현과, 단어가 없는 표현", () => {
    const g = line("l02").grammar!.find((x) => x.target === "電車の中で")!;
    expect(g.triggers.length).toBe(1); // 단어가 없으므로 표현 자체가 단어가 된다
    expect(g.title).toBe("で는 동작의 장소");
    expect(line("l01").grammar!.some((x) => x.target === "開けた／帰ろう")).toBe(true);
    expect(line("l03").grammar!.some((x) => x.target === "開けた／帰ろう")).toBe(true);
    const ni = line("l03").grammar!.find((x) => x.target === "家に")!;
    expect(ni.triggers).toEqual([word(line("l03"), "家")!.id]);
  });
  it("찾지 못한 단어는 경고로 알린다", () => {
    expect(r.warnings.some((w) => w.includes("없는말"))).toBe(true);
  });
  it("같은 제목이면 같은 곡 ID", () => {
    expect(importMarkdown(md).song.id).toBe(r.song.id);
  });
});
