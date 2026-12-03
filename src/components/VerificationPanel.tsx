"use client";
import { AlertTriangle, CheckCircle2, MousePointer2, ShieldCheck } from "lucide-react";
import { useState } from "react";
import type { Issue, VerificationSettings } from "@/lib/types";
import { Button, Input } from "./ui";

export default function VerificationPanel({ issues, settings, onSettings, onSelect, onRun }: { issues: Issue[]; settings: VerificationSettings; onSettings: (settings: VerificationSettings) => void; onSelect: (id: string) => void; onRun: () => void }) {
  const [checked, setChecked] = useState(false);
  const errors = issues.filter((i) => i.severity === "error").length;
  return <div className="flex h-full flex-col">
    <div className={`flex items-center gap-3 border-b px-3 py-3 ${errors ? "border-red-200 bg-red-50" : "border-emerald-200 bg-emerald-50"}`}>
      {errors ? <AlertTriangle className="text-danger" size={20} /> : <CheckCircle2 className="text-accent" size={20} />}
      <div><div className="text-xs font-bold">{errors ? `${errors} hard constraint${errors === 1 ? "" : "s"}` : "Geometry checks passed"}</div><div className="mt-0.5 text-[10px] text-muted">{issues.length - errors} recommendations · deterministic analysis</div></div>
    </div>
    <div className="border-b border-border p-3">
      <div className="mb-2 flex items-center justify-between"><span className="text-[11px] font-semibold">Verification rules</span><ShieldCheck size={14} className="text-accent" /></div>
      <label className="flex items-center justify-between text-[11px] text-muted">Minimum passage <span className="flex items-center gap-1"><Input aria-label="Minimum passage" type="number" min="0" step="10" value={settings.minPassage / 10} onChange={(e) => onSettings({ ...settings, minPassage: Number(e.target.value) * 10 })} className="w-16" />cm</span></label>
      <label className="mt-2 flex items-center gap-2 text-[11px] text-muted"><input type="checkbox" checked={settings.doorClearance} onChange={(e) => onSettings({ ...settings, doorClearance: e.target.checked })} />Door swing clearance</label>
      <label className="mt-2 flex items-center gap-2 text-[11px] text-muted"><input type="checkbox" checked={settings.checkWindows} onChange={(e) => onSettings({ ...settings, checkWindows: e.target.checked })} />Window access (recommended)</label>
      <Button className="mt-3 w-full" onClick={() => { onRun(); setChecked(true); }}>{checked ? "Re-run verification" : "Run verification"}</Button>
    </div>
    <div className="scrollbar-thin flex-1 overflow-y-auto p-2">
      {issues.map((issue) => <button data-testid="verification-issue" key={issue.id} onClick={() => issue.objectIds[0] && onSelect(issue.objectIds[0])} className="mb-2 w-full rounded border border-border bg-white p-2.5 text-left hover:border-slate-400">
        <div className="flex items-start gap-2"><span className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${issue.severity === "error" ? "bg-danger" : "bg-warning"}`} /><div className="min-w-0"><div className="text-[11px] font-bold leading-4">{issue.title}</div><div className={`mt-1 text-[9px] font-bold uppercase tracking-wide ${issue.severity === "error" ? "text-danger" : "text-warning"}`}>{issue.kind}</div></div><MousePointer2 size={12} className="ml-auto shrink-0 text-muted" /></div>
        <p className="mt-2 text-[10px] leading-4 text-muted">{issue.description}</p><p className="mono mt-1 text-[10px] text-ink">{issue.measurement}</p><p className="mt-1.5 border-t border-border pt-1.5 text-[10px] leading-4 text-accent">{issue.suggestion}</p>
      </button>)}
    </div>
  </div>;
}
