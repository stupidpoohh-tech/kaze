import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import "./components/SongSections.css";
import { ImportDialog } from "./components/ImportDialog";
import { deleteUserSong, saveUserSong, useLibrary } from "./content/userSongs";
import { LyricLine } from "./components/LyricLine";
import type { Display } from "./components/LyricLine";
import { TopBar } from "./components/TopBar";
import { GrammarPopover } from "./components/GrammarPopover";
import { WriteBar } from "./components/WriteBar";
import type { Tool } from "./ink/InkLayer";
import { useSongInk } from "./ink/store";

const PRON_KEY = "kaze:pronunciation:v1";
const LAST_SONG_KEY = "kaze:last-song:v1";
const songIdFromHash = () => /^#\/songs\/([^/?#]+)/.exec(location.hash)?.[1];

interface Selection { lineId: string; wordId: string }

export default function App() {
  const { albums, all: songs, userIds, userAlbumNames } = useLibrary();
  const findSong = (id: string | null | undefined) => songs.find((s) => s.id === id) ?? songs[0];
  const [songId, setSongId] = useState(
    // 처음에는 가사 자료가 있는 첫 곡을 엽니다.
    () => songIdFromHash() ?? localStorage.getItem(LAST_SONG_KEY) ?? (songs.find((s) => s.lines.length) ?? songs[0]).id,
  );
  const song = findSong(songId);
  const [importOpen, setImportOpen] = useState(false);
  useEffect(() => {
    try { localStorage.setItem(LAST_SONG_KEY, song.id); } catch { /* 무시 */ }
  }, [song.id]);
  const [writing, setWriting] = useState(false);
  const [tool, setTool] = useState<Tool>("pen");
  // 히라가나와 번역은 항상 표시하고, 한글 발음만 켜고 끕니다.
  const [pronunciation, setPronunciation] = useState(() => localStorage.getItem(PRON_KEY) === "1");
  const display: Display = useMemo(() => ({ furigana: true, translation: true, pronunciation }), [pronunciation]);
  const [sel, setSel] = useState<Selection | null>(null);
  const { ink, addStroke, removeStrokes, undo, canUndo } = useSongInk(song.id);

  const headerRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const pendingAnchor = useRef<{ lineId: string; top: number } | null>(null);

  // 주소(#/songs/<id>)와 곡 선택을 맞춥니다.
  useEffect(() => {
    const onHash = () => {
      const id = songIdFromHash();
      if (id) setSongId(id);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const selectSong = (id: string) => {
    setSel(null);
    if (id !== songId) {
      location.hash = `#/songs/${id}`;
      setSongId(id);
      window.scrollTo(0, 0);
    }
  };

  useEffect(() => localStorage.setItem(PRON_KEY, pronunciation ? "1" : "0"), [pronunciation]);

  // 상단·하단 도구의 높이를 CSS 변수로 공유합니다(팝오버 위치, 스크롤 기준).
  useLayoutEffect(() => {
    const root = document.documentElement;
    const update = () => {
      root.style.setProperty("--header-h", `${headerRef.current?.offsetHeight ?? 0}px`);
      root.style.setProperty("--footer-h", `${footerRef.current?.offsetHeight ?? 0}px`);
    };
    update();
    const ro = new ResizeObserver(update);
    if (headerRef.current) ro.observe(headerRef.current);
    if (footerRef.current) ro.observe(footerRef.current);
    return () => ro.disconnect();
  }, [writing]);

  /** 지금 읽고 있는 소절(상단 도구 바로 아래에 걸친 첫 소절). */
  const currentLine = () => {
    const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 0;
    const zones = [...document.querySelectorAll<HTMLElement>(".line")];
    for (const el of zones) {
      const zone = el.querySelector<HTMLElement>(".line__zone")!;
      const r = zone.getBoundingClientRect();
      if (r.bottom > headerBottom + 4) return { el, zone, index: zones.indexOf(el), top: r.top, zones };
    }
    return null;
  };
  const keepCurrentLine = () => {
    const cur = currentLine();
    if (cur) pendingAnchor.current = { lineId: cur.el.dataset.line!, top: cur.top };
  };

  const togglePronunciation = () => {
    keepCurrentLine();
    setPronunciation((p) => !p);
  };
  const toggleWriting = () => {
    keepCurrentLine();
    setSel(null);
    setWriting((w) => !w);
  };

  // 표시나 모드를 바꾼 뒤에도 읽던 소절이 같은 높이에 머물도록 스크롤을 보정합니다.
  useLayoutEffect(() => {
    const a = pendingAnchor.current;
    pendingAnchor.current = null;
    if (!a) return;
    const zone = document.querySelector<HTMLElement>(`.line[data-line="${a.lineId}"] .line__zone`);
    if (!zone) return;
    const delta = zone.getBoundingClientRect().top - a.top;
    if (Math.abs(delta) > 0.5) window.scrollBy(0, delta);
  }, [pronunciation, writing]);

  const step = (dir: -1 | 1) => {
    const cur = currentLine();
    if (!cur) return;
    const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 0;
    let target = cur.index + dir;
    if (dir === -1 && cur.top < headerBottom - 4) target = cur.index;
    const el = cur.zones[Math.max(0, Math.min(target, cur.zones.length - 1))];
    const top = el.getBoundingClientRect().top + window.scrollY - headerBottom - 12;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const onWord = useCallback((lineId: string, wordId: string) => setSel({ lineId, wordId }), []);

  const selection = useMemo(() => {
    if (!sel) return null;
    const line = song.lines.find((l) => l.id === sel.lineId);
    const notes = (line?.grammar ?? []).filter((g) => g.triggers.includes(sel.wordId));
    if (!line || !notes.length) return null;
    const span = new Set<string>(notes.flatMap((g) => g.span ?? g.triggers));
    return { line, wordId: sel.wordId, notes, span };
  }, [sel, song]);

  return (
    <div className={`app ${writing ? "app--writing" : ""}`}>
      <TopBar
        ref={headerRef}
        song={song}
        albums={albums}
        pronunciation={pronunciation}
        onPronunciation={togglePronunciation}
        onSong={selectSong}
        onImport={() => setImportOpen(true)}
      />
      <main className="sheet" aria-label={`${song.title} 가사`}>
        {song.lines.map((line) => (
          <Fragment key={`${song.id}/${line.id}`}>
            {song.sections?.filter((section) => section.startLineId === line.id).map((section) => (
              <h2 className="song-section-title" key={section.startLineId}>{section.title}</h2>
            ))}
          <LyricLine
            line={line}
            originalOnly={song.format === "lyrics-only"}
            display={display}
            writing={writing}
            tool={tool}
            strokes={ink[line.id] ?? EMPTY}
            selectedWord={selection?.line.id === line.id ? selection.wordId : undefined}
            highlight={selection?.line.id === line.id ? selection.span : undefined}
            onWord={onWord}
            onAddStroke={addStroke}
            onRemoveStrokes={removeStrokes}
          />
          </Fragment>
        ))}
        {song.lines.length === 0 && (
          <div className="empty">
            <p className="empty__title">가사 자료 준비 중</p>
            <p>곡 제목 메뉴의 ‘가사 자료 가져오기’로 이 곡의 자료를 넣으면 여기에 표시됩니다.</p>
          </div>
        )}
        {writing && song.lines.length > 0 && <p className="sheet__hint">오른쪽 여백이나 소절 사이를 끌면 스크롤됩니다. 가사 위에서는 두 손가락으로도 스크롤할 수 있습니다. 레이저로 쓴 표시는 잠시 뒤 사라지고 저장되지 않습니다.</p>}
      </main>
      {writing && <div className="scroll-handle" aria-hidden="true" />}
      {writing && <WriteBar ref={footerRef} tool={tool} canUndo={canUndo} onTool={setTool} onUndo={undo} onStep={step} />}
      <button
        type="button"
        className="pen-fab"
        aria-pressed={writing}
        aria-label={writing ? "필기 끝내기" : "필기하기"}
        title={writing ? "필기 끝내기" : "필기하기"}
        onClick={toggleWriting}
      >
        {writing ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.2-4.6L15.8 4.8a2 2 0 012.8 0l.6.6a2 2 0 010 2.8L8.6 18.8z" /><path d="M13.5 7l3.5 3.5" /></svg>
        )}
      </button>
      {importOpen && (
        <ImportDialog
          userSongs={songs.filter((s) => userIds.has(s.id))}
          albumNames={userAlbumNames}
          onClose={() => setImportOpen(false)}
          onSave={(source, album, track) => {
            const saved = saveUserSong(source, album, track);
            setImportOpen(false);
            selectSong(saved.id);
          }}
          onDelete={(id) => deleteUserSong(id)}
        />
      )}
      {selection && !writing && (
        <GrammarPopover
          key={`${selection.line.id}/${selection.wordId}`}
          notes={selection.notes}
          anchor={() => document.querySelector(`.line[data-line="${selection.line.id}"] [data-word="${selection.wordId}"]`)}
          onClose={() => setSel(null)}
        />
      )}
    </div>
  );
}

const EMPTY: never[] = [];
