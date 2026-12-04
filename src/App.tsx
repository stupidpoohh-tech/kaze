import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ImportDialog } from "./components/ImportDialog";
import { deleteUserSong, saveUserSong, useAllSongs } from "./content/userSongs";
import { isWord } from "./content/types";
import { LyricLine } from "./components/LyricLine";
import type { Display } from "./components/LyricLine";
import { TopBar } from "./components/TopBar";
import type { Mode } from "./components/TopBar";
import { WordPopover } from "./components/WordPopover";
import { WriteBar } from "./components/WriteBar";
import type { Tool } from "./ink/InkLayer";
import { useSongInk } from "./ink/store";

const DISPLAY_KEY = "kaze:display:v1";
const LAST_SONG_KEY = "kaze:last-song:v1";
const songIdFromHash = () => /^#\/songs\/([^/?#]+)/.exec(location.hash)?.[1];

function loadDisplay(): Display {
  try {
    const d = JSON.parse(localStorage.getItem(DISPLAY_KEY) ?? "null");
    if (d && typeof d === "object") return { furigana: !!d.furigana, pronunciation: !!d.pronunciation, translation: !!d.translation };
  } catch { /* 기본값 사용 */ }
  return { furigana: false, pronunciation: false, translation: false };
}

interface Selection { lineId: string; wordId: string }

export default function App() {
  const { all: songs, userIds } = useAllSongs();
  const findSong = (id: string | null | undefined) => songs.find((s) => s.id === id) ?? songs[0];
  const [songId, setSongId] = useState(
    () => songIdFromHash() ?? localStorage.getItem(LAST_SONG_KEY) ?? songs[0].id,
  );
  const song = findSong(songId);
  const [importOpen, setImportOpen] = useState(false);
  useEffect(() => {
    try { localStorage.setItem(LAST_SONG_KEY, song.id); } catch { /* 무시 */ }
  }, [song.id]);
  const [mode, setMode] = useState<Mode>("read");
  const [tool, setTool] = useState<Tool>("pen");
  const [display, setDisplay] = useState<Display>(loadDisplay);
  const [sel, setSel] = useState<Selection | null>(null);
  const [grammarOpen, setGrammarOpen] = useState(false);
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

  useEffect(() => localStorage.setItem(DISPLAY_KEY, JSON.stringify(display)), [display]);

  // 상단·하단 도구의 높이를 CSS 변수로 공유합니다(뜻풀이 위치, 스크롤 기준).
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
  }, [mode]);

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

  const toggleDisplay = (key: keyof Display) => {
    const cur = currentLine();
    if (cur) pendingAnchor.current = { lineId: cur.el.dataset.line!, top: cur.top };
    setDisplay((d) => ({ ...d, [key]: !d[key] }));
  };

  // 표시 옵션을 바꾼 뒤에도 읽던 소절이 같은 높이에 머물도록 스크롤을 보정합니다.
  useLayoutEffect(() => {
    const a = pendingAnchor.current;
    pendingAnchor.current = null;
    if (!a) return;
    const zone = document.querySelector<HTMLElement>(`.line[data-line="${a.lineId}"] .line__zone`);
    if (!zone) return;
    const delta = zone.getBoundingClientRect().top - a.top;
    if (Math.abs(delta) > 0.5) window.scrollBy(0, delta);
  }, [display]);

  const changeMode = (m: Mode) => {
    setSel(null);
    setMode(m);
  };

  const step = (dir: -1 | 1) => {
    const cur = currentLine();
    if (!cur) return;
    const headerBottom = headerRef.current?.getBoundingClientRect().bottom ?? 0;
    // 현재 소절의 윗부분이 이미 가려져 있으면 '이전'은 그 소절의 시작으로 돌아갑니다.
    let target = cur.index + dir;
    if (dir === -1 && cur.top < headerBottom - 4) target = cur.index;
    const el = cur.zones[Math.max(0, Math.min(target, cur.zones.length - 1))];
    const top = el.getBoundingClientRect().top + window.scrollY - headerBottom - 12;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const onWord = useCallback((lineId: string, wordId: string) => {
    setSel((s) => (s && s.lineId === lineId && s.wordId === wordId ? s : { lineId, wordId }));
    setGrammarOpen(false);
  }, []);
  const onAddStroke = addStroke;
  const onRemoveStrokes = removeStrokes;

  const selection = useMemo(() => {
    if (!sel) return null;
    const line = song.lines.find((l) => l.id === sel.lineId);
    const word = line?.tokens.filter(isWord).find((w) => w.id === sel.wordId);
    if (!line || !word) return null;
    const grammar = (line.grammar ?? []).filter((g) => g.triggers.includes(word.id));
    const span = new Set<string>(grammarOpen ? grammar.flatMap((g) => g.span ?? g.triggers) : []);
    return { line, word, grammar, span };
  }, [sel, song, grammarOpen]);

  const writing = mode === "write";
  return (
    <div className={`app ${writing ? "app--writing" : ""}`}>
      <TopBar
        ref={headerRef}
        song={song}
        songs={songs}
        mode={mode}
        display={display}
        onMode={changeMode}
        onDisplay={toggleDisplay}
        onSong={selectSong}
        onImport={() => setImportOpen(true)}
      />
      <main className="sheet" aria-label={`${song.title} 가사`}>
        {song.lines.map((line) => (
          <LyricLine
            key={`${song.id}/${line.id}`}
            line={line}
            display={display}
            writing={writing}
            tool={tool}
            strokes={ink[line.id] ?? EMPTY}
            selectedWord={selection?.line.id === line.id ? selection.word.id : undefined}
            highlight={selection?.line.id === line.id ? selection.span : undefined}
            onWord={onWord}
            onAddStroke={onAddStroke}
            onRemoveStrokes={onRemoveStrokes}
          />
        ))}
        {writing && <p className="sheet__hint">오른쪽 여백이나 소절 사이를 끌면 스크롤됩니다. 가사 위에서는 두 손가락으로도 스크롤할 수 있습니다. 레이저로 쓴 표시는 잠시 뒤 사라지고 저장되지 않습니다.</p>}
      </main>
      {writing && <div className="scroll-handle" aria-hidden="true" />}
      {writing && <WriteBar ref={footerRef} tool={tool} canUndo={canUndo} onTool={setTool} onUndo={undo} onStep={step} />}
      {importOpen && (
        <ImportDialog
          userSongs={songs.filter((s) => userIds.has(s.id))}
          onClose={() => setImportOpen(false)}
          onSave={(source) => {
            const saved = saveUserSong(source);
            setImportOpen(false);
            selectSong(saved.id);
          }}
          onDelete={(id) => deleteUserSong(id)}
        />
      )}
      {selection && !writing && (
        <WordPopover
          key={`${selection.line.id}/${selection.word.id}`}
          word={selection.word}
          grammar={selection.grammar}
          anchor={() => document.querySelector(`.line[data-line="${selection.line.id}"] [data-word="${selection.word.id}"]`)}
          grammarOpen={grammarOpen}
          onToggleGrammar={() => setGrammarOpen((o) => !o)}
          onClose={() => setSel(null)}
        />
      )}
    </div>
  );
}

const EMPTY: never[] = [];
