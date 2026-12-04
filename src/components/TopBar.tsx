import { forwardRef, useEffect, useRef, useState } from "react";
import type { Album, Song } from "../content/types";

interface Props {
  song: Song;
  albums: Album[];
  pronunciation: boolean;
  onPronunciation: () => void;
  onSong: (id: string) => void;
  onImport: () => void;
}

/** 상단: 왼쪽 곡 제목(누르면 앨범 > 곡 목록), 오른쪽 한글 발음 켜기/끄기. */
export const TopBar = forwardRef<HTMLElement, Props>(function TopBar(
  { song, albums, pronunciation, onPronunciation, onSong, onImport },
  ref,
) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    // 목록을 열면 지금 곡이 보이도록 스크롤합니다.
    menuRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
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
            <div className="song-menu" role="listbox" aria-label="곡 목록">
              {albums.map((album) => (
                <section className="song-menu__album" key={album.id} aria-label={album.title}>
                  <h3 className="song-menu__album-title">{album.title}</h3>
                  <ul>
                    {album.songs.map((s, i) => (
                      <li key={s.id}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={s.id === song.id}
                          className={`song-menu__item ${s.lines.length === 0 ? "song-menu__item--todo" : ""}`}
                          onClick={() => {
                            setMenuOpen(false);
                            onSong(s.id);
                          }}
                        >
                          <span className="song-menu__no">{String(s.track ?? i + 1).padStart(2, "0")}</span>
                          <span className="song-menu__title">{s.title}</span>
                          {s.lines.length === 0 && <span className="song-menu__todo">준비 중</span>}
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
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
            </div>
          )}
        </div>
        <button type="button" className="toggle" aria-pressed={pronunciation} onClick={onPronunciation}>
          <svg className="toggle__check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
          한글 발음
        </button>
      </div>
    </header>
  );
});
