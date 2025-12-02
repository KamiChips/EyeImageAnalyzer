import { useState } from "react";

export type LineData = { tool: "brush" | "eraser"; points: number[]; strokeWidth: number; };
export type RectData = { id: string; x: number; y: number; width: number; height: number; };
export type CircleData = { id: string; x: number; y: number; radius: number; };

export type MaskLayer = {
  id?: number | string; // puede no tener id hasta crearla
  name: string;
  color: string;
  lines: LineData[];
  rectangles: RectData[];
  circles: CircleData[];
  isVisible: boolean;
};

export default function useMaskManager(initial = []) {
  const [masks, setMasks] = useState<MaskLayer[]>(initial);
  const [activeMaskIndex, setActiveMaskIndex] = useState<number>(0);

  const addMask = () => {
    const newMask: MaskLayer = { id: `${Date.now()}`, name: `Mask ${masks.length + 1}`, color: "#2E66D9", lines: [], rectangles: [], circles: [], isVisible: true };
    setMasks(prev => [...prev, newMask]);
    setActiveMaskIndex(masks.length);
  };

  const deleteMask = (indexOrId: number | string) => {
    setMasks(prev => {
      const next = prev.filter(m => (typeof indexOrId === "number" ? prev.indexOf(m) !== indexOrId : m.id !== indexOrId));
      setActiveMaskIndex(Math.max(0, Math.min(next.length - 1, activeMaskIndex)));
      return next;
    });
  };

  const setMasksDirect = (next: MaskLayer[]) => setMasks(next);
  const updateMaskAt = (index: number, updater: (m: MaskLayer) => MaskLayer) => {
    setMasks(prev => prev.map((m, i) => i === index ? updater(m) : m));
  };

  const getActiveMaskId = () => masks[activeMaskIndex]?.id;

  return {
    masks, setMasks, setMasksDirect, addMask, deleteMask, updateMaskAt,
    activeMaskIndex, setActiveMaskIndex, getActiveMaskId
  };
}
