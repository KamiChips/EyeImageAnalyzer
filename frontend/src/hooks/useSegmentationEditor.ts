import { useEffect, useRef, useState } from "react";
import calcImgProps, { STAGE_WIDTH, STAGE_HEIGHT } from "../utils/calcImgProps";
import useImageLoader from "./useImageLoader";
import useMaskManager, { type MaskLayer } from "./useMaskManager";
import useDrawingTools from "./useDrawningTools";
import useCropMode from "./useCropMode";
import useUndoRedo from "./useUndoRedo";
import * as imageService from "../services/imageService";
import * as maskService from "../services/maskService";

export type ToolType = "brush" | "eraser" | "rectangle" | "circle";

export default function useSegmentationEditor(existingImageId?: string) {
  const [imageObj, setImageObj] = useState<HTMLImageElement | null>(null);
  const [imgProps, setImgProps] = useState({ x: 0, y: 0, width: STAGE_WIDTH, height: STAGE_HEIGHT });
  const stageRef = useRef<any>(null);

  const { fileInputRef, triggerFileInput } = useImageLoader();
  const maskManager = useMaskManager();
  const { isDrawing, startPos } = useDrawingTools();
  const { isCropMode, setIsCropMode } = useCropMode();
  const undoRedo = useUndoRedo<MaskLayer[]>();

  const [projectName, setProjectName] = useState("Sin Titulo");
  const [tool, setTool] = useState<ToolType>("brush");
  const [brushSize, setBrushSize] = useState(15);
  const [eraserSize, setEraserSize] = useState(30);

  const currentSize = tool === "brush" ? brushSize : eraserSize;
  const setCurrentSize = tool === "brush" ? setBrushSize : setEraserSize;

  const [imageId, setImageId] = useState<string | undefined>(existingImageId);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z") { e.preventDefault(); handleUndo(); }
      if ((e.ctrlKey || e.metaKey) && e.key === "y") { e.preventDefault(); handleRedo(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.src = ev.target?.result as string;
        img.onload = () => {
          setImageObj(img);
          setImgProps(calcImgProps(img) as any);
          undoRedo.setHistory([]);
          undoRedo.setFuture([]);
          // reset masks on new image:
          maskManager.setMasksDirect([{ id: `${Date.now()}`, name: "Mask 1", color: "#df4b26", lines: [], rectangles: [], circles: [], isVisible: true }]);
          setImageId(undefined);
        };
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleMouseDown = (e: any) => {
    if (isCropMode || maskManager.masks.length === 0) return;
    const pos = e.target.getStage().getPointerPosition();
    isDrawing.current = true;
    undoRedo.push(maskManager.masks);
    // add new shape depending tool
    maskManager.setMasksDirect(maskManager.masks.map((mask, i) => {
      if (i === maskManager.activeMaskIndex) {
        if (tool === "rectangle") {
          startPos.current = { x: pos.x, y: pos.y };
          return { ...mask, rectangles: [...mask.rectangles, { id: `${Date.now()}`, x: pos.x, y: pos.y, width: 0, height: 0 }] };
        }
        if (tool === "circle") {
          startPos.current = { x: pos.x, y: pos.y };
          return { ...mask, circles: [...mask.circles, { id: `${Date.now()}`, x: pos.x, y: pos.y, radius: 0 }] };
        }
        // brush or eraser
        return { ...mask, lines: [...mask.lines, { tool: tool === "eraser" ? "eraser" : "brush", points: [pos.x, pos.y], strokeWidth: currentSize }] };
      }
      return mask;
    }));
  };

  const handleMouseMove = (e: any) => {
    if (!isDrawing.current || isCropMode) return;
    const stage = e.target.getStage();
    const pt = stage.getPointerPosition();
    maskManager.setMasksDirect(maskManager.masks.map((mask, i) => {
      if (i === maskManager.activeMaskIndex) {
        if (tool === "rectangle" && startPos.current) {
          const newRects = [...mask.rectangles];
          const last = newRects[newRects.length - 1];
          last.width = pt.x - startPos.current.x;
          last.height = pt.y - startPos.current.y;
          return { ...mask, rectangles: newRects };
        } else if (tool === "circle" && startPos.current) {
          const newCircles = [...mask.circles];
          const last = newCircles[newCircles.length - 1];
          const dx = pt.x - startPos.current.x;
          const dy = pt.y - startPos.current.y;
          last.radius = Math.sqrt(dx * dx + dy * dy);
          return { ...mask, circles: newCircles };
        } else if (tool === "brush" || tool === "eraser") {
          const lines = [...mask.lines];
          let lastLine = lines[lines.length - 1];
          if (!lastLine) return mask;
          lastLine = { ...lastLine, points: lastLine.points.concat([pt.x, pt.y]) };
          lines.splice(lines.length - 1, 1, lastLine);
          return { ...mask, lines };
        }
      }
      return mask;
    }));
  };

  const handleMouseUp = () => {
    isDrawing.current = false;
    startPos.current = null;
  };

  // export canvas as dataURL
  const exportToDataURL = (pixelRatio = 2): string | null => {
    if (!stageRef.current) return null;
    return stageRef.current.toDataURL({ pixelRatio });
  };

  // Save flow: create/update image then create/update masks
  const handleSaveProject = async () => {
    try {
      if (!imageObj) {
        alert("No hay imagen para guardar.");
        return;
      }
      // 1) obtener base64 del canvas (PNG) para guardar en servidor si quieres
      const base64 = exportToDataURL(2) || null;

      // 2) prepare image payload
      const imagePayload: any = {
        name: projectName,
        // store preview or full canvas
        imageBase64: base64,
      };

      let savedImageResp;
      if (imageId) {
        // update existing image
        savedImageResp = await imageService.updateImage(imageId, imagePayload);
      } else {
        savedImageResp = await imageService.createImage(imagePayload);
        // backend should return created image with id
        // assume response data shape: { id: '...' } or { data: { id: '...'} }
      }

      const savedImageId = (savedImageResp.data && (savedImageResp.data.id || savedImageResp.data._id)) || savedImageResp.data || imageId;
      if (!savedImageId && !imageId) {
        throw new Error("No se obtuvo imageId desde el backend.");
      }
      const finalImageId = savedImageId || imageId;
      setImageId(finalImageId);

      // 3) For each mask, if has id -> update, else create
      for (const mask of maskManager.masks) {
        // prepare mask payload according to backend expectation
        // We'll send: { image_id, name, color, segmented_part } where segmented_part is the JSON of the mask
        const maskPayload = {
          image_id: finalImageId,
          name: (mask as any).name || "mask",
          color: (mask as any).color || "#000000",
          segmented_part: JSON.stringify(mask),
        };

        // If mask.id exists and looks like DB id (not temporary timestamp string), try update
        const maskId = (mask as any).id;
        // Heuristic: backend ids are UUIDs or numeric; if maskId is a timestamp baseline (string of digits) we may still try POST to create
        const shouldUpdate = !!maskId && typeof maskId === "string" && maskId.length > 10 && !/^\d+$/.test(maskId); // crude heuristic

        try {
          if (shouldUpdate) {
            await maskService.updateMask(maskId as string, maskPayload);
          } else {
            const createResp = await maskService.createMask(maskPayload);
            // set created id back to mask so future saves update
            const createdMaskId = createResp.data && (createResp.data.id || createResp.data._id) || createResp.data;
            // update local mask id
            mask.id = createdMaskId || mask.id;
          }
        } catch (err) {
          console.error("Error creating/updating mask", err, mask);
        }
      }

      // 4) refresh masks from backend
      try {
        const masksResp = await maskService.getAllMasksByImageId(finalImageId);
        const serverMasks = masksResp.data || masksResp;
        // map serverMasks into local format if needed; here we simply replace masks
        maskManager.setMasksDirect(serverMasks);
      } catch (err) {
        // if refresh fails, we keep client masks
        console.warn("No se pudieron refrescar máscaras desde backend:", err);
      }

      alert("Proyecto guardado correctamente.");

    } catch (err) {
      console.error("Error saving project:", err);
      alert("Error al guardar proyecto. Ver consola.");
    }
  };

  const handleExportDownload = () => {
    const uri = exportToDataURL(2);
    if (!uri) return;
    const link = document.createElement("a");
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const cleanName = projectName.trim().replace(/\s+/g, "_") || "sin_titulo";
    link.download = `${cleanName}_segmentacion_${timestamp}.png`;
    link.href = uri;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleUndo = () => {
    const prev = undoRedo.popUndo();
    if (prev) {
      undoRedo.pushFuture(maskManager.masks);
      maskManager.setMasksDirect(prev);
    }
  };

  const handleRedo = () => {
    const next = undoRedo.popRedo();
    if (next) {
      undoRedo.push(maskManager.masks);
      maskManager.setMasksDirect(next);
    }
  };

  return {
    // state & refs
    imageObj, imgProps, stageRef, fileInputRef,
    projectName, setProjectName,
    tool, setTool, brushSize, setBrushSize, eraserSize, setEraserSize,
    currentSize, setCurrentSize,
    isCropMode, setIsCropMode,
    STAGE_WIDTH, STAGE_HEIGHT,
    // masks
    ...maskManager,
    history: undoRedo.history, future: undoRedo.future,
    // handlers
    handleImageUpload, handleMouseDown, handleMouseMove, handleMouseUp,
    handleSaveProject, handleExportDownload, handleUndo, handleRedo, triggerFileInput
  } as const;
}
