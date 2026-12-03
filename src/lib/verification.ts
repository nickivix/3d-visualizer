import { extents, fitsRoom, furnitureRect, mm, overlaps } from "./geometry";
import type { Issue, Opening, Project, Rect, VerificationSettings } from "./types";

export const DEFAULT_SETTINGS: VerificationSettings = { minPassage: 600, doorClearance: true, checkWindows: true };

export function openingZone(opening: Opening, width: number, depth: number): Rect {
  const reach = opening.type === "door" ? opening.width : 600;
  const horizontal = opening.wall === "north" || opening.wall === "south";
  const cx = horizontal ? opening.offset + opening.width / 2 : opening.wall === "west" ? reach / 2 : width - reach / 2;
  const cy = horizontal ? (opening.wall === "north" ? reach / 2 : depth - reach / 2) : opening.offset + opening.width / 2;
  return { cx, cy, width: horizontal ? opening.width : reach, depth: horizontal ? reach : opening.width, rotation: 0 };
}

export function verifyProject(project: Project, settings: VerificationSettings = DEFAULT_SETTINGS): Issue[] {
  const issues: Issue[] = [];
  const { room, furniture } = project;
  if (!project.scaleConfirmed || room.width <= 0 || room.depth <= 0 || room.height <= 0) {
    issues.push({ id: "invalid-room", code: "INVALID", severity: "error", kind: "Hard constraint", title: "Incomplete room configuration", description: "Room dimensions must be positive and the scale must be confirmed.", measurement: `${room.width} × ${room.depth} × ${room.height} mm`, suggestion: "Confirm valid room dimensions in Room setup.", objectIds: [] });
  }
  if (furniture.length === 0) {
    issues.push({ id: "empty-room", code: "INVALID", severity: "warning", kind: "Recommendation", title: "No furniture specified", description: "The room is empty, so spatial verification is incomplete.", measurement: "0 objects", suggestion: "Add products from the catalog.", objectIds: [] });
  }

  for (const item of furniture) {
    const rect = furnitureRect(item);
    if (item.width <= 0 || item.depth <= 0 || item.height <= 0) {
      issues.push({ id: `dimensions-${item.id}`, code: "INVALID", severity: "error", kind: "Hard constraint", title: `Invalid dimensions · ${item.name}`, description: "Every furniture dimension must be greater than zero.", measurement: `${item.width} × ${item.depth} × ${item.height} mm`, suggestion: "Enter valid dimensions in object properties.", objectIds: [item.id] });
    }
    if (!fitsRoom(rect, room.width, room.depth)) {
      const box = extents(rect);
      issues.push({ id: `bounds-${item.id}`, code: "BOUNDARY", severity: "error", kind: "Hard constraint", title: `Outside room · ${item.name}`, description: "The object's rotated footprint crosses the inside face of a wall.", measurement: `Footprint ${mm(box.minX)}, ${mm(box.minY)} → ${mm(box.maxX)}, ${mm(box.maxY)}`, suggestion: "Move the object fully inside the room boundary.", objectIds: [item.id] });
    }
  }

  for (let i = 0; i < furniture.length; i++) {
    for (let j = i + 1; j < furniture.length; j++) {
      const a = furniture[i], b = furniture[j];
      if (overlaps(furnitureRect(a), furnitureRect(b))) {
        issues.push({ id: `collision-${a.id}-${b.id}`, code: "COLLISION", severity: "error", kind: "Hard constraint", title: "Furniture overlap", description: `${a.name} intersects ${b.name}. Their rotated 2D footprints share area.`, measurement: `${a.sku} ↔ ${b.sku}`, suggestion: "Move or rotate one object until the footprints no longer intersect.", objectIds: [a.id, b.id] });
      }
    }
  }

  for (const opening of room.openings) {
    if (opening.type === "radiator" || (opening.type === "door" && !settings.doorClearance) || (opening.type === "window" && !settings.checkWindows)) continue;
    const zone = openingZone(opening, room.width, room.depth);
    for (const item of furniture) {
      if (!overlaps(furnitureRect(item), zone)) continue;
      const door = opening.type === "door";
      issues.push({
        id: `${opening.type}-${opening.id}-${item.id}`, code: door ? "DOOR" : "WINDOW", severity: door ? "error" : "warning", kind: door ? "Hard constraint" : "Recommendation",
        title: `${door ? "Door swing blocked" : "Window approach obstructed"} · ${item.name}`,
        description: `${item.name} intersects the ${door ? `${mm(opening.width)} deep inward door swing` : "60 cm window access zone"}.`,
        measurement: `Object centre ${mm(item.x)}, ${mm(item.y)} · zone ${mm(zone.width)} × ${mm(zone.depth)}`,
        suggestion: door ? "Move the object outside the full door swing area." : "Leave 60 cm clear in front of the window for access.",
        objectIds: [item.id], zone,
      });
    }
  }

  for (let i = 0; i < furniture.length; i++) {
    for (let j = i + 1; j < furniture.length; j++) {
      const a = furniture[i], b = furniture[j], ae = extents(furnitureRect(a)), be = extents(furnitureRect(b));
      const gapX = Math.max(ae.minX - be.maxX, be.minX - ae.maxX, 0);
      const gapY = Math.max(ae.minY - be.maxY, be.minY - ae.maxY, 0);
      const overlapX = Math.min(ae.maxX, be.maxX) - Math.max(ae.minX, be.minX);
      const overlapY = Math.min(ae.maxY, be.maxY) - Math.max(ae.minY, be.minY);
      const separated = (gapX > 20 && overlapY > 100) || (gapY > 20 && overlapX > 100);
      const gap = gapX > 20 && overlapY > 100 ? gapX : gapY;
      if (separated && gap < settings.minPassage) {
        issues.push({ id: `passage-${a.id}-${b.id}`, code: "PASSAGE", severity: "warning", kind: "Recommendation", title: "Narrow passage", description: `${a.name} and ${b.name} leave less than the configured clear passage.`, measurement: `${mm(gap)} clear · ${mm(settings.minPassage)} recommended`, suggestion: "Increase the gap or adjust the recommendation threshold if appropriate for this project.", objectIds: [a.id, b.id] });
      }
    }
  }
  return issues;
}
