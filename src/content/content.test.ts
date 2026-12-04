import { describe, expect, it } from "vitest";
import { songs } from "./index";
import { sampleReading } from "./songs/sample-reading";
import { validateSongs } from "./validate";
import { derivedReading, parseForm, surface } from "./furigana";
import { isWord } from "./types";

describe("furigana", () => {
  it("붙일 한자에만 후리가나를 붙인다", () => {
    expect(parseForm("{読|よ}んだ")).toEqual([{ text: "読", rt: "よ" }, { text: "んだ" }]);
    expect(surface("{帰|かえ}ろう")).toBe("帰ろう");
    expect(derivedReading("{帰|かえ}ろう")).toBe("かえろう");
    expect(parseForm("そろそろ")).toEqual([{ text: "そろそろ" }]);
  });
});

describe("content", () => {
  it("모든 곡 데이터가 형식 검사를 통과한다", () => {
    expect(validateSongs(songs)).toEqual([]);
  });
  it("샘플 3번 소절의 読んだ가 한 단어로 입력되어 있다", () => {
    const yonda = sampleReading.lines[2].tokens.filter(isWord).find((w) => w.id === "yonda")!;
    expect(surface(yonda.form)).toBe("読んだ");
    expect(derivedReading(yonda.form)).toBe("よんだ");
    expect(yonda.base).toBe("読む");
  });
});
