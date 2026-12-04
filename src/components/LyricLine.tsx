import { Fragment, memo, useMemo, useRef } from "react";
import type { Line, Token, Word } from "../content/types";
import { isWord } from "../content/types";
import { parseForm, surface } from "../content/furigana";
import { InkLayer } from "../ink/InkLayer";
import type { Tool } from "../ink/InkLayer";
import type { Stroke } from "../ink/store";

export interface Display {
  furigana: boolean;
  pronunciation: boolean;
  translation: boolean;
}

interface Props {
  line: Line;
  display: Display;
  writing: boolean;
  tool: Tool;
  strokes: Stroke[];
  selectedWord?: string;
  highlight?: ReadonlySet<string>;
  onWord: (lineId: string, wordId: string) => void;
  onAddStroke: (lineId: string, s: Stroke) => void;
  onRemoveStrokes: (lineId: string, ids: string[]) => void;
}

/**
 * 줄바꿈 단위 묶기: 짧은 히라가나 단어(조사 등)와 문장부호는 앞 단어에 붙여
 * 'の'나 '。'가 줄 첫머리로 떨어지지 않게 합니다. 데이터나 클릭 단위는 바뀌지 않습니다.
 */
function chunkTokens(tokens: Token[]): Token[][] {
  const out: Token[][] = [];
  for (const t of tokens) {
    const attach =
      out.length > 0 && (!isWord(t) || (t.form.length <= 2 && /^[\u3041-\u309f]+$/.test(t.form)));
    if (attach) out[out.length - 1].push(t);
    else out.push([t]);
  }
  return out;
}

function WordText({ word }: { word: Word }) {
  return (
    <>
      {parseForm(word.form).map((seg, i) =>
        seg.rt ? (
          <ruby key={i}>
            {seg.text}
            <rt>{seg.rt}</rt>
          </ruby>
        ) : (
          <span key={i}>{seg.text}</span>
        ),
      )}
    </>
  );
}

export const LyricLine = memo(function LyricLine({
  line, display, writing, tool, strokes, selectedWord, highlight, onWord, onAddStroke, onRemoveStrokes,
}: Props) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const chunks = useMemo(() => chunkTokens(line.tokens), [line.tokens]);
  const grammarWords = useMemo(
    () => new Set((line.grammar ?? []).flatMap((g) => g.triggers)),
    [line.grammar],
  );

  return (
    <section className="line" data-line={line.id}>
      <div className="line__zone" ref={zoneRef}>
        <p className={`jp ${display.furigana ? "jp--furigana" : ""}`} lang="ja">
          {chunks.map((chunk, ci) => (
            <Fragment key={ci}>
            {ci > 0 && <wbr />}
            <span className="chunk">
              {chunk.map((t, i) => {
                if (!isWord(t)) return <span key={`p${i}`} className="punct">{t.punct}</span>;
                const cls = [
                  "word",
                  grammarWords.has(t.id) ? "word--grammar" : "",
                  selectedWord === t.id ? "word--selected" : "",
                  highlight?.has(t.id) ? "word--span" : "",
                ].join(" ");
                return (
                  <span
                    key={t.id}
                    className={cls}
                    data-word={t.id}
                    role="button"
                    tabIndex={writing ? -1 : 0}
                    aria-label={surface(t.form)}
                    onClick={() => !writing && onWord(line.id, t.id)}
                    onKeyDown={(e) => {
                      if (!writing && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        onWord(line.id, t.id);
                      }
                    }}
                  >
                    <WordText word={t} />
                  </span>
                );
              })}
            </span>
            </Fragment>
          ))}
        </p>
        <InkLayer
          zoneRef={zoneRef}
          strokes={strokes}
          writing={writing}
          tool={tool}
          onAdd={(s) => onAddStroke(line.id, s)}
          onRemove={(ids) => onRemoveStrokes(line.id, ids)}
        />
      </div>
      {(display.pronunciation || display.translation) && (
        <div className="line__aux">
          {display.pronunciation && <p className="pron">{line.pronunciation}</p>}
          {display.translation && <p className="trans">{line.translation}</p>}
        </div>
      )}
    </section>
  );
});
