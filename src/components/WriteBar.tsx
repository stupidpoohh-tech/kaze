import { forwardRef } from "react";
import type { Tool } from "../ink/InkLayer";

interface Props {
  tool: Tool;
  canUndo: boolean;
  onTool: (t: Tool) => void;
  onUndo: () => void;
  onStep: (dir: -1 | 1) => void;
}

/** 필기 모드에서 화면 아래에 뜨는 도구 막대. */
export const WriteBar = forwardRef<HTMLDivElement, Props>(function WriteBar(
  { tool, canUndo, onTool, onUndo, onStep },
  ref,
) {
  const pick = (t: Tool, label: string, icon: React.ReactNode) => (
    <button type="button" className="tool" aria-pressed={tool === t} onClick={() => onTool(t)}>
      {icon}
      <span className="tool__label">{label}</span>
    </button>
  );
  return (
    <div className="writebar" ref={ref} role="toolbar" aria-label="필기 도구">
      <div className="writebar__inner">
        {pick("pen", "펜", <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19z" /><path d="M14 7l3 3" /></svg>)}
        {pick("laser", "레이저", <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="17" r="2.2" /><path d="M10 14l9-9" /><path d="M15 4h4v4" /></svg>)}
        {pick("eraser", "지우개", <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 20h12" /><path d="M5 15l9-9 5 5-8 8H8z" /><path d="M10 10l5 5" /></svg>)}
        <span className="writebar__sep" aria-hidden="true" />
        <button type="button" className="tool tool--action" disabled={!canUndo} onClick={onUndo} aria-label="실행 취소">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5" /><path d="M4 9h11a5 5 0 010 10h-3" /></svg>
          <span className="tool__label">취소</span>
        </button>
        <button type="button" className="tool tool--action tool--icon" aria-label="이전 소절" onClick={() => onStep(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6" /></svg>
        </button>
        <button type="button" className="tool tool--action tool--icon" aria-label="다음 소절" onClick={() => onStep(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </button>
      </div>
    </div>
  );
});
