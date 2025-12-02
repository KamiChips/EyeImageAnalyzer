import { useRef } from "react";

export default function useDrawingTools() {
  const isDrawing = useRef(false);
  const startPos = useRef<{ x: number; y: number } | null>(null);
  return { isDrawing, startPos };
}
