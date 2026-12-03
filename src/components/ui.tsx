import { X } from "lucide-react";
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from "react";

export function Button({ className = "", variant = "primary", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger" }) {
  const styles = { primary: "bg-[#176b5b] text-white hover:bg-[#115446] border-[#176b5b]", secondary: "bg-white text-ink hover:bg-slate-50 border-border", ghost: "bg-transparent text-muted hover:bg-slate-100 border-transparent", danger: "bg-white text-danger hover:bg-red-50 border-border" };
  return <button className={`inline-flex h-8 items-center justify-center gap-1.5 rounded border px-3 text-xs font-semibold transition-colors disabled:opacity-40 ${styles[variant]} ${className}`} {...props} />;
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`h-8 w-full rounded border border-border bg-white px-2 text-xs text-ink outline-none focus:border-accent focus:ring-1 focus:ring-accent ${props.className ?? ""}`} />;
}

export function Modal({ title, children, onClose, wide = false }: { title: string; children: ReactNode; onClose: () => void; wide?: boolean }) {
  return <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-6" role="dialog" aria-label={title}>
    <div className={`max-h-[90vh] overflow-auto rounded-lg bg-white shadow-2xl ${wide ? "w-[900px]" : "w-[480px]"}`}>
      <div className="flex items-center justify-between border-b border-border px-5 py-4"><h2 className="text-sm font-bold">{title}</h2><button aria-label="Close" onClick={onClose} className="text-muted hover:text-ink"><X size={18} /></button></div>
      <div className="p-5">{children}</div>
    </div>
  </div>;
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return <div className="flex h-10 items-center justify-between border-b border-border px-3"><h2 className="text-[11px] font-bold uppercase tracking-[.12em] text-muted">{children}</h2>{action}</div>;
}
