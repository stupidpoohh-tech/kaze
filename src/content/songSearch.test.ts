import { describe, it, expect } from "vitest";
import { songResults } from "./songSearch";
import { premaSongs, premaSources } from "./songs/prema";
import { albums } from "./index";

describe("song discovery", () => {
  it("shows only the selected album outside search", () => {
    const rows = songResults(albums, "prema", "", true);
    expect(rows).toHaveLength(9);
    expect(rows.every(r=>r.album.id==="prema")).toBe(true);
    expect(rows.map(r=>r.track)).toEqual([1,2,3,4,5,6,7,8,9]);
  });
  it("searches across albums, with accents, Korean aliases and readiness filtering", () => {
    expect(songResults(albums, "love-all-serve-all", "hachiko", true).map(r=>r.song.id)).toEqual(["prema-03"]);
    expect(songResults(albums, "prema", "키라리", true).map(r=>r.song.id)).toEqual(["kirari"]);
    expect(songResults(albums, "help-ever-hurt-never", "", true).map(r=>r.song.id)).toEqual(["hehn-01", "hehn-02", "hehn-03", "hehn-08"]);
    expect(songResults(albums, "prema", "시누노가 이이와", true).map(r=>r.song.id)).toEqual(["hehn-08"]);
    expect(songResults(albums, "pre-prema", "", true)).toHaveLength(0);
    expect(songResults(albums, "help-ever-hurt-never", "", false)).toHaveLength(11);
    expect(songResults(albums, "prema", "zzzz-unmatched", false)).toHaveLength(0);
  });
});
describe("original lyrics", () => {
  it("preserves all supplied lines with stable IDs and no added study content", () => {
    expect(premaSongs.map(s=>s.lines.length)).toEqual([68,38,61,57,43,38,63,68,51]);
    premaSongs.forEach((song,i) => {
      expect(song.id).toBe(`prema-${String(i+1).padStart(2,"0")}`);
      expect(song.format).toBe("lyrics-only");
      expect(song.lines.map(l=>l.tokens.map(t=>"plain" in t?t.plain:"").join("")).join("\n")).toBe(premaSources[i].text);
      expect(new Set(song.lines.map(l=>l.id)).size).toBe(song.lines.length);
      expect(song.lines.every(l=>!l.pronunciation && !l.translation && !l.grammar?.length)).toBe(true);
    });
  });
});
