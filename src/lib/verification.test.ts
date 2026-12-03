import test from "node:test";
import assert from "node:assert/strict";
import { fitsRoom, overlaps } from "./geometry";
import { createDemoProject, furnitureFromProduct } from "./demo";
import { getProduct } from "./catalog";
import { furnitureCsv } from "./export";
import { verifyProject } from "./verification";

const rect = { cx: 0, cy: 0, width: 100, depth: 100, rotation: 0 };

test("oriented rectangles detect intersection and reject separated objects", () => {
  assert.equal(overlaps(rect, { ...rect, cx: 80 }), true);
  assert.equal(overlaps(rect, { ...rect, cx: 180 }), false);
  assert.equal(overlaps(rect, { ...rect, cx: 140, cy: 140, rotation: 45 }), false);
});

test("touching furniture edges are not counted as collisions", () => {
  assert.equal(overlaps(rect, { ...rect, cx: 100 }), false);
});

test("room bounds account for rotated corners", () => {
  const square = { cx: 50, cy: 50, width: 100, depth: 100, rotation: 45 };
  assert.equal(fitsRoom(square, 200, 200), false);
  assert.equal(fitsRoom({ ...square, cx: 100, cy: 100 }, 200, 200), true);
});

test("demo verification reports real door and passage geometry", () => {
  const issues = verifyProject(createDemoProject());
  assert.ok(issues.some((issue) => issue.code === "DOOR" && issue.severity === "error"));
  assert.ok(issues.some((issue) => issue.code === "PASSAGE" && issue.kind === "Recommendation"));
});

test("window access can be disabled without changing hard constraints", () => {
  const project = createDemoProject();
  project.furniture = [furnitureFromProduct(getProduct("base-60")!, 3900, 300)];
  const enabled = verifyProject(project);
  const disabled = verifyProject(project, { minPassage: 600, doorClearance: true, checkWindows: false });
  assert.ok(enabled.some((issue) => issue.code === "WINDOW"));
  assert.ok(!disabled.some((issue) => issue.code === "WINDOW"));
});

test("CSV groups quantities, dimensions and total price", () => {
  const product = getProduct("base-60")!;
  const csv = furnitureCsv([furnitureFromProduct(product, 300, 300), furnitureFromProduct(product, 1000, 300)]);
  assert.match(csv, /"KT-B60-GR"/);
  assert.match(csv, /"2","429\.00","858\.00"/);
  assert.match(csv, /"TOTAL","858\.00"/);
});
