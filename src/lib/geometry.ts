import type { Furniture, Rect } from "./types";

export const furnitureRect = (item: Furniture): Rect => ({
  cx: item.x, cy: item.y, width: item.width, depth: item.depth, rotation: item.rotation,
});

export function corners(rect: Rect) {
  const angle = rect.rotation * Math.PI / 180;
  const c = Math.cos(angle), s = Math.sin(angle);
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => ({
    x: rect.cx + (x * rect.width / 2) * c - (y * rect.depth / 2) * s,
    y: rect.cy + (x * rect.width / 2) * s + (y * rect.depth / 2) * c,
  }));
}

/** Separating-axis test for two oriented rectangles. Touching edges are not overlaps. */
export function overlaps(a: Rect, b: Rect): boolean {
  const ac = corners(a), bc = corners(b);
  for (const points of [ac, bc]) {
    for (let i = 0; i < 2; i++) {
      const p = points[i], q = points[(i + 1) % 4];
      const length = Math.hypot(q.x - p.x, q.y - p.y);
      const axis = { x: -(q.y - p.y) / length, y: (q.x - p.x) / length };
      const project = (r: ReturnType<typeof corners>) => r.map((v) => v.x * axis.x + v.y * axis.y);
      const ap = project(ac), bp = project(bc);
      if (Math.min(...ap) >= Math.max(...bp) - 0.01 || Math.min(...bp) >= Math.max(...ap) - 0.01) return false;
    }
  }
  return true;
}

export function extents(rect: Rect) {
  const points = corners(rect);
  const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
  return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) };
}

export function fitsRoom(rect: Rect, width: number, depth: number): boolean {
  const box = extents(rect);
  return box.minX >= -0.01 && box.minY >= -0.01 && box.maxX <= width + 0.01 && box.maxY <= depth + 0.01;
}

export const mm = (value: number) => `${(value / 10).toFixed(value % 10 === 0 ? 0 : 1)} cm`;
export const money = (value: number) => new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(value);
