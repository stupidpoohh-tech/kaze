import { forwardRef, useState } from "react";
import type { Album, Song } from "../content/types";
import { SongBrowser } from "./SongBrowser";

interface Props {
  song: Song;
  albums: Album[];
  pronunciation: boolean;
  onPronunciation: () => void;
  onSong: (id: string) => void;
  onImport: () => void;
}

export const TopBar = forwardRef<HTMLElement, Props>(function TopBar(
  { song, albums, pronunciation, onPronunciation, onSong, onImport }, ref,
) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="topbar" ref={ref}>
      <div className="topbar__row">
        <div className="song-picker">
          <button type="button" className="song-picker__button" aria-haspopup="dialog"
            aria-label={`곡 선택: ${song.title}`} aria-expanded={menuOpen}
            onClick={()=>setMenuOpen(true)}>
            <span className="song-picker__title">{song.title}</span>
            <svg className="song-picker__chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
          </button>
          {menuOpen && <SongBrowser song={song} albums={albums} onSong={onSong}
            onClose={()=>setMenuOpen(false)} onImport={onImport}/>}
        </div>
        {song.format !== "lyrics-only" && <button type="button" className="toggle" aria-pressed={pronunciation} onClick={onPronunciation}>
          <svg className="toggle__check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
          한글 발음
        </button>}
      </div>
    </header>
  );
});
