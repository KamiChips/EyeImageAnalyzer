import React, { useState, useRef, useEffect } from "react";
import { Stage, Layer, Image as KonvaImage, Line, Group, Rect, Circle } from "react-konva";
import { maskService } from "../services/api";
import {
  Box,
  Button,
  Typography,
  Paper,
  List,
  ListItem,
  IconButton,
  Divider,
  Slider,
  Tooltip,
  TextField
} from "@mui/material";
import {
  Brush,
  Delete,
  Visibility,
  VisibilityOff,
  Add as AddIcon,
  ContentCut,
  Download,
  UploadFile,
  CropSquare,
  RadioButtonUnchecked,
  Undo,
  Redo,
  Save,
} from "@mui/icons-material";

// --- 1. FUNCIONES AUXILIARES ---
const hexToRgba = (hex: string, alpha: number) => {
    if (!/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex)) return 'transparent';
    let c: any = hex.substring(1).split('');
    if (c.length === 3) c = [c[0], c[0], c[1], c[1], c[2], c[2]];
    c = '0x' + c.join('');
    return 'rgba(' + [(c >> 16) & 255, (c >> 8) & 255, c & 255].join(',') + ',' + alpha + ')';
};

// --- TIPOS DE DATOS ---
interface LineData {
  tool: "brush" | "eraser";
  points: number[];
  strokeWidth: number;
}

interface RectData {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface CircleData {
  id: string;
  x: number;
  y: number;
  radius: number;
}

interface MaskLayer {
  id: number;
  name: string;
  color: string;
  lines: LineData[];
  rectangles: RectData[];
  circles: CircleData[];
  isVisible: boolean;
}

const STAGE_WIDTH = 800;
const STAGE_HEIGHT = 600;

export default function SegmentationEditor() {
  // --- 2. ESTADOS ---
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [imgProps, setImgProps] = useState({ x: 0, y: 0, width: STAGE_WIDTH, height: STAGE_HEIGHT });
  const stageRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [projectName, setProjectName] = useState("Sin Titulo");

  const [history, setHistory] = useState<MaskLayer[][]>([]);
  const [future, setFuture] = useState<MaskLayer[][]>([]);

  const [tool, setTool] = useState<"brush" | "eraser" | "rectangle" | "circle">("brush");
  const [brushSize, setBrushSize] = useState(15);
  const [eraserSize, setEraserSize] = useState(30);
  const [isCropMode, setIsCropMode] = useState(false);

  const [masks, setMasks] = useState<MaskLayer[]>([
    { id: 1, name: "Capa 1", color: "#df4b26", lines: [], rectangles: [], circles: [], isVisible: true },
  ]);
  const [activeMaskId, setActiveMaskId] = useState<number>(1);
  
  const isDrawing = useRef(false);
  const startPos = useRef<{x: number, y: number} | null>(null);

  const currentSize = tool === "brush" ? brushSize : eraserSize;
  const setCurrentSize = tool === "brush" ? setBrushSize : setEraserSize;

  // --- 3. LÓGICA GENERAL ---
  const calcImgProps = (img: HTMLImageElement) => {
    const ratio = Math.min(STAGE_WIDTH / img.width, STAGE_HEIGHT / img.height);
    const newWidth = img.width * ratio;
    const newHeight = img.height * ratio;
    return { x: (STAGE_WIDTH - newWidth) / 2, y: (STAGE_HEIGHT - newHeight) / 2, width: newWidth, height: newHeight };
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); handleUndo(); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') { e.preventDefault(); handleRedo(); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [history, future]);

  // --- 4. UNDO / REDO ---
  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setFuture([masks, ...future]);
    setMasks(previous);
    setHistory(history.slice(0, history.length - 1));
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setHistory([...history, masks]);
    setMasks(next);
    setFuture(future.slice(1));
  };

  // --- 5. DIBUJO ---
  const handleMouseDown = (e: any) => {
    if (isCropMode || !activeMaskId) return;
    isDrawing.current = true;
    const pos = e.target.getStage().getPointerPosition();
    setHistory([...history, masks]); setFuture([]); 

    setMasks(masks.map((mask) => {
        if (mask.id === activeMaskId) {
            if (tool === 'rectangle') {
                startPos.current = { x: pos.x, y: pos.y };
                return { ...mask, rectangles: [...mask.rectangles, { id: Date.now().toString(), x: pos.x, y: pos.y, width: 0, height: 0 }] };
            } 
            else if (tool === 'circle') {
                startPos.current = { x: pos.x, y: pos.y };
                return { ...mask, circles: [...mask.circles, { id: Date.now().toString(), x: pos.x, y: pos.y, radius: 0 }] };
            }
            else {
                return { ...mask, lines: [...mask.lines, { tool, points: [pos.x, pos.y], strokeWidth: currentSize }] };
            }
        }
        return mask;
    }));
  };

  const handleMouseMove = (e: any) => {
    if (!isDrawing.current || isCropMode || !activeMaskId) return;
    const stage = e.target.getStage();
    const point = stage.getPointerPosition();

    setMasks(masks.map((mask) => {
        if (mask.id === activeMaskId) {
            if (tool === 'rectangle' && startPos.current) {
                const newRects = [...mask.rectangles];
                const lastRect = newRects[newRects.length - 1];
                lastRect.width = point.x - startPos.current.x;
                lastRect.height = point.y - startPos.current.y;
                return { ...mask, rectangles: newRects };
            } 
            else if (tool === 'circle' && startPos.current) {
                const newCircles = [...mask.circles];
                const lastCircle = newCircles[newCircles.length - 1];
                const dx = point.x - startPos.current.x;
                const dy = point.y - startPos.current.y;
                lastCircle.radius = Math.sqrt(dx*dx + dy*dy);
                return { ...mask, circles: newCircles };
            }
            else if (tool === 'brush' || tool === 'eraser') {
                const lines = [...mask.lines];
                let lastLine = lines[lines.length - 1];
                if (!lastLine) return mask;
                lastLine.points = lastLine.points.concat([point.x, point.y]);
                lines.splice(lines.length - 1, 1, lastLine);
                return { ...mask, lines };
            }
        }
        return mask;
    }));
  };

  const handleMouseUp = () => { isDrawing.current = false; startPos.current = null; };

  // --- 6. GESTIÓN ---
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => { setImage(img); setImgProps(calcImgProps(img)); setHistory([]); setFuture([]); };
      };
      reader.readAsDataURL(file);
    }
  };

  const addMask = () => {
    setHistory([...history, masks]); setFuture([]);
    const newId = Date.now();
    setMasks([...masks, { id: newId, name: `Capa ${masks.length + 1}`, color: "#2E66D9", lines: [], rectangles: [], circles: [], isVisible: true }]);
    setActiveMaskId(newId);
  };

  const deleteMask = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setHistory([...history, masks]); setFuture([]);
    const newMasks = masks.filter((m) => m.id !== id);
    setMasks(newMasks);
    if (activeMaskId === id && newMasks.length > 0) setActiveMaskId(newMasks[0].id);
  };

  const changeMaskColor = (id: number, newColor: string) => {
    setMasks(masks.map((m) => (m.id === id ? { ...m, color: newColor } : m)));
  };

  const changeMaskName = (id: number, newName: string) => {
    setMasks(masks.map((m) => (m.id === id ? { ...m, name: newName } : m)));
  };

  const toggleVisibility = (id: number) => {
    setMasks(masks.map((m) => (m.id === id ? { ...m, isVisible: !m.isVisible } : m)));
  };

  const handleExport = () => {
    if (stageRef.current) {
        // Exportación simple (toda el área)
        const uri = stageRef.current.toDataURL({ pixelRatio: 2 });
        const link = document.createElement("a");
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const cleanName = projectName.trim().replace(/\s+/g, '_') || 'sin_titulo';
        const type = isCropMode ? 'recorte' : 'segmentacion';
        link.download = `${cleanName}_${type}_${timestamp}.png`;
        link.href = uri;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
  };

  // --- GUARDAR (CONEXIÓN REAL AL BACKEND) ---
  const handleSave = async () => {
    // Validación simple
    if (masks.length === 0) {
        alert("No hay nada que guardar.");
        return;
    }

    try {
        // PREPARAR DATOS EXACTOS PARA EL BACKEND (MaskController.ts)
        const payload = {
            // NOTA IMPORTANTE: Para que esto funcione en la BD real, 
            // estos IDs deben existir en tus tablas 'users' e 'images'.
            // Si usas IDs inventados como "TEMP...", la base de datos dará error 500.
            image_id: "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11", // Ejemplo de UUID válido
            user_id: "b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22",  // Ejemplo de UUID válido
            
            // Convertimos el objeto de dibujo a texto
            segmented_part: JSON.stringify(masks) 
        };

        console.log("Enviando datos al backend...", payload);
        
        // Llamada al servicio
        await maskService.save(payload);

        alert("¡Segmentación guardada exitosamente en la Base de Datos!");

    } catch (error) {
        console.error("Error al guardar:", error);
        alert("Error al guardar. Revisa la consola y asegúrate de que los IDs de usuario/imagen sean válidos en tu BD.");
    }
  };

  // --- 8. RENDERIZADO ---
  return (
    // CAMBIO 1: Altura ajustada restando el header (aprox 100px)
    <Box sx={{ display: "flex", gap: 2, height: "calc(100vh - 100px)", p: 2 }}>
      
      {/* PANEL IZQUIERDO */}
      <Paper sx={{ width: 300, p: 2, display: "flex", flexDirection: "column", gap: 2, height: "100%" }}>
        
        <TextField 
            label="Nombre del Proyecto" 
            variant="outlined" size="small" fullWidth
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
        />

        <input type="file" accept="image/*" ref={fileInputRef} style={{ display: "none" }} onChange={handleImageUpload} />
        <Button variant="outlined" startIcon={<UploadFile />} onClick={() => fileInputRef.current?.click()}>
          Subir Imagen
        </Button>

        <Button variant="contained" color="primary" startIcon={<Save />} onClick={handleSave}>
            Guardar Progreso
        </Button>

        <Divider />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="subtitle2" color="text.secondary" fontWeight="bold">Herramientas</Typography>
            <Box>
                <Tooltip title="Deshacer"><span><IconButton onClick={handleUndo} disabled={history.length === 0} size="small" color="primary"><Undo /></IconButton></span></Tooltip>
                <Tooltip title="Rehacer"><span><IconButton onClick={handleRedo} disabled={future.length === 0} size="small" color="primary"><Redo /></IconButton></span></Tooltip>
            </Box>
        </Box>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button variant={tool === "brush" && !isCropMode ? "contained" : "outlined"} onClick={() => { setTool("brush"); setIsCropMode(false); }} startIcon={<Brush />} sx={{ minWidth: 0, flex: 1, bgcolor: tool === "brush" && !isCropMode ? "#2E66D9" : "transparent" }}>Pincel</Button>
          <Button variant={tool === "eraser" && !isCropMode ? "contained" : "outlined"} onClick={() => { setTool("eraser"); setIsCropMode(false); }} color="error" sx={{ minWidth: 0, bgcolor: tool === "eraser" && !isCropMode ? "#d32f2f" : "transparent", color: tool === "eraser" && !isCropMode ? "white" : "error.main" }}><Delete /></Button>
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>Formas</Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button variant={tool === "rectangle" && !isCropMode ? "contained" : "outlined"} onClick={() => { setTool("rectangle"); setIsCropMode(false); }} startIcon={<CropSquare />} sx={{ minWidth: 0, flex: 1, bgcolor: tool === "rectangle" && !isCropMode ? "#2E66D9" : "transparent" }}>Cuadro</Button>
          <Button variant={tool === "circle" && !isCropMode ? "contained" : "outlined"} onClick={() => { setTool("circle"); setIsCropMode(false); }} startIcon={<RadioButtonUnchecked />} sx={{ minWidth: 0, flex: 1, bgcolor: tool === "circle" && !isCropMode ? "#2E66D9" : "transparent" }}>Círculo</Button>
        </Box>

        <Divider sx={{ my: 1 }} />

        <Button variant={isCropMode ? "contained" : "outlined"} onClick={() => setIsCropMode(!isCropMode)} startIcon={<ContentCut />} fullWidth sx={{ borderColor: isCropMode ? "transparent" : "#555", color: isCropMode ? "#fff" : "#555", bgcolor: isCropMode ? "#555" : "transparent", "&:hover": { borderColor: "#333", color: isCropMode ? "#fff" : "#333", bgcolor: isCropMode ? "#333" : "rgba(0,0,0,0.05)" } }}>{isCropMode ? "Volver a Editar" : "Ver Recorte"}</Button>

        {!isCropMode && (
            <Box sx={{ mt: 1, p: 1, border: '1px solid #eee', borderRadius: 1, bgcolor: '#fafafa' }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                <Typography fontSize="0.8rem">Tamaño: {currentSize}px</Typography>
                <Box sx={{ width: currentSize, height: currentSize, borderRadius: "50%", bgcolor: tool === "eraser" ? "pink" : masks.find((m) => m.id === activeMaskId)?.color || "black", border: "1px solid #ccc", maxHeight: 30, maxWidth: 30 }} />
            </Box>
            <Slider value={currentSize} min={1} max={100} onChange={(_, v) => setCurrentSize(v as number)} size="small" sx={{ color: tool === "eraser" ? "error.main" : "primary.main" }} />
            </Box>
        )}

        <Divider />

        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography variant="subtitle1" fontWeight="bold">Capas</Typography>
          <IconButton size="small" onClick={addMask} color="primary"><AddIcon /></IconButton>
        </Box>

        {/* CAMBIO 2: Lista con flexGrow para empujar el botón */}
        <List sx={{ overflow: "auto", width: '100%', minHeight: "100px", flexGrow: 1 }}>
          {masks.map((mask) => (
            <ListItem key={mask.id} sx={{ bgcolor: activeMaskId === mask.id ? "#e3f2fd" : "#f9f9f9", borderLeft: activeMaskId === mask.id ? `4px solid ${mask.color}` : "4px solid transparent", mb: 1, borderRadius: 1, border: "1px solid #eee" }}>
              <IconButton onClick={() => toggleVisibility(mask.id)} size="small">
                {mask.isVisible ? <Visibility fontSize="small" /> : <VisibilityOff fontSize="small" />}
              </IconButton>
              
              <input type="color" value={mask.color} onChange={(e) => changeMaskColor(mask.id, e.target.value)} style={{ width: 24, height: 24, border: "none", background: "none", cursor: "pointer", marginRight: 8 }} />
              
              <TextField 
                variant="standard"
                value={mask.name}
                onChange={(e) => changeMaskName(mask.id, e.target.value)}
                onClick={(e) => e.stopPropagation()} 
                onFocus={(e) => setActiveMaskId(mask.id)}
                InputProps={{ disableUnderline: true, style: { fontSize: '0.9rem', cursor: 'text' } }}
                sx={{ flexGrow: 1 }}
              />

              <IconButton size="small" onClick={(e) => deleteMask(mask.id, e)}><Delete fontSize="small" color="action" /></IconButton>
            </ListItem>
          ))}
        </List>

        <Button variant="contained" color="success" startIcon={<Download />} onClick={handleExport} fullWidth>Descargar</Button>
      </Paper>

      {/* ÁREA DE TRABAJO */}
      <Paper sx={{ flexGrow: 1, height: "100%", display: "flex", justifyContent: "center", alignItems: "center", backgroundImage: 'conic-gradient(#eee 0.25turn, transparent 0.25turn 0.5turn, #eee 0.5turn 0.75turn, transparent 0.75turn)', backgroundSize: '20px 20px', bgcolor: "#e0e0e0", overflow: "hidden", border: "1px solid #ccc" }}>
        <Stage width={STAGE_WIDTH} height={STAGE_HEIGHT} onMouseDown={handleMouseDown} onMousemove={handleMouseMove} onMouseup={handleMouseUp} ref={stageRef}>
          <Layer>{!isCropMode && image && <KonvaImage image={image} x={imgProps.x} y={imgProps.y} width={imgProps.width} height={imgProps.height} />}</Layer>
          <Layer>
            {!isCropMode ? (
              <>
                {masks.map((mask) => mask.isVisible && (
                      <Group key={mask.id}>
                        {mask.rectangles.map((rect, i) => <Rect key={`r-${i}`} x={rect.x} y={rect.y} width={rect.width} height={rect.height} stroke={mask.color} strokeWidth={2} fill={hexToRgba(mask.color, 0.2)} />)}
                        {mask.circles.map((circ, i) => <Circle key={`c-${i}`} x={circ.x} y={circ.y} radius={circ.radius} stroke={mask.color} strokeWidth={2} fill={hexToRgba(mask.color, 0.2)} />)}
                        {mask.lines.map((line, i) => <Line key={i} points={line.points} stroke={mask.color} strokeWidth={line.strokeWidth} tension={0.5} lineCap="round" lineJoin="round" opacity={line.tool === "eraser" ? 1 : 0.9} globalCompositeOperation={line.tool === "eraser" ? "destination-out" : "source-over"} />)}
                      </Group>
                ))}
              </>
            ) : (
              <Group>
                {masks.map((mask) => mask.isVisible && (
                        <Group key={mask.id}>
                            {mask.rectangles.map((rect, i) => <Rect key={`r-${i}`} x={rect.x} y={rect.y} width={rect.width} height={rect.height} fill="white" />)}
                            {mask.circles.map((circ, i) => <Circle key={`c-${i}`} x={circ.x} y={circ.y} radius={circ.radius} fill="white" />)}
                            {mask.lines.map((line, i) => <Line key={i} points={line.points} stroke="white" strokeWidth={line.strokeWidth} tension={0.5} lineCap="round" lineJoin="round" globalCompositeOperation={line.tool === "eraser" ? "destination-out" : "source-over"} />)}
                        </Group>
                ))}
                {image && <KonvaImage image={image} x={imgProps.x} y={imgProps.y} width={imgProps.width} height={imgProps.height} globalCompositeOperation="source-in" />}
              </Group>
            )}
          </Layer>
        </Stage>
      </Paper>
    </Box>
  );
}