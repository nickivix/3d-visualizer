"use client";
import { RotateCw, Trash2 } from "lucide-react";
import { money, mm } from "@/lib/geometry";
import type { Furniture } from "@/lib/types";
import { Button, Input } from "./ui";

export default function Properties({ item, onChange, onDelete }: { item?: Furniture; onChange: (id: string, patch: Partial<Furniture>) => void; onDelete: (id: string) => void }) {
  if (!item) return <div className="p-6 text-center"><div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded bg-panel text-muted">↖</div><h3 className="text-xs font-semibold">No object selected</h3><p className="mt-2 text-[11px] leading-5 text-muted">Select furniture in the plan or 3D view to inspect its dimensions and placement.</p></div>;
  const numberField = (label: string, field: "width" | "depth" | "height" | "x" | "y", value: number) => <label className="text-[10px] font-semibold text-muted">{label}<div className="relative mt-1"><Input aria-label={label} type="number" step="1" value={value / 10} onChange={(e) => onChange(item.id, { [field]: Number(e.target.value) * 10 })} className="pr-8" /><span className="absolute right-2 top-2 text-[10px] text-muted">cm</span></div></label>;
  return <div>
    <div className="border-b border-border p-3"><div className="text-xs font-bold">{item.name}</div><div className="mono mt-1 text-[10px] text-muted">{item.sku} · DEMO PRODUCT</div><div className="mt-2 text-sm font-bold">{money(item.price)}</div></div>
    <div className="border-b border-border p-3"><h3 className="mb-3 text-[11px] font-bold uppercase tracking-wide text-muted">Dimensions</h3><div className="grid grid-cols-3 gap-2">{numberField("Width", "width", item.width)}{numberField("Depth", "depth", item.depth)}{numberField("Height", "height", item.height)}</div><p className="mt-2 text-[10px] text-muted">Edits update both planning views and verification.</p></div>
    <div className="border-b border-border p-3"><h3 className="mb-3 text-[11px] font-bold uppercase tracking-wide text-muted">Placement</h3><div className="grid grid-cols-2 gap-2">{numberField("Position X", "x", item.x)}{numberField("Position Y", "y", item.y)}</div>
      <label className="mt-3 block text-[10px] font-semibold text-muted">Rotation<div className="mt-1 flex gap-1"><Input aria-label="Rotation" type="number" value={item.rotation} onChange={(e) => onChange(item.id, { rotation: Number(e.target.value) })} /><span className="py-2 text-muted">°</span></div></label>
      <Button variant="secondary" className="mt-2 w-full" onClick={() => onChange(item.id, { rotation: (item.rotation + 90) % 360 })}><RotateCw size={13} />Rotate 90°</Button>
    </div>
    <div className="p-3"><div className="mb-3 rounded bg-panel p-2 text-[10px] leading-4 text-muted">Footprint: {mm(item.width)} × {mm(item.depth)}<br />Centre: {mm(item.x)}, {mm(item.y)}</div><Button variant="danger" className="w-full" onClick={() => onDelete(item.id)}><Trash2 size={13} />Delete object</Button></div>
  </div>;
}
