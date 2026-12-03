"use client";
import { Download } from "lucide-react";
import { money } from "@/lib/geometry";
import { downloadCsv } from "@/lib/export";
import type { Furniture } from "@/lib/types";
import { Button, Modal } from "./ui";

export default function FurnitureSchedule({ items, onClose }: { items: Furniture[]; onClose: () => void }) {
  const groups = new Map<string, { item: Furniture; quantity: number }>();
  items.forEach((item) => { const key = `${item.sku}-${item.width}-${item.depth}-${item.height}`; const group = groups.get(key); if (group) group.quantity++; else groups.set(key, { item, quantity: 1 }); });
  return <Modal title="Furniture list & quotation" onClose={onClose} wide>
    <div className="mb-4 flex items-center justify-between"><div><p className="text-xs font-semibold">Havel Studio Kitchen · Demo specification</p><p className="mt-1 text-[11px] text-muted">Grouped by SKU and dimensions. Prices are fictional EUR demo data.</p></div><Button onClick={() => downloadCsv(items)} disabled={!items.length}><Download size={14} />Export CSV</Button></div>
    <table className="w-full border-collapse text-left text-[11px]" data-testid="furniture-list"><thead className="bg-panel text-muted"><tr>{["SKU / product", "W × D × H (cm)", "Qty", "Unit", "Total"].map((h) => <th key={h} className="border border-border p-2 font-semibold">{h}</th>)}</tr></thead>
      <tbody>{[...groups.values()].map(({ item, quantity }) => <tr key={`${item.sku}-${item.width}`}><td className="border border-border p-2"><span className="mono text-[10px]">{item.sku}</span><br /><b>{item.name}</b></td><td className="mono border border-border p-2">{item.width / 10} × {item.depth / 10} × {item.height / 10}</td><td className="border border-border p-2 text-center">{quantity}</td><td className="border border-border p-2">{money(item.price)}</td><td className="border border-border p-2 font-semibold">{money(item.price * quantity)}</td></tr>)}</tbody>
      <tfoot><tr><td colSpan={4} className="border border-border p-3 text-right font-bold">Total · demo prices</td><td className="border border-border p-3 text-sm font-bold">{money(items.reduce((sum, item) => sum + item.price, 0))}</td></tr></tfoot>
    </table>
  </Modal>;
}
