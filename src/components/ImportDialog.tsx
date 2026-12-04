import { useEffect, useMemo, useRef, useState } from "react";
import { importMarkdown, metaOf } from "../content/importMarkdown";
import type { Song } from "../content/types";

interface Props {
  userSongs: Song[];
  albumNames: string[];
  onSave: (source: string, album?: string, track?: number) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

/** 학습 자료(마크다운 표)를 붙여 넣거나 파일로 불러와 곡으로 저장합니다. */
export function ImportDialog({ userSongs, albumNames, onSave, onDelete, onClose }: Props) {
  const [source, setSource] = useState("");
  const [album, setAlbum] = useState("");
  const [track, setTrack] = useState("");
  // 자료 안에 "앨범: …", "트랙: n" 줄이 있으면 미리 채웁니다.
  useEffect(() => {
    const m = metaOf(source);
    if (m.album) setAlbum(m.album);
    if (m.track) setTrack(String(m.track));
  }, [source]);
  const fileRef = useRef<HTMLInputElement>(null);
  const result = useMemo(() => {
    if (!source.trim()) return null;
    try {
      return importMarkdown(source);
    } catch (e) {
      return { error: String(e) } as const;
    }
  }, [source]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const ok = result && !("error" in result) && result.stats.lines > 0 ? result : null;
  const exists = ok && userSongs.some((s) => s.id === ok.song.id);

  return (
    <div className="dialog-backdrop" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog" role="dialog" aria-modal="true" aria-label="가사 자료 가져오기">
        <div className="dialog__head">
          <h2>가사 자료 가져오기</h2>
          <button type="button" className="dialog__close" aria-label="닫기" onClick={onClose}>✕</button>
        </div>
        <p className="dialog__note">
          소절 표(줄·원문·히라가나·한글 발음·해석), 단어 표(누를 단어·읽기·기본형·뜻), 문법 표(클릭할 표현·제목·설명)가
          든 마크다운을 붙여 넣으세요. 자료는 이 기기의 브라우저에만 저장됩니다.
        </p>
        <textarea
          className="dialog__source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          placeholder="# 〈곡 제목〉 가사 학습 자료&#10;&#10;| 줄 | 원문 | 히라가나 | 한글 발음 | 해석 |&#10;|---|---|---|---|---|&#10;| 01 | … | … | … | … |"
          spellCheck={false}
          aria-label="자료 붙여 넣기"
        />
        <div className="dialog__row">
          <button type="button" className="btn" onClick={() => fileRef.current?.click()}>파일 선택</button>
          <input
            ref={fileRef}
            type="file"
            accept=".md,.markdown,.txt,text/markdown,text/plain"
            hidden
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (f) setSource(await f.text());
              e.target.value = "";
            }}
          />
          {source && <button type="button" className="btn" onClick={() => setSource("")}>지우기</button>}
        </div>

        <div className="dialog__meta">
          <label className="field field--grow">
            <span>앨범</span>
            <input
              list="album-names"
              value={album}
              onChange={(e) => setAlbum(e.target.value)}
              placeholder="예: 1집 · 앨범명"
            />
            <datalist id="album-names">{albumNames.map((a) => <option key={a} value={a} />)}</datalist>
          </label>
          <label className="field">
            <span>트랙</span>
            <input inputMode="numeric" value={track} onChange={(e) => setTrack(e.target.value.replace(/\D/g, ""))} placeholder="1" />
          </label>
        </div>
        <p className="dialog__hint">앨범 이름을 "1집", "2집"처럼 숫자로 시작하면 그 순서로 정렬됩니다.</p>

        {result && "error" in result && <p className="dialog__warn">해석하지 못했습니다: {result.error}</p>}
        {result && !("error" in result) && (
          <div className="dialog__preview" aria-live="polite">
            <p>
              <strong>{result.song.title}</strong> · 소절 {result.stats.lines} · 단어 {result.stats.words} · 문법 {result.stats.grammar}
            </p>
            {result.warnings.length > 0 && (
              <details className="dialog__warnings">
                <summary>확인할 점 {result.warnings.length}건</summary>
                <ul>{result.warnings.map((w, i) => <li key={i}>{w}</li>)}</ul>
              </details>
            )}
          </div>
        )}
        <div className="dialog__actions">
          <button type="button" className="btn btn--primary" disabled={!ok} onClick={() => ok && onSave(source, album, track ? parseInt(track, 10) : undefined)}>
            {exists ? "덮어쓰고 열기 (필기 유지)" : "저장하고 열기"}
          </button>
        </div>

        {userSongs.length > 0 && (
          <div className="dialog__saved">
            <h3>이 기기에 저장된 곡</h3>
            <ul>
              {userSongs.map((s) => (
                <li key={s.id}>
                  <span>{s.album ? `${s.album} › ` : ""}{s.title}</span>
                  <button
                    type="button"
                    className="btn btn--small"
                    onClick={() => {
                      if (confirm(`'${s.title}'과 이 곡의 필기를 이 기기에서 삭제할까요?`)) onDelete(s.id);
                    }}
                  >
                    삭제
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
