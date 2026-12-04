import { forwardRef, useEffect, useRef, useState } from "react";
import type { Song } from "../content/types";
import type { Display } from "./LyricLine";

export type Mode = "read" | "write";

interface Props {
  song: Song;
  songs: Song[];
  mode: Mode;
  display: Display;
  onMode: (m: Mode) => void;
  onDisplay: (key: keyof Display) => void;
  onSong: (id: string) => void;
  onImport: () => void;
}

const TOGGLES: { key: keyof Display; label: string }[] = [
  { key: "furigana", label: "히라가나" },
  { key: "pronunciation", label: "한글 발음" },
  { key: "translation", label: "번역" },
];

export const TopBar = forwardRef<HTMLElement, Props>(function TopBar(
  { song, songs, mode, display, onMode, onDisplay, onSong, onImport },
  ref,
) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header className="topbar" ref={ref}>
      <div className="topbar__row">
        <div className="song-picker" ref={menuRef}>
          <button
            type="button"
            className="song-picker__button"
            aria-haspopup="listbox"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="song-picker__title">{song.title}</span>
            <svg className="song-picker__chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
          </button>
          {menuOpen && (
            <ul className="song-menu" role="listbox" aria-label="곡 목록">
              {songs.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={s.id === song.id}
                    className="song-menu__item"
                    onClick={() => {
                      setMenuOpen(false);
                      onSong(s.id);
                    }}
                  >
                    <span className="song-menu__no">{String(i + 1).padStart(2, "0")}</span>
                    <span className="song-menu__text">
                      <span className="song-menu__title">{s.title}</span>
                      {s.album && <span className="song-menu__album">{s.album}</span>}
                    </span>
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  className="song-menu__import"
                  onClick={() => {
                    setMenuOpen(false);
                    onImport();
                  }}
                >
                  ＋ 가사 자료 가져오기
                </button>
              </li>
            </ul>
          )}
        </div>
        <div className="segmented" role="radiogroup" aria-label="모드">
          {(["read", "write"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              className="segmented__item"
              onClick={() => onMode(m)}
            >
              {m === "read" ? "읽기" : "필기"}
            </button>
          ))}
        </div>
      </div>
      <div className="topbar__row topbar__row--toggles" role="group" aria-label="표시 옵션">
        {TOGGLES.map((t) => (
          <button
            key={t.key}
            type="button"
            className="toggle"
            aria-pressed={display[t.key]}
            onClick={() => onDisplay(t.key)}
          >
            <svg className="toggle__check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
            {t.label}
          </button>
        ))}
      </div>
    </header>
  );
});
