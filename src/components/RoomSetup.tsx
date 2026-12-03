"use client";
import { useState } from "react";
import { mm } from "@/lib/geometry";
import type { Room } from "@/lib/types";
import { Button, Input, Modal } from "./ui";

export default function RoomSetup({ room, onSave, onClose }: { room: Room; onSave: (room: Room) => void; onClose: () => void }) {
  const [values, setValues] = useState({ width: room.width / 10, depth: room.depth / 10, height: room.height / 10 });
  const valid = values.width >= 100 && values.depth >= 100 && values.height >= 150;
  const field = (key: keyof typeof values, label: string) => <label className="text-[11px] font-semibold text-muted">{label}<div className="relative mt-1"><Input aria-label={label} type="number" min="1" value={values[key]} onChange={(e) => setValues({ ...values, [key]: Number(e.target.value) })} /><span className="absolute right-3 top-2 text-xs text-muted">cm</span></div></label>;
  return <Modal title="Room setup & scale" onClose={onClose}>
    <div className="mb-4 rounded border border-blue-200 bg-blue-50 p-3 text-[11px] leading-5 text-blue-900">One rectangular room. Dimensions are in centimetres and converted to millimetres for all geometry checks. Door and window positions remain unchanged.</div>
    <div className="grid grid-cols-3 gap-3">{field("width", "Room width")}{field("depth", "Room depth")}{field("height", "Wall height")}</div>
    {!valid && <p className="mt-2 text-xs text-danger">Minimum room: 100 × 100 cm, height 150 cm.</p>}
    <div className="mt-4 border-t border-border pt-3 text-[11px] text-muted">Current footprint: {mm(room.width)} × {mm(room.depth)}</div>
    <div className="mt-5 flex justify-end gap-2"><Button variant="secondary" onClick={onClose}>Cancel</Button><Button disabled={!valid} onClick={() => onSave({ ...room, width: values.width * 10, depth: values.depth * 10, height: values.height * 10 })}>Apply dimensions</Button></div>
  </Modal>;
}
