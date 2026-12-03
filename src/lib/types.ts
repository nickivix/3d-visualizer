export type Vec2 = { x: number; y: number };
export type WallSide = "north" | "south" | "east" | "west";
export type OpeningType = "door" | "window" | "radiator";
export type ModelType = "cabinet" | "island" | "fridge" | "stool" | "table" | "sofa" | "chair" | "wardrobe" | "desk" | "shelving" | "box";

export type Opening = {
  id: string;
  type: OpeningType;
  wall: WallSide;
  offset: number;
  width: number;
  height: number;
  bottom: number;
};

export type Room = {
  width: number;
  depth: number;
  height: number;
  wallThickness: number;
  openings: Opening[];
};

export type Product = {
  id: string;
  sku: string;
  name: string;
  category: "Kitchen" | "Storage" | "Tables" | "Seating" | "Living" | "Workspace";
  width: number;
  depth: number;
  height: number;
  price: number;
  color: string;
  model: ModelType;
  description: string;
};

export type Furniture = {
  id: string;
  productId: string;
  sku: string;
  name: string;
  category: string;
  width: number;
  depth: number;
  height: number;
  price: number;
  color: string;
  model: ModelType;
  x: number;
  y: number;
  rotation: number;
};

export type Project = {
  id: string;
  name: string;
  room: Room;
  furniture: Furniture[];
  scaleConfirmed: boolean;
  sourcePlan?: string;
  updatedAt: number;
};

export type Rect = { cx: number; cy: number; width: number; depth: number; rotation: number };

export type Issue = {
  id: string;
  code: "BOUNDARY" | "COLLISION" | "DOOR" | "WINDOW" | "RADIATOR" | "PASSAGE" | "INVALID";
  severity: "error" | "warning";
  kind: "Hard constraint" | "Recommendation";
  title: string;
  description: string;
  measurement: string;
  suggestion: string;
  objectIds: string[];
  zone?: Rect;
  correction?: { objectId: string; x: number; y: number; rotation?: number };
};

export type VerificationSettings = {
  minPassage: number;
  doorClearance: boolean;
  checkWindows: boolean;
};
