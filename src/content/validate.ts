import type { Song } from "./types";
import { isPlain, isWord } from "./types";
import { hasBareKanji, parseForm } from "./furigana";

/** 콘텐츠 입력 실수를 찾아 메시지 목록으로 돌려줍니다. 빈 배열이면 정상입니다. */
export function validateSongs(songs: Song[]): string[] {
  const errors: string[] = [];
  const songIds = new Set<string>();
  for (const song of songs) {
    if (songIds.has(song.id)) errors.push(`곡 ID 중복: ${song.id}`);
    songIds.add(song.id);
    const lineIds = new Set<string>();
    for (const line of song.lines) {
      const at = `${song.id}/${line.id}`;
      if (lineIds.has(line.id)) errors.push(`${at}: 소절 ID 중복`);
      lineIds.add(line.id);
      const wordIds = new Set<string>();
      for (const t of line.tokens) {
        if (isPlain(t)) {
          if (wordIds.has(t.id)) errors.push(`${at}: 조각 ID 중복 ${t.id}`);
          wordIds.add(t.id);
          continue;
        }
        if (!isWord(t)) continue;
        if (wordIds.has(t.id)) errors.push(`${at}: 단어 ID 중복 ${t.id}`);
        wordIds.add(t.id);
        if (/[{}|]/.test(parseForm(t.form).map((s) => s.text).join("")))
          errors.push(`${at}/${t.id}: 후리가나 괄호 형식 오류 "${t.form}"`);
        if (hasBareKanji(t.form)) errors.push(`${at}/${t.id}: 후리가나 없는 한자 "${t.form}"`);
        if (!t.meaning.trim()) errors.push(`${at}/${t.id}: 뜻이 비어 있음`);
      }
      const gIds = new Set<string>();
      for (const g of line.grammar ?? []) {
        if (gIds.has(g.id)) errors.push(`${at}: 문법 ID 중복 ${g.id}`);
        gIds.add(g.id);
        if (g.triggers.length === 0) errors.push(`${at}/${g.id}: triggers가 비어 있음`);
        for (const id of [...g.triggers, ...(g.span ?? [])])
          if (!wordIds.has(id)) errors.push(`${at}/${g.id}: 없는 단어 ID ${id}`);
      }
    }
  }
  return errors;
}
