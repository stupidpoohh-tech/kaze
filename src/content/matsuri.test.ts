import { describe, expect, it } from "vitest";
import { matsuri } from "./songs/matsuri";
import { kirari } from "./songs/kirari";
import source from "./songs/matsuri.md?raw";
import { surface, derivedReading, hasBareKanji } from "./furigana";
import { isWord } from "./types";
import { validateSongs } from "./validate";

describe("Matsuri study content", () => {
  it("preserves all 55 supplied lines and their readings/translations", () => {
    const rows = source.split("## 2.")[0].split("\n").filter(r => /^\| \d/.test(r))
      .map(r => r.split("|").slice(1,-1).map(c => c.trim()));
    expect(matsuri.lines).toHaveLength(55);
    expect(rows).toHaveLength(55);
    const kana = (s: string) => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0)-96)).replace(/[^ぁ-ゟー]/g, "");
    rows.forEach(([n, original, reading, pronunciation, translation]) => {
      const line = matsuri.lines[Number(n)-1];
      const forms = line.tokens.map(t => "form" in t ? t.form : "plain" in t ? t.plain : t.punct);
      expect(forms.map(surface).join("")).toBe(original);
      expect(kana(forms.map(derivedReading).join(""))).toBe(kana(reading));
      expect(forms.some(hasBareKanji)).toBe(false);
      expect(line.pronunciation).toBe(pronunciation);
      expect(line.translation).toBe(translation);
    });
    expect(validateSongs([matsuri, kirari])).toEqual([]);
  });
  it("connects all 22 grammar entries, including normalized spoken phrases", () => {
    const rows = source.split("## 2.")[1].split("\n").filter(r => /^\| \d/.test(r))
      .map(r => r.split("|").slice(1,-1).map(c => c.trim()));
    expect(rows).toHaveLength(22);
    rows.forEach(([numbers, target, title, explanation]) => {
      numbers.split("·").map(Number).forEach(n => {
        const line = matsuri.lines[n-1];
        const note = line.grammar?.find(g => g.target === target);
        expect(note?.title).toBe(title);
        expect(note?.explanation).toBe(explanation);
        expect(note?.triggers.length).toBeGreaterThan(0);
        note?.triggers.forEach(id => expect(line.tokens.filter(isWord).some(w=>w.id===id)).toBe(true));
      });
    });
  });
  it("uses six Matsuri and five Kirari section starts without altering ink keys", () => {
    expect(matsuri.id).toBe("lasa-02");
    expect(matsuri.sections?.map(s=>s.startLineId)).toEqual(["l01","l10","l17","l27","l35","l40"]);
    expect(kirari.sections?.map(s=>s.startLineId)).toEqual(["l01","l09","l16","l24","l31"]);
    for (const song of [matsuri, kirari]) {
      expect(new Set(song.lines.map(l=>l.id)).size).toBe(song.lines.length);
      song.sections?.forEach(s => expect(song.lines.some(l=>l.id===s.startLineId)).toBe(true));
    }
  });
});
