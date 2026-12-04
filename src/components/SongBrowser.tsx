import { useEffect, useId, useRef, useState } from "react";
import type { Album, Song } from "../content/types";
import { songResults } from "../content/songSearch";
import "./SongBrowser.css";

interface Props {
  albums: Album[];
  song: Song;
  onClose: () => void;
  onSong: (id: string) => void;
  onImport: () => void;
}

export function SongBrowser({ albums, song, onClose, onSong, onImport }: Props) {
  const currentAlbum = albums.find(a => a.songs.some(s => s.id === song.id)) ?? albums[0];
  const [albumId, setAlbumId] = useState(currentAlbum?.id ?? "");
  const [query, setQuery] = useState("");
  const [readyOnly, setReadyOnly] = useState(true);
  const dialog = useRef<HTMLDialogElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const headingId = useId();
  const album = albums.find(a => a.id === albumId) ?? albums[0];
  const rows = songResults(albums, albumId, query, readyOnly);
  const searching = query.trim().length > 0;

  useEffect(() => {
    const el = dialog.current!;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    el.showModal();
    el.querySelector<HTMLButtonElement>(".song-browser__close")?.focus();
    return () => {
      el.close();
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);

  useEffect(() => {
    if (results.current) results.current.scrollTop = 0;
    results.current?.querySelector<HTMLElement>('[aria-current="true"]')?.scrollIntoView({ block: "nearest" });
  }, [albumId, query, readyOnly]);

  const selectAlbum = (id: string) => { setAlbumId(id); setQuery(""); };
  return (
    <dialog
      className="song-browser"
      ref={dialog}
      aria-labelledby={headingId}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="song-browser__surface">
        <header className="song-browser__head">
          <div><h2 id={headingId}>곡 선택</h2><p>앨범으로 찾거나, 곡 제목을 검색하세요.</p></div>
          <button className="song-browser__close" type="button" aria-label="곡 선택 닫기" onClick={onClose}>×</button>
        </header>
        <div className="song-browser__search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
          <input type="search" aria-label="전체 곡 검색" placeholder="전체 곡 검색" value={query} onChange={e=>setQuery(e.target.value)} />
          {query && <button type="button" onClick={()=>setQuery("")} aria-label="검색어 지우기">×</button>}
        </div>
        <div className="song-browser__body">
          <nav className="song-browser__albums" aria-label="앨범 선택">
            <p className="song-browser__eyebrow">앨범</p>
            {albums.map(a => {
              const ready = a.songs.filter(s=>s.lines.length > 0).length;
              return <button type="button" key={a.id}
                className="song-browser__album"
                aria-pressed={!searching && a.id === albumId}
                onClick={()=>selectAlbum(a.id)}>
                <span>{a.title}</span>
                <small>가사 {ready} / {a.songs.length}곡</small>
              </button>;
            })}
          </nav>
          <section className="song-browser__tracks" aria-label={searching ? "전체 검색 결과" : album?.title}>
            <label className="song-browser__mobile-album">
              <span>앨범 선택</span>
              <select value={albumId} onChange={e=>selectAlbum(e.target.value)}>
                {albums.map(a=><option key={a.id} value={a.id}>{a.title} · 가사 {a.songs.filter(s=>s.lines.length).length}곡</option>)}
              </select>
            </label>
            <div className="song-browser__list-head">
              <div><h3>{searching ? "전체 검색 결과" : album?.title}</h3><span aria-live="polite">{rows.length}곡</span></div>
              <label><input type="checkbox" checked={readyOnly} onChange={e=>setReadyOnly(e.target.checked)}/>가사 있는 곡만</label>
            </div>
            <div className="song-browser__results" ref={results}>
              {rows.length ? <ul>
                {rows.map(({ song: s, album: a, track }) => <li key={a.id + "/" + s.id}>
                  <button type="button" className="song-browser__track"
                    aria-current={s.id === song.id ? "true" : undefined}
                    disabled={!s.lines.length}
                    onClick={()=>{onSong(s.id);onClose();}}>
                    <span className="song-browser__number">{String(track).padStart(2,"0")}</span>
                    <span className="song-browser__track-name"><strong>{s.title}</strong>{searching && <small>{a.title}</small>}</span>
                    <span className="song-browser__state">{!s.lines.length ? "준비 중" : s.id === song.id ? "읽는 중" : "↗"}</span>
                  </button>
                </li>)}
              </ul> : <div className="song-browser__empty">
                <p>{searching ? "검색 결과가 없습니다." : "아직 등록된 가사가 없습니다."}</p>
                <span>{searching ? "다른 제목으로 검색하거나 필터를 해제해 보세요." : "다른 앨범을 선택하거나 가사 자료를 가져올 수 있습니다."}</span>
                {readyOnly && <button type="button" onClick={()=>setReadyOnly(false)}>준비 중인 곡도 보기</button>}
              </div>}
            </div>
          </section>
        </div>
        <footer className="song-browser__footer">
          <span>준비 중인 곡은 가사를 추가하면 열립니다.</span>
          <button type="button" onClick={()=>{onClose();onImport();}}>＋ 가사 자료 가져오기</button>
        </footer>
      </div>
    </dialog>
  );
}
