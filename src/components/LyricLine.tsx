import { Fragment, memo, useMemo, useRef } from "react";
import type { Line, Token } from "../content/types";
import { isPlain, isWord } from "../content/types";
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
  originalOnly?: boolean;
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
  const short = (text: string) => text.length <= 2 && /^[\u3041-\u309f、。！？!?,.)）」』]+$/.test(text);
  for (const t of tokens) {
    const text = isWord(t) ? t.form : isPlain(t) ? surface(t.plain) : t.punct;
    const attach = out.length > 0 && (("punct" in t && !/\s/.test(text)) || short(text));
    if (attach) out[out.length - 1].push(t);
    else out.push([t]);
  }
  return out;
}

/** 공백이 든 긴 조각은 그 안에서도 줄을 바꿀 수 있게 합니다. */
const flows = (chunk: Token[]) => chunk.some((t) => isPlain(t) && /\s/.test(surface(t.plain)));

function WordText({ form }: { form: string }) {
  return (
    <>
      {parseForm(form).map((seg, i) =>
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
  line, originalOnly = false, display, writing, tool, strokes, selectedWord, highlight, onWord, onAddStroke, onRemoveStrokes,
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
        <p className={`jp ${originalOnly ? "jp--original" : ""} ${display.furigana ? "jp--furigana" : ""}`} lang={originalOnly ? undefined : "ja"}>
          {chunks.map((chunk, ci) => (
            <Fragment key={ci}>
            {ci > 0 && <wbr />}
            <span className={flows(chunk) ? "chunk chunk--flow" : "chunk"}>
              {chunk.map((t, i) => {
                if (isPlain(t))
                  return (
                    <span key={t.id} className="plain" data-anchor={t.id}>
                      <WordText form={t.plain} />
                    </span>
                  );
                if (!isWord(t)) return <span key={`p${i}`} className="punct">{t.punct}</span>;
                const clickable = grammarWords.has(t.id);
                const cls = [
                  "word",
                  clickable ? "word--grammar" : "",
                  selectedWord === t.id ? "word--selected" : "",
                  highlight?.has(t.id) ? "word--span" : "",
                ].join(" ");
                return (
                  <span
                    key={t.id}
                    className={cls}
                    data-word={t.id}
                    data-text={surface(t.form)}
                    data-anchor={t.id}
                    {...(clickable
                      ? {
                          role: "button",
                          tabIndex: writing ? -1 : 0,
                          "aria-label": `${surface(t.form)} 문법 설명`,
                          onClick: () => !writing && onWord(line.id, t.id),
                          onKeyDown: (e: React.KeyboardEvent) => {
                            if (!writing && (e.key === "Enter" || e.key === " ")) {
                              e.preventDefault();
                              onWord(line.id, t.id);
                            }
                          },
                        }
                      : {})}
                  >
                    <WordText form={t.form} />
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
      {((display.pronunciation && line.pronunciation) || (display.translation && line.translation)) && (
        <div className="line__aux">
          {display.pronunciation && line.pronunciation && <p className="pron">{line.pronunciation}</p>}
          {display.translation && line.translation && <p className="trans">{line.translation}</p>}
        </div>
      )}
    </section>
  );
});
