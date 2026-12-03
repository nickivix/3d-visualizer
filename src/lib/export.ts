import type { Furniture } from "./types";

export function furnitureCsv(items: Furniture[]): string {
  const groups = new Map<string, { item: Furniture; quantity: number }>();
  for (const item of items) {
    const key = `${item.sku}-${item.width}-${item.depth}-${item.height}`;
    const group = groups.get(key);
    if (group) group.quantity += 1;
    else groups.set(key, { item, quantity: 1 });
  }
  const cell = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;
  const rows: (string | number)[][] = [["SKU", "Product", "Width (cm)", "Depth (cm)", "Height (cm)", "Quantity", "Unit price EUR", "Total EUR"]];
  for (const { item, quantity } of groups.values()) {
    rows.push([item.sku, item.name, item.width / 10, item.depth / 10, item.height / 10, quantity, item.price.toFixed(2), (item.price * quantity).toFixed(2)]);
  }
  rows.push(["", "", "", "", "", "", "TOTAL", items.reduce((sum, item) => sum + item.price, 0).toFixed(2)]);
  return rows.map((row) => row.map(cell).join(",")).join("\r\n");
}

export function downloadCsv(items: Furniture[]) {
  const blob = new Blob(["\ufeff", furnitureCsv(items)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "forma-furniture-list.csv";
  link.click();
  URL.revokeObjectURL(url);
}
