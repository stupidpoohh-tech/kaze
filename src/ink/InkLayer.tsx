import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import type { Pt, Stroke } from "./store";
import { distToSegment, measure, nearestWord, pathOf } from "./geometry";
import type { Layout } from "./geometry";

export type Tool = "pen" | "eraser" | "laser";

/** 레이저 획이 보이는 시간(ms). 이후 서서히 사라지고 저장되지 않습니다. */
export const LASER_MS = 1400;
const LASER_FADE_MS = 500;

interface Props {
  zoneRef: RefObject<HTMLDivElement | null>;
  strokes: Stroke[];
  writing: boolean;
  tool: Tool;
  onAdd: (s: Stroke) => void;
  onRemove: (ids: string[]) => void;
}

const PEN_WIDTH_EM = 0.085;
const newId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

/** 소절 하나의 필기 레이어. 원문 위에 겹쳐 놓인 SVG입니다. */
export function InkLayer({ zoneRef, strokes, writing, tool, onAdd, onRemove }: Props) {
  const [layout, setLayout] = useState<Layout | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const livePath = useRef<SVGPathElement>(null);
  const live = useRef<{ id: number; pts: [number, number][]; erase: boolean; laser: boolean } | null>(null);
  const [lasers, setLasers] = useState<{ id: string; d: string }[]>([]);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), []);
  const touches = useRef(new Map<number, { x: number; y: number }>());
  const pan = useRef<{ y: number } | null>(null);
  const [erasing, setErasing] = useState<Set<string>>(new Set());

  // 단어 위치 측정: 화면 폭, 글꼴 로딩, 줄바꿈이 바뀔 때마다 다시 잽니다.
  const remeasure = useCallback(() => {
    if (zoneRef.current) setLayout(measure(zoneRef.current));
  }, [zoneRef]);
  useLayoutEffect(remeasure, [remeasure]);
  useEffect(() => {
    const zone = zoneRef.current;
    if (!zone) return;
    const ro = new ResizeObserver(remeasure);
    ro.observe(zone);
    const text = zone.querySelector(".jp");
    if (text) ro.observe(text);
    document.fonts?.ready.then(remeasure);
    window.addEventListener("resize", remeasure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", remeasure);
    };
  }, [zoneRef, remeasure]);

  const toScreen = useCallback(
    (s: Stroke): [number, number][] => {
      if (!layout) return [];
      const b = layout.words.get(s.anchor) ?? layout.words.values().next().value;
      if (!b) return [];
      return s.pts.map(([x, y]) => [b.x + x * layout.em, b.y + y * layout.em]);
    },
    [layout],
  );

  const local = (e: React.PointerEvent | PointerEvent): [number, number] => {
    const r = svgRef.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  const eraseAt = (p: [number, number]) => {
    if (!layout) return;
    const radius = Math.max(12, layout.em * 0.4);
    const hit: string[] = [];
    for (const s of strokes) {
      const pts = toScreen(s);
      for (let i = 0; i < pts.length; i++) {
        const d = distToSegment(p, pts[i], pts[Math.min(i + 1, pts.length - 1)]);
        if (d < radius) { hit.push(s.id); break; }
      }
    }
    if (hit.length) setErasing((prev) => { const n = new Set(prev); hit.forEach((h) => n.add(h)); return n; });
  };

  const cancelLive = () => {
    live.current = null;
    livePath.current?.setAttribute("d", "");
    setErasing(new Set());
  };

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!writing || (e.pointerType === "mouse" && e.button !== 0)) return;
    if (e.pointerType === "touch") {
      touches.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (touches.current.size >= 2) {
        // 두 손가락: 그리던 획을 취소하고 화면을 스크롤합니다.
        cancelLive();
        const ys = [...touches.current.values()].map((t) => t.y);
        pan.current = { y: ys.reduce((a, b) => a + b, 0) / ys.length };
        return;
      }
    }
    if (live.current) return;
    e.preventDefault();
    remeasure();
    svgRef.current?.setPointerCapture(e.pointerId);
    const erase = tool === "eraser" || (e.buttons & 32) !== 0;
    const laser = !erase && tool === "laser";
    const p = local(e);
    live.current = { id: e.pointerId, pts: [p], erase, laser };
    if (erase) eraseAt(p);
    else livePath.current?.setAttribute("d", pathOf([p]));
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === "touch" && touches.current.has(e.pointerId)) {
      touches.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pan.current) {
        const ys = [...touches.current.values()].map((t) => t.y);
        const y = ys.reduce((a, b) => a + b, 0) / ys.length;
        window.scrollBy(0, pan.current.y - y);
        pan.current.y = y;
        return;
      }
    }
    const cur = live.current;
    if (!cur || cur.id !== e.pointerId) return;
    const events = e.nativeEvent.getCoalescedEvents?.() ?? [e.nativeEvent];
    for (const ev of events.length ? events : [e.nativeEvent]) {
      const p = local(ev);
      if (cur.erase) eraseAt(p);
      else cur.pts.push(p);
    }
    if (!cur.erase) livePath.current?.setAttribute("d", pathOf(cur.pts));
  };

  const finish = (e: React.PointerEvent<SVGSVGElement>, cancelled = false) => {
    if (e.pointerType === "touch") {
      touches.current.delete(e.pointerId);
      if (pan.current) {
        if (touches.current.size === 0) pan.current = null;
        return;
      }
    }
    const cur = live.current;
    if (!cur || cur.id !== e.pointerId) return;
    live.current = null;
    if (cur.erase) {
      if (!cancelled && erasing.size) onRemove([...erasing]);
      setErasing(new Set());
      return;
    }
    livePath.current?.setAttribute("d", "");
    if (cur.laser) {
      if (cancelled) return;
      const id = newId();
      setLasers((l) => [...l, { id, d: pathOf(cur.pts) }]);
      timers.current.push(window.setTimeout(() => setLasers((l) => l.filter((x) => x.id !== id)), LASER_MS + LASER_FADE_MS));
      return;
    }
    if (cancelled || !layout) return;
    const anchor = nearestWord(layout, cur.pts);
    if (!anchor) return;
    const pts: Pt[] = cur.pts.map(([x, y]) => [
      +((x - anchor.x) / layout.em).toFixed(3),
      +((y - anchor.y) / layout.em).toFixed(3),
    ]);
    onAdd({ id: newId(), anchor: anchor.id, pts, w: PEN_WIDTH_EM });
  };

  const em = layout?.em ?? 24;
  return (
    <svg
      ref={svgRef}
      className={`ink ${writing ? "ink--writing" : ""} ${tool === "eraser" ? "ink--eraser" : ""} ${tool === "laser" ? "ink--laser" : ""}`}
      aria-hidden="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={(e) => finish(e)}
      onPointerCancel={(e) => finish(e, true)}
    >
      {strokes.map((s) => (
        <path
          key={s.id}
          data-stroke={s.id}
          data-stroke-anchor={s.anchor}
          d={pathOf(toScreen(s))}
          strokeWidth={s.w * em}
          className={erasing.has(s.id) ? "ink__stroke ink__stroke--erasing" : "ink__stroke"}
        />
      ))}
      {lasers.map((l) => (
        <path
          key={l.id}
          d={l.d}
          className="ink__laser ink__laser--fading"
          strokeWidth={PEN_WIDTH_EM * em * 1.6}
          style={{ animationDelay: `${LASER_MS}ms`, animationDuration: `${LASER_FADE_MS}ms` }}
        />
      ))}
      <path
        ref={livePath}
        className={tool === "laser" ? "ink__laser" : "ink__stroke"}
        strokeWidth={PEN_WIDTH_EM * em * (tool === "laser" ? 1.6 : 1)}
      />
    </svg>
  );
}
