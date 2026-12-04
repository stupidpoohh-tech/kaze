import { useCallback, useEffect, useRef, useState } from "react";

/**
 * 필기 저장 형식.
 * 좌표는 페이지 절대 좌표가 아니라, 획이 연결된 단어(anchor)의 왼쪽 위 모서리를 기준으로
 * 원문 글자 크기(em) 단위로 저장합니다. 화면 폭이 바뀌어 줄바꿈 위치가 달라져도
 * 획은 같은 단어를 따라 움직입니다.
 */
export type Pt = [number, number];
export interface Stroke {
  id: string;
  /** 연결된 단어 ID(소절 안에서 고유). */
  anchor: string;
  /** anchor 단어 기준 좌표(em). */
  pts: Pt[];
  /** 선 굵기(em). */
  w: number;
}
/** 소절 ID → 획 목록 */
export type SongInk = Record<string, Stroke[]>;

const VERSION = 1;
const keyOf = (songId: string) => `kaze:ink:v${VERSION}:${songId}`;

export function loadInk(songId: string): SongInk {
  try {
    const raw = localStorage.getItem(keyOf(songId));
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as SongInk) : {};
  } catch {
    return {};
  }
}

function saveInk(songId: string, ink: SongInk) {
  try {
    const compact: SongInk = {};
    for (const [lineId, strokes] of Object.entries(ink)) if (strokes.length) compact[lineId] = strokes;
    localStorage.setItem(keyOf(songId), JSON.stringify(compact));
  } catch {
    /* 저장 공간이 없으면 조용히 넘어갑니다. */
  }
}

type Op =
  | { kind: "add"; lineId: string; stroke: Stroke }
  | { kind: "remove"; lineId: string; removed: { stroke: Stroke; index: number }[] };

/** 곡 하나의 필기 상태. 변경할 때마다 기기(localStorage)에 자동 저장합니다. */
export function useSongInk(songId: string) {
  const [state, setState] = useState(() => ({ songId, ink: loadInk(songId) }));
  const undoStack = useRef<Op[]>([]);
  const [undoCount, setUndoCount] = useState(0);

  // 곡이 바뀌면 그 곡의 필기를 불러옵니다.
  let ink = state.ink;
  if (state.songId !== songId) {
    ink = loadInk(songId);
    setState({ songId, ink });
  }
  useEffect(() => {
    undoStack.current = [];
    setUndoCount(0);
  }, [songId]);

  const addStroke = useCallback(
    (lineId: string, stroke: Stroke) => {
      setState((prev) => {
        const next = { ...prev.ink, [lineId]: [...(prev.ink[lineId] ?? []), stroke] };
        saveInk(prev.songId, next);
        undoStack.current.push({ kind: "add", lineId, stroke });
        setUndoCount(undoStack.current.length);
        return { ...prev, ink: next };
      });
    },
    [],
  );

  const removeStrokes = useCallback((lineId: string, ids: string[]) => {
    if (!ids.length) return;
    setState((prev) => {
      const list = prev.ink[lineId] ?? [];
      const removed = list.map((stroke, index) => ({ stroke, index })).filter((r) => ids.includes(r.stroke.id));
      if (!removed.length) return prev;
      const next = { ...prev.ink, [lineId]: list.filter((s) => !ids.includes(s.id)) };
      saveInk(prev.songId, next);
      undoStack.current.push({ kind: "remove", lineId, removed });
      setUndoCount(undoStack.current.length);
      return { ...prev, ink: next };
    });
  }, []);

  const undo = useCallback(() => {
    const op = undoStack.current.pop();
    setUndoCount(undoStack.current.length);
    if (!op) return;
    setState((prev) => {
      const list = [...(prev.ink[op.lineId] ?? [])];
      if (op.kind === "add") {
        const i = list.findIndex((s) => s.id === op.stroke.id);
        if (i >= 0) list.splice(i, 1);
      } else {
        for (const r of [...op.removed].sort((a, b) => a.index - b.index)) list.splice(r.index, 0, r.stroke);
      }
      const next = { ...prev.ink, [op.lineId]: list };
      saveInk(prev.songId, next);
      return { ...prev, ink: next };
    });
  }, []);

  return { ink, addStroke, removeStrokes, undo, canUndo: undoCount > 0 };
}
