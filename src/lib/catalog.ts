import type { Product } from "./types";

export const PRODUCTS: Product[] = [
  { id: "base-60", sku: "KT-B60-GR", name: "Line base cabinet 60", category: "Kitchen", width: 600, depth: 620, height: 900, price: 429, color: "#59665f", model: "cabinet", description: "Handleless base unit with worktop" },
  { id: "base-80", sku: "KT-S80-GR", name: "Line sink cabinet 80", category: "Kitchen", width: 800, depth: 620, height: 900, price: 589, color: "#59665f", model: "cabinet", description: "Sink base unit with 20 mm worktop" },
  { id: "island-180", sku: "KT-I180-OA", name: "Atelier island 180", category: "Kitchen", width: 1800, depth: 900, height: 920, price: 1890, color: "#80664f", model: "island", description: "Freestanding preparation island" },
  { id: "fridge-70", sku: "KT-F70-ST", name: "Coldline tall fridge", category: "Kitchen", width: 700, depth: 700, height: 2100, price: 1399, color: "#7b858b", model: "fridge", description: "Full-height refrigerator enclosure" },
  { id: "stool-45", sku: "KT-S45-WL", name: "Arc counter stool", category: "Seating", width: 450, depth: 450, height: 680, price: 165, color: "#7d563d", model: "stool", description: "Counter-height timber stool" },
  { id: "table-160", sku: "TB-D160-OA", name: "Frame dining table", category: "Tables", width: 1600, depth: 900, height: 750, price: 749, color: "#896c4e", model: "table", description: "Six-person oak dining table" },
  { id: "chair-48", sku: "ST-C48-BK", name: "Nook dining chair", category: "Seating", width: 480, depth: 520, height: 820, price: 139, color: "#343c40", model: "chair", description: "Moulded seat dining chair" },
  { id: "sofa-220", sku: "LV-S220-ST", name: "Studio sofa 220", category: "Living", width: 2200, depth: 950, height: 780, price: 1690, color: "#697b78", model: "sofa", description: "Three-seat upholstered sofa" },
  { id: "armchair-85", sku: "LV-A85-RU", name: "Rest lounge chair", category: "Living", width: 850, depth: 900, height: 760, price: 699, color: "#925f4d", model: "chair", description: "Upholstered lounge armchair" },
  { id: "wardrobe-120", sku: "ST-W120-WH", name: "Modul wardrobe 120", category: "Storage", width: 1200, depth: 600, height: 2200, price: 999, color: "#b6b2a8", model: "wardrobe", description: "Double-door storage wardrobe" },
  { id: "shelf-90", sku: "ST-H90-OA", name: "Modul shelf 90", category: "Storage", width: 900, depth: 350, height: 1800, price: 349, color: "#8b7256", model: "shelving", description: "Open five-tier shelving unit" },
  { id: "desk-140", sku: "WK-D140-WH", name: "Work desk 140", category: "Workspace", width: 1400, depth: 700, height: 750, price: 379, color: "#b7b4aa", model: "desk", description: "Compact work surface with frame" },
];

export const getProduct = (id: string) => PRODUCTS.find((product) => product.id === id);
