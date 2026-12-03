"use client";
import { Box, DoorOpen, Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { PRODUCTS } from "@/lib/catalog";
import { money, mm } from "@/lib/geometry";
import type { Product, Project } from "@/lib/types";
import { Input, SectionTitle } from "./ui";

export default function Catalog({ project, selectedId, onSelect, onAdd }: { project: Project; selectedId: string | null; onSelect: (id: string) => void; onAdd: (product: Product) => void }) {
  const [tab, setTab] = useState<"catalog" | "structure">("catalog");
  const [query, setQuery] = useState("");
  const products = useMemo(() => PRODUCTS.filter((p) => `${p.name} ${p.category} ${p.sku}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return <aside className="flex w-[272px] shrink-0 flex-col border-r border-border bg-white">
    <div className="grid grid-cols-2 border-b border-border">
      {(["catalog", "structure"] as const).map((value) => <button key={value} onClick={() => setTab(value)} className={`h-10 text-xs font-semibold capitalize ${tab === value ? "border-b-2 border-accent text-accent" : "text-muted"}`}>{value === "catalog" ? "Product library" : "Room structure"}</button>)}
    </div>
    {tab === "catalog" ? <>
      <div className="border-b border-border p-3"><div className="relative"><Search size={14} className="absolute left-2.5 top-2.5 text-muted" /><Input aria-label="Search products" placeholder="Search products or SKU" value={query} onChange={(e) => setQuery(e.target.value)} className="pl-8" /></div></div>
      <div className="flex items-center justify-between bg-amber-50 px-3 py-2 text-[10px] text-amber-800"><span>DEMO products & prices</span><span>{PRODUCTS.length} items</span></div>
      <div className="scrollbar-thin flex-1 overflow-y-auto p-2">
        {products.map((product) => <div key={product.id} className="group mb-1 flex gap-2 rounded border border-transparent p-2 hover:border-border hover:bg-panel">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded border border-border bg-slate-100"><Box size={22} style={{ color: product.color }} /></div>
          <div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-1"><div className="truncate text-xs font-semibold">{product.name}</div><span className="rounded bg-slate-100 px-1 text-[8px] font-bold text-muted">DEMO</span></div>
            <div className="mono mt-1 text-[10px] text-muted">{product.sku}</div><div className="mt-1 text-[10px] text-muted">{mm(product.width)} × {mm(product.depth)} × {mm(product.height)}</div>
            <div className="mt-1.5 flex items-center justify-between"><span className="text-xs font-semibold">{money(product.price)}</span><button aria-label={`Add ${product.name}`} onClick={() => onAdd(product)} className="rounded border border-border bg-white p-1 text-accent hover:bg-accent hover:text-white"><Plus size={13} /></button></div>
          </div>
        </div>)}
      </div>
    </> : <>
      <SectionTitle>Architecture</SectionTitle>
      <div className="border-b border-border p-3 text-xs"><div className="font-semibold">Rectangular room</div><div className="mono mt-1 text-muted">{mm(project.room.width)} × {mm(project.room.depth)} × {mm(project.room.height)}</div></div>
      <div className="p-2">{project.room.openings.filter((o) => o.type !== "radiator").map((opening) => <div key={opening.id} className="mb-1 flex items-center gap-2 rounded px-2 py-2 text-xs text-muted"><DoorOpen size={15} /><span className="capitalize">{opening.type}</span><span className="ml-auto capitalize">{opening.wall} wall</span></div>)}</div>
      <SectionTitle>Furniture · {project.furniture.length}</SectionTitle>
      <div className="scrollbar-thin overflow-y-auto p-2">{project.furniture.map((item) => <button key={item.id} onClick={() => onSelect(item.id)} className={`mb-1 flex w-full items-center gap-2 rounded px-2 py-2 text-left text-xs ${selectedId === item.id ? "bg-emerald-50 text-accent" : "hover:bg-panel"}`}><Box size={14} /><span className="truncate">{item.name}</span></button>)}</div>
    </>}
  </aside>;
}
