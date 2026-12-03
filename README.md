# Forma — 3D Space Planning & Verification

A compact Assessment Day prototype for dimensionally accurate room planning. It runs entirely in the browser with a preloaded demo kitchen; no account, API key, or external service is required.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build       # production build
npm run test:unit   # geometry and CSV tests
npm run test:e2e    # Playwright demo / issues / CSV smoke test
npm test            # all tests
```

Playwright uses the preinstalled Chromium at `/opt/pw-browsers/chromium`.

## Implemented

- **Room:** One rectangular room with editable width, depth, and wall height in centimetres; internal calculations use millimetres. South-wall door and north-wall window are represented in 2D and as actual wall openings in 3D.
- **2D editor:** SVG top-down view with catalog insertion, pointer dragging, 90° rotation, deletion, numeric placement/dimension editing, dimensions, and visible clearance zones.
- **3D view:** React Three Fiber scene using the same state as 2D. Furniture uses dimensionally accurate boxes; walls have segmented door/window openings. Includes object selection, lighting, perspective camera, and OrbitControls. Use **2D Plan**, **Split**, or **3D View**.
- **Catalog:** 12 realistic fictional products marked **DEMO**, with categories, SKU, dimensions, and EUR prices. Dimensions and prices can be inspected/edited per placed item.
- **Deterministic verification:** Rotated separating-axis furniture intersections, rotated room-boundary checks, door swing clearance, 60 cm window access, configurable minimum passage (default 60 cm), and invalid/empty configuration checks. Hard constraints and recommendations are separately labelled. Every finding includes measured geometry, affected objects, and a correction suggestion; selecting a finding highlights its object.
- **Furniture schedule:** Grouped quantities by SKU/dimensions, unit prices, line totals, project total, and a real CSV download with the same data.
- **Demo project:** `Havel Studio Kitchen` includes deliberate door-clearance and passage issues.
- **Persistence:** Room and furniture state autosaves to browser localStorage. Use browser site-data controls to clear it and restore the original demo.

## Simulated / intentionally limited

- Uploaded PNG/JPEG/WebP images are displayed only as room-scaled, semi-transparent **2D reference underlays**. There is no PDF parsing, plan recognition, automatic measurement, or geometry extraction. The underlay is session-only and is not included in verification or 3D.
- Furniture is procedural box geometry, not manufacturer CAD or photorealistic rendering.
- Door clearance uses a conservative rectangular inward-swing envelope. Window access and passage thresholds are planning recommendations, not regulatory certification.
- Products, names, SKUs, and prices are fictional demo data. Currency is EUR.
- No authentication, cloud database, Supabase, multi-room support, PDF/print quotation, undo/redo, mobile layout, or backend integration.
- 3D supports selection and camera orbit; moving and rotating furniture is performed in 2D or the Properties panel.

## Key files

- `src/lib/geometry.ts` — oriented geometry primitives
- `src/lib/verification.ts` — deterministic rule engine
- `src/lib/export.ts` — grouped CSV generation
- `src/components/PlanEditor.tsx` — SVG editor
- `src/components/Scene3D.tsx` — React Three Fiber scene
- `src/app/page.tsx` — shared workspace state and local persistence
- `src/lib/verification.test.ts` — geometry/business-logic tests
- `tests/workspace.spec.ts` — end-to-end smoke test
