import type { Album, Song } from "./types";
import { kirari } from "./songs/kirari";
import { sampleReading } from "./songs/sample-reading";

/**
 * 코드에 등록하는 곡 목록: 앨범 > 곡.
 * 앨범은 이 배열 순서대로, 곡은 각 앨범의 songs 순서대로 곡 선택 목록에 표시됩니다.
 *
 * 예)
 *   { id: "album-1", title: "1집 · 앨범명", songs: [song01, song02] },
 *   { id: "album-2", title: "2집 · 앨범명", songs: [song11] },
 */
export const albums: Album[] = [
  // 앨범 이름은 정해지면 바꾸세요(예: "1집 · 앨범명"). 곡 ID가 같으면 필기는 유지됩니다.
  { id: "album-unassigned", title: "앨범 미지정", songs: [kirari] },
  { id: "sample", title: "샘플", songs: [sampleReading] },
];

/** 모든 등록 곡(앨범 이름·트랙 번호를 채운 상태). */
export const songs: Song[] = albums.flatMap((a) =>
  a.songs.map((s, i) => ({ ...s, album: a.title, track: s.track ?? i + 1 })),
);
