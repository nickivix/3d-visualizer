import { getProduct } from "./catalog";
import type { Furniture, Product, Project } from "./types";

export const uid = (prefix = "obj") => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

export function furnitureFromProduct(product: Product, x: number, y: number, rotation = 0): Furniture {
  return { ...product, id: uid("f"), productId: product.id, x, y, rotation };
}

export function createDemoProject(): Project {
  const items = [
    furnitureFromProduct(getProduct("base-60")!, 350, 310),
    furnitureFromProduct(getProduct("base-80")!, 1050, 310),
    furnitureFromProduct(getProduct("base-60")!, 1750, 310),
    furnitureFromProduct(getProduct("fridge-70")!, 350, 1100, 90),
    furnitureFromProduct(getProduct("island-180")!, 2900, 2500),
    furnitureFromProduct(getProduct("stool-45")!, 2400, 3500),
    furnitureFromProduct(getProduct("stool-45")!, 3200, 3250),
  ];
  return {
    id: "demo-kitchen",
    name: "Havel Studio Kitchen",
    room: {
      width: 5200, depth: 4200, height: 2700, wallThickness: 120,
      openings: [
        { id: "door-main", type: "door", wall: "south", offset: 1850, width: 900, height: 2100, bottom: 0 },
        { id: "window-north", type: "window", wall: "north", offset: 3300, width: 1200, height: 1200, bottom: 900 },
        { id: "radiator-north", type: "radiator", wall: "north", offset: 3450, width: 900, height: 600, bottom: 200 },
      ],
    },
    furniture: items,
    scaleConfirmed: true,
    updatedAt: Date.now(),
  };
}

export function createEmptyProject(name: string, width: number, depth: number, height: number, sourcePlan?: string): Project {
  return {
    id: uid("project"), name, sourcePlan, scaleConfirmed: true, updatedAt: Date.now(),
    room: {
      width, depth, height, wallThickness: 120,
      openings: [
        { id: uid("door"), type: "door", wall: "south", offset: Math.max(100, width * 0.15), width: 900, height: 2100, bottom: 0 },
        { id: uid("window"), type: "window", wall: "north", offset: Math.max(100, width * 0.55), width: 1200, height: 1200, bottom: 900 },
      ],
    },
    furniture: [],
  };
}
