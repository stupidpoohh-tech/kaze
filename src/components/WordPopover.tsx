import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { GrammarNote, Word } from "../content/types";
import { surface, wordBase, wordReading } from "../content/furigana";

interface Props {
  word: Word;
  grammar: GrammarNote[];
  anchor: () => HTMLElement | null;
  grammarOpen: boolean;
  onToggleGrammar: () => void;
  onClose: () => void;
}

const MARGIN = 8;
const GAP = 8;

/** 누른 단어 바로 곁에 뜨는 뜻풀이. 화면 가장자리에서 잘리지 않도록 위치를 조정합니다. */
export function WordPopover({ word, grammar, anchor, grammarOpen, onToggleGrammar, onClose }: Props) {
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
    let placement: "below" | "above" = spaceBelow >= h || spaceBelow >= spaceAbove ? "below" : "above";
    let top = placement === "below" ? r.bottom + GAP : r.top - GAP - h;
    top = Math.max(topLimit + MARGIN, Math.min(top, bottomLimit - h - MARGIN));
    const arrow = Math.max(14, Math.min(w - 14, r.left + r.width / 2 - left));
    setPos({ left, top, place: placement, arrow });
  };

  useLayoutEffect(place, [word, grammarOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onScroll = () => place();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = new ResizeObserver(onScroll);
    if (ref.current) ro.observe(ref.current);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t || ref.current?.contains(t) || t.closest("[data-word]")) return;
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
      aria-label={`${surface(word.form)} 뜻풀이`}
      style={pos ? { left: pos.left, top: pos.top, ["--arrow" as string]: `${pos.arrow}px` } : { visibility: "hidden" }}
    >
      <dl className="popover__facts">
        <dt>가사 형태</dt>
        <dd className="popover__form" lang="ja">{surface(word.form)}</dd>
        <dt>읽기</dt>
        <dd lang="ja">{wordReading(word)}</dd>
        <dt>기본형</dt>
        <dd lang="ja">{wordBase(word)}</dd>
        <dt>뜻</dt>
        <dd className="popover__meaning">{word.meaning}</dd>
      </dl>
      {grammar.length > 0 && (
        <div className="popover__grammar">
          <button type="button" className="grammar-toggle" aria-expanded={grammarOpen} onClick={onToggleGrammar}>
            <span className="grammar-toggle__chev" aria-hidden="true">{grammarOpen ? "▾" : "▸"}</span>
            문법 보기
          </button>
          {grammarOpen &&
            grammar.map((g) => (
              <div className="grammar-note" key={g.id}>
                <p className="grammar-note__target" lang="ja">{g.target}</p>
                {g.title && <p className="grammar-note__title">{g.title}</p>}
                <p className="grammar-note__text">{g.explanation}</p>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
