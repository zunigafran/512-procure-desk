import { useSyncExternalStore } from "react";

export type Unit = { one: string; many: string };
export type Material = {
  id: string;
  name: string;
  format: string;
  finish: string;
  unit: Unit;
};
export type Room = { id: string; name: string; materials: Material[] };
export type Line = { materialId: string; quantity: number };
export type Draft = {
  id: string;
  project: string;
  zohoNumber: string;
  lines: Record<string, Line[]>;
};

export const BOX: Unit = { one: "box", many: "boxes" };
export const LINEAR: Unit = { one: "foot", many: "feet" };

// Example rooms and drafts. Replace with the catalog and the quote from Zoho.
export const ROOMS: Room[] = [
  {
    id: "kitchen",
    name: "Kitchen",
    materials: [
      {
        id: "calacatta-line--2x2-polished",
        name: "Calacatta Line",
        format: "2×2",
        finish: "Polished",
        unit: BOX,
      },
      {
        id: "kiln-zellige--4x4-blue",
        name: "Kiln Zellige",
        format: "4×4",
        finish: "Glossy",
        unit: BOX,
      },
      {
        id: "linen-porcelain--12x24-matte",
        name: "Linen Porcelain",
        format: "12×24",
        finish: "Matte",
        unit: BOX,
      },
    ],
  },
  {
    id: "bath",
    name: "Bath",
    materials: [
      {
        id: "travertine-edit--18x18-honed",
        name: "Travertine Edit",
        format: "18×18",
        finish: "Honed",
        unit: BOX,
      },
      {
        id: "gloss-subway--3x6-gloss",
        name: "Gloss Subway",
        format: "3×6",
        finish: "Gloss",
        unit: BOX,
      },
    ],
  },
  {
    id: "floor",
    name: "Floor",
    materials: [
      {
        id: "harbor-oak--7-plank-matte",
        name: "Harbor Oak",
        format: "7″ plank",
        finish: "Matte",
        unit: BOX,
      },
      {
        id: "greige-loop--12-roll",
        name: "Greige Loop",
        format: "12′ roll",
        finish: "Textured",
        unit: LINEAR,
      },
    ],
  },
  {
    id: "living",
    name: "Living",
    materials: [
      {
        id: "slate-field--12x24-matte",
        name: "Slate Field",
        format: "12×24",
        finish: "Matte",
        unit: BOX,
      },
    ],
  },
];

export const emptyLines = (): Record<string, Line[]> =>
  Object.fromEntries(ROOMS.map((room) => [room.id, []]));

const EXAMPLE_DRAFTS: Draft[] = [
  {
    id: "travis",
    project: "Travis Heights",
    zohoNumber: "",
    lines: {
      ...emptyLines(),
      kitchen: [
        { materialId: "calacatta-line--2x2-polished", quantity: 4 },
        { materialId: "kiln-zellige--4x4-blue", quantity: 2 },
      ],
    },
  },
  {
    id: "riverside",
    project: "Riverside",
    zohoNumber: "",
    lines: emptyLines(),
  },
];

const cloneDrafts = (source: Draft[]): Draft[] =>
  source.map((draft) => ({
    ...draft,
    lines: Object.fromEntries(
      Object.entries(draft.lines).map(([roomId, lines]) => [
        roomId,
        lines.map((line) => ({ ...line })),
      ]),
    ),
  }));

let drafts = cloneDrafts(EXAMPLE_DRAFTS);
const listeners = new Set<() => void>();

export const getDrafts = () => drafts;

export const updateDrafts = (updater: (current: Draft[]) => Draft[]) => {
  drafts = updater(drafts);
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useDrafts = () =>
  useSyncExternalStore(subscribe, getDrafts, getDrafts);

export const materialIn = (room: Room, id: string) =>
  room.materials.find((item) => item.id === id);

export const soldAs = (draft: Draft) => {
  const usesLinear = ROOMS.some((room) =>
    (draft.lines[room.id] ?? []).some(
      (line) => materialIn(room, line.materialId)?.unit === LINEAR,
    ),
  );
  return usesLinear ? "whole units" : "whole boxes";
};

export const unitLabel = (unit: Unit, quantity: number) =>
  quantity === 1 ? unit.one : unit.many;

export const quantityOn = (draft: Draft, roomId: string, materialId: string) =>
  (draft.lines[roomId] ?? []).find((line) => line.materialId === materialId)
    ?.quantity;
