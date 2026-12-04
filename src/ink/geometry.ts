/** 필기 좌표 계산. 모든 좌표는 소절 필기 영역(zone)의 왼쪽 위를 원점으로 하는 px입니다. */

export interface WordBox {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Layout {
  /** 원문 글자 크기(px). 저장 좌표(em) ↔ 화면 좌표(px) 변환에 씁니다. */
  em: number;
  words: Map<string, WordBox>;
}

export function measure(zone: HTMLElement): Layout {
  const z = zone.getBoundingClientRect();
  const text = zone.querySelector<HTMLElement>(".jp") ?? zone;
  const em = parseFloat(getComputedStyle(text).fontSize) || 24;
  const words = new Map<string, WordBox>();
  zone.querySelectorAll<HTMLElement>("[data-anchor]").forEach((el) => {
    const r = el.getBoundingClientRect();
    const id = el.dataset.anchor!;
    words.set(id, { id, x: r.left - z.left, y: r.top - z.top, w: r.width, h: r.height });
  });
  return { em, words };
}

/** 획의 중심에 가장 가까운 단어를 고릅니다(단어 상자 안이면 거리 0). */
export function nearestWord(layout: Layout, pts: [number, number][]): WordBox | undefined {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y] of pts) {
    minX = Math.min(minX, x); maxX = Math.max(maxX, x);
    minY = Math.min(minY, y); maxY = Math.max(maxY, y);
  }
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  let best: WordBox | undefined;
  let bestD = Infinity;
  for (const b of layout.words.values()) {
    const dx = Math.max(b.x - cx, 0, cx - (b.x + b.w));
    // 위아래보다 좌우 거리를 조금 덜 중요하게 봅니다(위에 쓴 후리가나가 같은 단어에 붙도록).
    const dy = Math.max(b.y - cy, 0, cy - (b.y + b.h));
    const d = Math.hypot(dx, dy * 1.2);
    if (d < bestD) { bestD = d; best = b; }
  }
  return best;
}

/** 부드러운 SVG 경로(중점 사이 2차 곡선). */
export function pathOf(pts: [number, number][]): string {
  if (pts.length === 0) return "";
  if (pts.length === 1) {
    const [x, y] = pts[0];
    return `M${x.toFixed(1)} ${y.toFixed(1)}l0.01 0`;
  }
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i];
    const mx = (x + pts[i + 1][0]) / 2;
    const my = (y + pts[i + 1][1]) / 2;
    d += `Q${x.toFixed(1)} ${y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += `L${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
  return d;
}

/** 점과 선분 사이 거리. */
export function distToSegment(p: [number, number], a: [number, number], b: [number, number]) {
  const [px, py] = p, [ax, ay] = a, [bx, by] = b;
  const dx = bx - ax, dy = by - ay;
  const len = dx * dx + dy * dy;
  const t = len ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len)) : 0;
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}
