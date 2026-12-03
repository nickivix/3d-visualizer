"use client";
import { useRef } from "react";
import { furnitureRect } from "@/lib/geometry";
import { openingZone } from "@/lib/verification";
import type { Project } from "@/lib/types";

export default function PlanEditor({ project, selectedId, planImage, onSelect, onMove }: { project: Project; selectedId: string | null; planImage: string | null; onSelect: (id: string) => void; onMove: (id: string, x: number, y: number) => void }) {
  const dragging = useRef<string | null>(null);
  const { width: w, depth: d, openings } = project.room;
  const point = (event: React.PointerEvent<SVGElement>) => {
    const svg = event.currentTarget.ownerSVGElement!;
    const p = svg.createSVGPoint(); p.x = event.clientX; p.y = event.clientY;
    return p.matrixTransform(svg.getScreenCTM()!.inverse());
  };
  return <div className="relative h-full w-full bg-[#eef1f2]" data-testid="plan-editor">
    <svg className="h-full w-full select-none" viewBox={`${-w * 0.08} ${-d * 0.13} ${w * 1.16} ${d * 1.25}`} onPointerDown={() => onSelect("")}>
      <defs><pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M 100 0 L 0 0 0 100" fill="none" stroke="#e1e5e7" strokeWidth="8" /></pattern><pattern id="hatch" width="100" height="100" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="100" stroke="#d59b42" strokeWidth="22" /></pattern></defs>
      <rect x="-200" y="-200" width={w + 400} height={d + 400} fill="#f8f9f9" />
      <rect width={w} height={d} fill="url(#grid)" stroke="#26353e" strokeWidth="70" />
      {planImage && <image href={planImage} width={w} height={d} preserveAspectRatio="none" opacity="0.32" />}
      <text x={w / 2} y="-160" textAnchor="middle" fontSize="125" fill="#53616a" className="mono">{(w / 10).toFixed(0)} cm</text>
      <text x="-160" y={d / 2} textAnchor="middle" fontSize="125" fill="#53616a" transform={`rotate(-90 -160 ${d / 2})`} className="mono">{(d / 10).toFixed(0)} cm</text>
      {openings.filter((o) => o.type !== "radiator").map((opening) => {
        const zone = openingZone(opening, w, d), horizontal = opening.wall === "north" || opening.wall === "south";
        const wallRect = horizontal ? { x: opening.offset, y: opening.wall === "north" ? -45 : d - 25, width: opening.width, height: 70 } : { x: opening.wall === "west" ? -45 : w - 25, y: opening.offset, width: 70, height: opening.width };
        return <g key={opening.id} pointerEvents="none">
          <rect {...wallRect} fill={opening.type === "window" ? "#66a8bf" : "#f8f9f9"} stroke={opening.type === "window" ? "#287993" : "#9c672a"} strokeWidth="18" />
          <rect x={zone.cx - zone.width / 2} y={zone.cy - zone.depth / 2} width={zone.width} height={zone.depth} fill={opening.type === "door" ? "url(#hatch)" : "#72b8d0"} opacity="0.2" stroke={opening.type === "door" ? "#b87518" : "#398ca8"} strokeWidth="15" strokeDasharray="45 35" />
          <text x={zone.cx} y={zone.cy} textAnchor="middle" fontSize="90" fill={opening.type === "door" ? "#9a611c" : "#287993"}>{opening.type === "door" ? "DOOR SWING" : "WINDOW ACCESS"}</text>
        </g>;
      })}
      {project.furniture.map((item) => <g key={item.id} transform={`translate(${item.x} ${item.y}) rotate(${item.rotation})`} onPointerDown={(e) => { e.stopPropagation(); onSelect(item.id); dragging.current = item.id; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={(e) => { if (dragging.current === item.id) { const p = point(e); onMove(item.id, Math.round(p.x), Math.round(p.y)); } }} onPointerUp={(e) => { dragging.current = null; e.currentTarget.releasePointerCapture(e.pointerId); }} className="cursor-move" data-testid={`furniture-${item.sku}`}>
        <rect x={-item.width / 2} y={-item.depth / 2} width={item.width} height={item.depth} fill={item.color} fillOpacity="0.88" stroke={selectedId === item.id ? "#0b8e75" : "#26353e"} strokeWidth={selectedId === item.id ? 35 : 15} />
        <rect x={-item.width / 2 + 45} y={-item.depth / 2 + 45} width={Math.max(0, item.width - 90)} height={Math.max(0, item.depth - 90)} fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="12" />
        <text textAnchor="middle" dominantBaseline="middle" fontSize={Math.min(105, item.width / 7)} fill="white" pointerEvents="none">{item.sku}</text>
      </g>)}
    </svg>
    <div className="absolute bottom-3 left-3 rounded border border-border bg-white/95 px-2 py-1 text-[10px] text-muted">Top view · millimetre geometry · drag objects to move</div>
  </div>;
}
