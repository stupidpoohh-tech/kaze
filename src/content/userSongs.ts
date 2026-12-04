import { useEffect, useMemo, useState } from "react";
import type { Song } from "./types";
import { songs as builtIn } from "./index";
import { importMarkdown } from "./importMarkdown";

/**
 * 가져온 곡(사용자가 붙여 넣은 학습 자료)은 이 기기의 브라우저에만 저장합니다.
 * 원본 마크다운을 보관하고 열 때마다 다시 해석하므로, 해석 규칙이 나아지면 자동으로 반영됩니다.
 */
const KEY = "kaze:user-songs:v1";
const EVENT = "kaze:user-songs-changed";

export interface StoredSong {
  id: string;
  source: string;
  importedAt: string;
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
export function saveUserSong(source: string): Song {
  const { song } = importMarkdown(source);
  const list = loadStored().filter((s) => s.id !== song.id);
  list.push({ id: song.id, source, importedAt: new Date().toISOString() });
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

/** 등록된 곡 + 가져온 곡. */
export function useAllSongs() {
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
        user.push(importMarkdown(s.source).song);
      } catch {
        /* 해석할 수 없는 자료는 건너뜁니다. */
      }
    }
    return { all: [...user, ...builtIn], userIds: new Set(user.map((s) => s.id)) };
  }, [stored]);
}
