import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { GrammarNote } from "../content/types";

interface Props {
  notes: GrammarNote[];
  anchor: () => HTMLElement | null;
  onClose: () => void;
}

const MARGIN = 8;
const GAP = 8;

/** 문법 표현을 누르면 바로 곁에 뜨는 문법 설명. 화면 가장자리에서 잘리지 않도록 위치를 조정합니다. */
export function GrammarPopover({ notes, anchor, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number; place: "below" | "above"; arrow: number } | null>(null);

  const place = () => {
    const el = anchor();
    const pop = ref.current;
    if (!el || !pop) return;
    const r = el.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const css = getComputedStyle(document.documentElement);
    const topLimit = parseFloat(css.getPropertyValue("--header-h")) || 0;
    const bottomLimit = vh - (parseFloat(css.getPropertyValue("--footer-h")) || 0);
    const w = pop.offsetWidth;
    const h = pop.offsetHeight;
    let left = r.left + r.width / 2 - w / 2;
    left = Math.max(MARGIN, Math.min(left, vw - w - MARGIN));
    const spaceBelow = bottomLimit - r.bottom - GAP - MARGIN;
    const spaceAbove = r.top - topLimit - GAP - MARGIN;
    const placement: "below" | "above" = spaceBelow >= h || spaceBelow >= spaceAbove ? "below" : "above";
    let top = placement === "below" ? r.bottom + GAP : r.top - GAP - h;
    top = Math.max(topLimit + MARGIN, Math.min(top, bottomLimit - h - MARGIN));
    const arrow = Math.max(14, Math.min(w - 14, r.left + r.width / 2 - left));
    setPos({ left, top, place: placement, arrow });
  };

  useLayoutEffect(place, [notes]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onScroll = () => place();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = new ResizeObserver(onScroll);
    if (ref.current) ro.observe(ref.current);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t || ref.current?.contains(t) || t.closest(".word--grammar")) return;
      onClose();
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown, true);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown, true);
      ro.disconnect();
    };
  });

  return (
    <div
      ref={ref}
      className={`popover popover--${pos?.place ?? "below"}`}
      role="dialog"
      aria-label="문법 설명"
      style={pos ? { left: pos.left, top: pos.top, ["--arrow" as string]: `${pos.arrow}px` } : { visibility: "hidden" }}
    >
      {notes.map((g) => (
        <div className="grammar-note" key={g.id}>
          <p className="grammar-note__target" lang="ja">{g.target}</p>
          {g.title && <p className="grammar-note__title">{g.title}</p>}
          <p className="grammar-note__text">{g.explanation}</p>
        </div>
      ))}
    </div>
  );
}
