import { test, assert } from "vitest";
import source from "./songs/kirari.md?raw";
import { kirari } from "./songs/kirari";
import { surface, derivedReading, hasBareKanji } from "./furigana";
import { validateSongs } from "./validate";

const text = (line: typeof kirari.lines[number]) => line.tokens.map(t => surface("form" in t ? t.form : "plain" in t ? t.plain : t.punct)).join("");
const tableRows = (s: string) => s.split("\n").filter(row => /^\| \d/.test(row)).map(row => row.split("|").slice(1,-1).map(cell => cell.trim()));
test("Kirari preserves every supplied lyric, reading, pronunciation and translation", () => {
  assert.equal(kirari.lines.length, 37);
  assert.deepEqual(validateSongs([kirari]), []);
  const rows = tableRows(source.split("## 2.")[0]);
  assert.equal(rows.length, 30);
  const kana = (s: string) => s.replace(/[^ぁ-ゟー]/g, "");
  for (const [number, original, reading, pronunciation, translation] of rows) {
    const line = kirari.lines[Number(number)-1];
    assert.equal(text(line), original);
    assert.equal(line.pronunciation, pronunciation);
    assert.equal(line.translation, translation);
    const forms = line.tokens.map(t => "form" in t ? t.form : "plain" in t ? t.plain : t.punct);
    assert.equal(forms.some(hasBareKanji), false);
    if (reading !== "—") assert.equal(kana(forms.map(derivedReading).join("")), kana(reading));
  }
});
test("Every supplied vocabulary entry is available, including repeated words", () => {
  const rows = tableRows(source.split("## 2.")[1].split("## 3.")[0]);
  assert.equal(rows.length, 71);
  for (const [numbers, expression, reading, base, meaning] of rows) {
    for (const number of numbers.split("·").map(Number)) {
      if (number === 14 && expression === "君") continue; // covered by the explicitly requested 君とならば
      const line = kirari.lines[number-1];
      const words = line.tokens.filter(t => "form" in t && surface(t.form) === expression);
      assert.ok(words.length > 0, number + ":" + expression);
      for (const word of words) {
        if (!("form" in word)) throw new Error("Expected a vocabulary token");
        assert.equal(word.reading, reading);
        assert.equal(word.base, base);
        assert.equal(word.meaning, meaning);
      }
    }
  }
  for (const [n, expression] of [[10,"連れてって"],[12,"どこまでも"],[13,"中"],[14,"さらり"],[25,"ここに"]] as const) {
    assert.equal(kirari.lines[n-1].tokens.filter(t=>"form" in t && surface(t.form)===expression).length,2);
  }
});
test("All 22 grammar explanations are connected to clickable tokens", () => {
  const rows = tableRows(source.split("## 3.")[1]);
  assert.equal(rows.length, 22);
  for (const [numbers, target, title, explanation] of rows) {
    for (const number of numbers.split("·").map(Number)) {
      const line = kirari.lines[number-1];
      const grammar = line.grammar?.find(g=>g.target===target);
      if (!grammar) throw new Error(number+":"+target);
      assert.equal(grammar.title,title);
      assert.equal(grammar.explanation,explanation);
      assert.ok(grammar.triggers.length > 0);
      for (const id of grammar.triggers) assert.ok(line.tokens.some(t=>"form" in t && t.id===id));
    }
  }
});
test("The final chorus reuses content but retains independent ink identities", () => {
  assert.equal(new Set(kirari.lines.map(l=>l.id)).size,37);
  for (let n=31;n<=37;n++) {
    const {id, ...copy}=kirari.lines[n-1];
    const {id: originalId,...original}=kirari.lines[n-23];
    assert.notEqual(id,originalId);
    assert.deepEqual(copy,original);
    assert.notEqual(copy.tokens,original.tokens);
  }
});
