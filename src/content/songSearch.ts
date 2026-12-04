import type { Album, Song } from "./types";

const normalize = (s: string) => s.normalize("NFKD").replace(/\p{M}/gu, "").toLocaleLowerCase().replace(/[’']/g, "").replace(/\s+/g, " ").trim();
const aliases: Record<string, string> = {
  "hehn-01": "난난 nannan nan-nan なんなん",
  "hehn-02": "모오 에에와 모오에에와 mo eh wa moehwa",
  "hehn-03": "야사시사 yasashisa やさしさ",
  "hehn-08": "시누노가 이이와 시누노가이이와 shinunoga e-wa shinunoga e wa しぬのがいいわ",
  kirari: "kirari 키라리", "lasa-02": "matsuri 마츠리",
  "prema-01": "캐스킷 걸", "prema-02": "아이 니드 유 백",
  "prema-03": "하치코 hachiko", "prema-04": "러브 라이크 디스",
  "prema-05": "프레마", "prema-06": "잇 에인트 오버",
  "prema-07": "유", "prema-08": "오케이 굿바이", "prema-09": "포에버 영",
};
export interface SongResult { song: Song; album: Album; track: number }
export function songResults(albums: Album[], albumId: string, query: string, readyOnly: boolean): SongResult[] {
  const q = normalize(query);
  return albums.flatMap(album =>
    album.songs.map((song, i) => ({ song, album, track: song.track ?? i + 1 }))
  ).filter(({ song, album }) =>
    (!readyOnly || song.lines.length > 0) &&
    (q ? normalize(song.title + " " + album.title + " " + (aliases[song.id] ?? "")).includes(q) : album.id === albumId)
  );
}
