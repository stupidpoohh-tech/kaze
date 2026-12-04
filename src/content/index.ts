import type { Song } from "./types";
import { sampleReading } from "./songs/sample-reading";

/** 등록된 곡 목록. 이 배열 순서대로 곡 선택 목록에 표시됩니다. */
export const songs: Song[] = [sampleReading];

export const findSong = (id: string | undefined) => songs.find((s) => s.id === id) ?? songs[0];
