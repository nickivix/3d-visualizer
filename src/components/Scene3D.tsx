'use client';

import { type ReactNode } from "react";
import { Canvas, type ThreeEvent } from "@react-three/fiber";
import { Edges, OrbitControls } from "@react-three/drei";
import type { Furniture, Project, Room, WallSide } from "@/lib/types";

const METRE = 0.001;
const WALL_COLOR = "#dedbd5";

type Vector3 = [number, number, number];

type SolidBoxProps = {
  position: Vector3;
  size: Vector3;
  color: string;
  opacity?: number;
};

function SolidBox({ position, size, color, opacity = 1 }: SolidBoxProps) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={0.82}
        transparent={opacity < 1}
        opacity={opacity}
        depthWrite={opacity === 1}
      />
    </mesh>
  );
}

function Wall({ side, room }: { side: WallSide; room: Room }) {
  const length = (side === "north" || side === "south" ? room.width : room.depth) * METRE;
  const height = room.height * METRE;
  const thickness = room.wallThickness * METRE;
  const openings = room.openings
    .filter((opening) => opening.wall === side && opening.type !== "radiator")
    .sort((a, b) => a.offset - b.offset);
  const parts: ReactNode[] = [];
  let cursor = 0;

  for (const opening of openings) {
    const start = Math.max(0, opening.offset * METRE);
    const end = Math.min(length, (opening.offset + opening.width) * METRE);
    const bottom = Math.max(0, opening.bottom * METRE);
    const top = Math.min(height, (opening.bottom + opening.height) * METRE);
    if (end <= start || top <= bottom) continue;

    const center = (start + end) / 2 - length / 2;
    if (start > cursor) {
      parts.push(
        <SolidBox
          key={`${opening.id}-before`}
          position={[(cursor + start) / 2 - length / 2, height / 2, 0]}
          size={[start - cursor, height, thickness]}
          color={WALL_COLOR}
        />,
      );
    }
    if (bottom > 0) {
      parts.push(
        <SolidBox
          key={`${opening.id}-below`}
          position={[center, bottom / 2, 0]}
          size={[end - start, bottom, thickness]}
          color={WALL_COLOR}
        />,
      );
    }
    if (top < height) {
      parts.push(
        <SolidBox
          key={`${opening.id}-above`}
          position={[center, (top + height) / 2, 0]}
          size={[end - start, height - top, thickness]}
          color={WALL_COLOR}
        />,
      );
    }

    parts.push(
      <SolidBox
        key={`${opening.id}-insert`}
        position={[center, (bottom + top) / 2, 0]}
        size={[end - start, top - bottom, opening.type === "door" ? 0.045 : 0.02]}
        color={opening.type === "door" ? "#796552" : "#71b7df"}
        opacity={opening.type === "window" ? 0.38 : 1}
      />,
    );
    cursor = Math.max(cursor, end);
  }

  if (cursor < length) {
    parts.push(
      <SolidBox
        key={`${side}-end`}
        position={[(cursor + length) / 2 - length / 2, height / 2, 0]}
        size={[length - cursor, height, thickness]}
        color={WALL_COLOR}
      />,
    );
  }

  const position: Vector3 =
    side === "north" ? [0, 0, -room.depth * METRE / 2] :
    side === "south" ? [0, 0, room.depth * METRE / 2] :
    side === "east" ? [room.width * METRE / 2, 0, 0] :
    [-room.width * METRE / 2, 0, 0];
  const rotation: Vector3 = [0, side === "east" || side === "west" ? -Math.PI / 2 : 0, 0];

  return <group position={position} rotation={rotation}>{parts}</group>;
}

function FurnitureBox({
  item,
  room,
  selected,
  onSelect,
}: {
  item: Furniture;
  room: Room;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  const select = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onSelect(item.id);
  };

  return (
    <mesh
      position={[item.x * METRE - room.width * METRE / 2, item.height * METRE / 2, item.y * METRE - room.depth * METRE / 2]}
      rotation={[0, -item.rotation * Math.PI / 180, 0]}
      onClick={select}
    >
      <boxGeometry args={[item.width * METRE, item.height * METRE, item.depth * METRE]} />
      <meshStandardMaterial
        color={item.color}
        roughness={0.72}
        emissive={selected ? "#d97706" : "#000000"}
        emissiveIntensity={selected ? 0.42 : 0}
      />
      {selected && <Edges color="#f59e0b" lineWidth={2} />}
    </mesh>
  );
}

export type Scene3DProps = {
  project: Project;
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export default function Scene3D({ project, selectedId, onSelect }: Scene3DProps) {
  const { room } = project;
  const width = room.width * METRE;
  const depth = room.depth * METRE;
  const height = room.height * METRE;
  const span = Math.max(width, depth, 1);
  const cameraPosition: Vector3 = [span * 1.05, Math.max(span * 0.9, height * 1.35), span * 1.2];
  const walls: WallSide[] = ["north", "south", "east", "west"];

  return (
    <Canvas
      key={`${width}-${depth}-${height}`}
      style={{ width: "100%", height: "100%" }}
      camera={{ position: cameraPosition, fov: 45, near: 0.05, far: Math.max(100, span * 20) }}
      dpr={[1, 2]}
    >
      <color attach="background" args={["#eef0f2"]} />
      <ambientLight intensity={1.15} />
      <hemisphereLight args={["#ffffff", "#8b8f91", 0.75]} />
      <directionalLight position={[span, span * 1.6, span]} intensity={1.8} color="#ffffff" />

      <SolidBox position={[0, -0.04, 0]} size={[width, 0.08, depth]} color="#bcb7ae" />
      {walls.map((side) => <Wall key={side} side={side} room={room} />)}
      {project.furniture.map((item) => (
        <FurnitureBox
          key={item.id}
          item={item}
          room={room}
          selected={item.id === selectedId}
          onSelect={onSelect}
        />
      ))}

      <OrbitControls
        makeDefault
        target={[0, height * 0.25, 0]}
        enableDamping
        dampingFactor={0.08}
        minDistance={0.5}
        maxDistance={span * 5}
        maxPolarAngle={Math.PI / 2 - 0.02}
      />
    </Canvas>
  );
}
