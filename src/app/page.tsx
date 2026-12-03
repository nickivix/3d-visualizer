"use client";
import dynamic from "next/dynamic";
import { Box, Check, ChevronDown, Download, FileImage, List, Loader2, RotateCw, Ruler, Settings2, ShieldCheck, Trash2, Upload } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import Catalog from "@/components/Catalog";
import FurnitureSchedule from "@/components/FurnitureSchedule";
import PlanEditor from "@/components/PlanEditor";
import Properties from "@/components/Properties";
import RoomSetup from "@/components/RoomSetup";
import VerificationPanel from "@/components/VerificationPanel";
import { Button } from "@/components/ui";
import { furnitureFromProduct, createDemoProject } from "@/lib/demo";
import { downloadCsv } from "@/lib/export";
import type { Furniture, Product, Project } from "@/lib/types";
import { DEFAULT_SETTINGS, verifyProject } from "@/lib/verification";

const Scene3D = dynamic(() => import("@/components/Scene3D"), { ssr: false, loading: () => <div className="flex h-full items-center justify-center text-muted"><Loader2 className="animate-spin" /></div> });
const STORAGE_KEY = "forma-demo-project-v1";

export default function Workspace() {
  const [project, setProject] = useState<Project>(createDemoProject);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [view, setView] = useState<"plan" | "3d" | "split">("plan");
  const [rightTab, setRightTab] = useState<"verify" | "properties">("verify");
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [planImage, setPlanImage] = useState<string | null>(null);
  const [roomOpen, setRoomOpen] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const issues = useMemo(() => verifyProject(project, settings), [project, settings]);
  const selected = project.furniture.find((item) => item.id === selectedId);

  useEffect(() => {
    try { const stored = localStorage.getItem(STORAGE_KEY); if (stored) setProject(JSON.parse(stored)); } catch { /* use demo */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    setSaved(false);
    const timer = setTimeout(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...project, updatedAt: Date.now() })); setSaved(true); } catch { /* local demo remains usable */ } }, 400);
    return () => clearTimeout(timer);
  }, [project, ready]);

  const select = (id: string, properties = true) => { setSelectedId(id || null); if (id && properties) setRightTab("properties"); };
  const changeItem = (id: string, patch: Partial<Furniture>) => setProject((p) => ({ ...p, furniture: p.furniture.map((item) => item.id === id ? { ...item, ...patch } : item) }));
  const deleteItem = (id: string) => { setProject((p) => ({ ...p, furniture: p.furniture.filter((item) => item.id !== id) })); setSelectedId(null); };
  const addProduct = (product: Product) => {
    const item = furnitureFromProduct(product, project.room.width / 2, project.room.depth / 2);
    setProject((p) => ({ ...p, furniture: [...p.furniture, item] })); select(item.id);
  };
  const upload = (file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader(); reader.onload = () => { setPlanImage(String(reader.result)); setProject((p) => ({ ...p, sourcePlan: file.name })); setView("plan"); }; reader.readAsDataURL(file);
  };

  return <main className="flex h-screen min-w-[1100px] flex-col">
    <header className="flex h-14 shrink-0 items-center border-b border-[#263741] bg-[#17262f] px-4 text-white">
      <div className="flex items-center gap-2.5"><div className="flex h-7 w-7 items-center justify-center rounded bg-[#2b8b78]"><Box size={17} /></div><div><div className="text-sm font-bold tracking-[.14em]">FORMA</div><div className="text-[8px] tracking-[.14em] text-slate-400">SPACE VERIFICATION</div></div></div>
      <div className="mx-6 h-6 w-px bg-slate-600" />
      <div><div className="flex items-center gap-2 text-xs font-semibold">{project.name}<ChevronDown size={12} className="text-slate-400" /></div><div className="mt-0.5 text-[9px] text-slate-400">DEMO PROJECT · LOCAL WORKSPACE</div></div>
      <div className="ml-auto flex items-center gap-2"><span className="mr-2 flex items-center gap-1 text-[10px] text-slate-400"><Check size={12} className="text-emerald-400" />{saved ? "Saved locally" : "Local demo"}</span><Button variant="secondary" onClick={() => setScheduleOpen(true)} className="border-slate-600 bg-transparent text-white hover:bg-slate-700"><List size={14} />Furniture list</Button><Button onClick={() => downloadCsv(project.furniture)}><Download size={14} />Export CSV</Button></div>
    </header>
    <div className="flex h-9 shrink-0 items-center border-b border-border bg-white px-4 text-[10px] font-semibold text-muted"><span className="text-accent">01 ROOM</span><span className="mx-3 text-slate-300">→</span><span>02 LAYOUT</span><span className="mx-3 text-slate-300">→</span><span className={issues.length ? "text-danger" : "text-accent"}>03 VERIFY</span><span className="mx-3 text-slate-300">→</span><span>04 EXPORT</span><span className="ml-auto font-normal">All products and prices are fictional demo data</span></div>
    <div className="flex min-h-0 flex-1">
      <Catalog project={project} selectedId={selectedId} onSelect={(id) => select(id)} onAdd={addProduct} />
      <section className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-11 shrink-0 items-center gap-1 border-b border-border bg-white px-2">
          <div className="mr-2 flex rounded border border-border p-0.5">{(["plan", "split", "3d"] as const).map((mode) => <button key={mode} onClick={() => setView(mode)} className={`rounded px-3 py-1 text-[11px] font-semibold ${view === mode ? "bg-[#263942] text-white" : "text-muted hover:bg-panel"}`}>{mode === "plan" ? "2D Plan" : mode === "3d" ? "3D View" : "Split"}</button>)}</div>
          <Button variant="ghost" disabled={!selected} onClick={() => selected && changeItem(selected.id, { rotation: (selected.rotation + 90) % 360 })}><RotateCw size={14} />Rotate 90°</Button>
          <Button variant="ghost" disabled={!selected} onClick={() => selected && deleteItem(selected.id)}><Trash2 size={14} />Delete</Button>
          <div className="mx-1 h-5 w-px bg-border" />
          <Button variant="ghost" onClick={() => setRoomOpen(true)}><Ruler size={14} />Room dimensions</Button>
          <Button variant="ghost" onClick={() => fileInput.current?.click()}><Upload size={14} />{planImage ? "Replace plan" : "Plan image"}</Button>
          <input ref={fileInput} data-testid="plan-upload" type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
          {planImage && <button className="text-[10px] text-danger" onClick={() => setPlanImage(null)}>Remove underlay</button>}
          <span className="ml-auto mr-2 text-[10px] text-muted">{selected ? `${selected.sku} selected` : `${project.furniture.length} objects`}</span>
        </div>
        <div className="relative min-h-0 flex-1">
          {planImage && <div className="absolute left-3 top-3 z-10 flex items-center gap-1 rounded bg-amber-50 px-2 py-1 text-[10px] text-amber-800"><FileImage size={12} />2D reference underlay · not used for geometry</div>}
          <div className="flex h-full">
            {view !== "3d" && <div className={view === "split" ? "h-full w-1/2 border-r border-border" : "h-full w-full"}><PlanEditor project={project} selectedId={selectedId} planImage={planImage} onSelect={(id) => id ? select(id, false) : setSelectedId(null)} onMove={(id, x, y) => changeItem(id, { x, y })} /></div>}
            {view !== "plan" && <div className="h-full flex-1" data-testid="scene-3d"><Scene3D project={project} selectedId={selectedId} onSelect={(id) => select(id)} /></div>}
          </div>
        </div>
        <footer className="flex h-7 shrink-0 items-center border-t border-border bg-white px-3 text-[9px] text-muted"><span>Millimetres · Top-view coordinates</span><span className="mx-3">•</span><span>{issues.filter((i) => i.severity === "error").length} errors</span><span className="mx-2">/</span><span>{issues.filter((i) => i.severity === "warning").length} recommendations</span><span className="ml-auto">Demo mode · no account required</span></footer>
      </section>
      <aside className="flex w-[316px] shrink-0 flex-col border-l border-border bg-white">
        <div className="grid h-10 grid-cols-2 border-b border-border"><button onClick={() => setRightTab("verify")} className={`flex items-center justify-center gap-1.5 text-[11px] font-semibold ${rightTab === "verify" ? "border-b-2 border-accent text-accent" : "text-muted"}`}><ShieldCheck size={14} />Verification <span className="rounded bg-red-100 px-1 text-danger">{issues.length}</span></button><button onClick={() => setRightTab("properties")} className={`flex items-center justify-center gap-1.5 text-[11px] font-semibold ${rightTab === "properties" ? "border-b-2 border-accent text-accent" : "text-muted"}`}><Settings2 size={14} />Properties</button></div>
        <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto">{rightTab === "verify" ? <VerificationPanel issues={issues} settings={settings} onSettings={setSettings} onSelect={(id) => select(id, false)} onRun={() => undefined} /> : <Properties item={selected} onChange={changeItem} onDelete={deleteItem} />}</div>
      </aside>
    </div>
    {roomOpen && <RoomSetup room={project.room} onClose={() => setRoomOpen(false)} onSave={(room) => { setProject((p) => ({ ...p, room })); setRoomOpen(false); }} />}
    {scheduleOpen && <FurnitureSchedule items={project.furniture} onClose={() => setScheduleOpen(false)} />}
  </main>;
}
