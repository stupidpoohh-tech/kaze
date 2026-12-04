import { useEffect, useMemo, useState } from "react";
import type { Album, Song } from "./types";
import { albums as builtInAlbums, songs as builtIn } from "./index";
import { importMarkdown } from "./importMarkdown";

/**
 * 가져온 곡(사용자가 붙여 넣은 학습 자료)은 이 기기의 브라우저에만 저장합니다.
 * 원본 마크다운을 보관하고 열 때마다 다시 해석하므로, 해석 규칙이 나아지면 자동으로 반영됩니다.
 */
const KEY = "kaze:user-songs:v1";
const EVENT = "kaze:user-songs-changed";
export const NO_ALBUM = "앨범 미지정";

export interface StoredSong {
  id: string;
  source: string;
  importedAt: string;
  album?: string;
  track?: number;
}

export function loadStored(): StoredSong[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

function saveStored(list: StoredSong[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event(EVENT));
}

/** 같은 ID(같은 제목)가 있으면 내용을 바꾸고, 필기는 그대로 둡니다. */
export function saveUserSong(source: string, album?: string, track?: number): Song {
  const { song } = importMarkdown(source);
  const list = loadStored().filter((s) => s.id !== song.id);
  list.push({ id: song.id, source, importedAt: new Date().toISOString(), album: album?.trim() || undefined, track });
  saveStored(list);
  return song;
}

export function deleteUserSong(id: string) {
  saveStored(loadStored().filter((s) => s.id !== id));
  try {
    localStorage.removeItem(`kaze:ink:v1:${id}`);
  } catch {
    /* 무시 */
  }
}

/** "1집", "2집 …"처럼 앞에 붙은 번호로 앨범을 정렬합니다. 번호가 없으면 뒤로. */
const albumNo = (t: string) => {
  const m = /^\s*(\d+)/.exec(t);
  return m ? parseInt(m[1], 10) : Infinity;
};

/** 등록된 곡 + 가져온 곡을 앨범 > 곡으로 묶습니다. */
export function useLibrary() {
  const [stored, setStored] = useState(loadStored);
  useEffect(() => {
    const update = () => setStored(loadStored());
    window.addEventListener(EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);
  return useMemo(() => {
    const user: Song[] = [];
    for (const s of stored) {
      try {
        const song = importMarkdown(s.source).song;
        const album = s.album ?? song.album ?? NO_ALBUM;
        user.push({ ...song, album, track: s.track ?? song.track });
      } catch {
        /* 해석할 수 없는 자료는 건너뜁니다. */
      }
    }
    // 1) 가져온 곡의 제목이 아직 비어 있는 등록 곡(준비 중)과 같으면 그 자리를 채웁니다.
    //    같은 제목이 여러 앨범에 있으면 앨범 이름이 맞는 쪽, 없으면 첫 자리.
    const builtAlbums: Album[] = builtInAlbums.map((a) => ({ ...a, songs: builtIn.filter((s) => s.album === a.title) }));
    const rest: Song[] = [];
    for (const u of user) {
      const slots = builtAlbums.flatMap((a) => a.songs.map((s, i) => ({ a, i, s }))).filter((x) => x.s.lines.length === 0 && x.s.title === u.title);
      const slot = slots.find((x) => x.a.title === u.album) ?? (u.album === NO_ALBUM ? slots[0] : undefined);
      if (slot) slot.a.songs[slot.i] = { ...u, album: slot.a.title, track: slot.s.track };
      // 2) 등록 앨범과 이름이 같으면 그 앨범 끝에, 아니면 가져온 앨범으로 묶습니다.
      else {
        const same = builtAlbums.find((a) => a.title === u.album);
        if (same) same.songs.push(u);
        else rest.push(u);
      }
    }
    const groups = new Map<string, Song[]>();
    for (const s of rest) {
      const key = s.album ?? NO_ALBUM;
      groups.set(key, [...(groups.get(key) ?? []), s]);
    }
    const userAlbums: Album[] = [...groups.entries()]
      .map(([title, songs]) => ({
        id: `user-album:${title}`,
        title,
        songs: songs.sort((a, b) => (a.track ?? Infinity) - (b.track ?? Infinity)),
      }))
      .sort((a, b) =>
        a.title === NO_ALBUM ? 1 : b.title === NO_ALBUM ? -1 : albumNo(a.title) - albumNo(b.title) || a.title.localeCompare(b.title),
      );
    const albums: Album[] = [...builtAlbums, ...userAlbums];
    return {
      albums,
      all: albums.flatMap((a) => a.songs),
      userIds: new Set(user.map((s) => s.id)),
      userAlbumNames: albums.map((a) => a.title).filter((t) => t !== NO_ALBUM && t !== "샘플"),
    };
  }, [stored]);
}
