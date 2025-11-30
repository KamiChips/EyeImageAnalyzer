import React, { useState, useRef, useEffect } from "react";
import { Stage, Layer, Image as KonvaImage, Line, Group, Rect, Circle } from "react-konva";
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

// --- UTILIDADES ---

/**
 * Convierte un color Hexadecimal a RGBA para permitir opacidad.
 * Utilizado para visualizar el relleno semitransparente en modo edición.
 */
const hexToRgba = (hex: string, alpha: number) => {
    if (!/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex)) return 'transparent';
    let c: any = hex.substring(1).split('');
    if (c.length === 3) c = [c[0], c[0], c[1], c[1], c[2], c[2]];
    c = '0x' + c.join('');
    return 'rgba(' + [(c >> 16) & 255, (c >> 8) & 255, c & 255].join(',') + ',' + alpha + ')';
};

// --- DEFINICIÓN DE TIPOS (ESTRUCTURA DE DATOS) ---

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
  // --- 1. ESTADO DE IMAGEN Y CANVAS ---
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  // imgProps almacena las dimensiones calculadas para mantener el Aspect Ratio (Contain)
  const [imgProps, setImgProps] = useState({ x: 0, y: 0, width: STAGE_WIDTH, height: STAGE_HEIGHT });
  
  const stageRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- 2. GESTIÓN DE ESTADO (HISTORIAL Y HERRAMIENTAS) ---
  const [projectName, setProjectName] = useState("Sin Titulo");
  
  // Stacks para funcionalidad Undo/Redo
  const [history, setHistory] = useState<MaskLayer[][]>([]);
  const [future, setFuture] = useState<MaskLayer[][]>([]);

  const [tool, setTool] = useState<"brush" | "eraser" | "rectangle" | "circle">("brush");
  const [brushSize, setBrushSize] = useState(15);
  const [eraserSize, setEraserSize] = useState(30);
  const [isCropMode, setIsCropMode] = useState(false); // Alterna entre Vista Edición y Vista Recorte

  // Estado principal de las capas (Masks)
  const [masks, setMasks] = useState<MaskLayer[]>([
    { id: 1, name: "Capa 1", color: "#df4b26", lines: [], rectangles: [], circles: [], isVisible: true },
  ]);
  const [activeMaskId, setActiveMaskId] = useState<number>(1);
  
  // Referencias para lógica de dibujo
  const isDrawing = useRef(false);
  const startPos = useRef<{x: number, y: number} | null>(null); // Para calcular ancho/alto de formas

  const currentSize = tool === "brush" ? brushSize : eraserSize;
  const setCurrentSize = tool === "brush" ? setBrushSize : setEraserSize;

  // --- 3. INICIALIZACIÓN Y EFECTOS ---

  // Calcula dimensiones para centrar la imagen sin deformarla (Object-fit: Contain)
  const calcImgProps = (img: HTMLImageElement) => {
    const ratio = Math.min(STAGE_WIDTH / img.width, STAGE_HEIGHT / img.height);
    const newWidth = img.width * ratio;
    const newHeight = img.height * ratio;
    return { x: (STAGE_WIDTH - newWidth) / 2, y: (STAGE_HEIGHT - newHeight) / 2, width: newWidth, height: newHeight };
  };

  useEffect(() => {
    const img = new Image();
    img.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Ophthalmoscope_retina_image.jpg/600px-Ophthalmoscope_retina_image.jpg";
    img.crossOrigin = "Anonymous";
    img.onload = () => { setImage(img); setImgProps(calcImgProps(img)); };
  }, []);

  // Atajos de teclado (Ctrl+Z / Ctrl+Y)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); handleUndo(); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') { e.preventDefault(); handleRedo(); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [history, future]);

  // --- 4. LÓGICA DE HISTORIAL (UNDO/REDO) ---
  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    const newHistory = history.slice(0, history.length - 1);
    setFuture([masks, ...future]);
    setMasks(previous);
    setHistory(newHistory);
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    const newFuture = future.slice(1);
    setHistory([...history, masks]);
    setMasks(next);
    setFuture(newFuture);
  };

  // --- 5. CONTROLADORES DE EVENTOS DE MOUSE (CORE DRAWING) ---
  const handleMouseDown = (e: any) => {
    if (isCropMode || !activeMaskId) return;
    isDrawing.current = true;
    const pos = e.target.getStage().getPointerPosition();

    // Guardar snapshot en historial antes de modificar
    setHistory([...history, masks]); 
    setFuture([]); 

    setMasks(masks.map((mask) => {
        if (mask.id === activeMaskId) {
            if (tool === 'rectangle') {
                startPos.current = { x: pos.x, y: pos.y };
                // Crea un nuevo rectángulo con dimensiones 0
                return { ...mask, rectangles: [...mask.rectangles, { id: Date.now().toString(), x: pos.x, y: pos.y, width: 0, height: 0 }] };
            } 
            else if (tool === 'circle') {
                startPos.current = { x: pos.x, y: pos.y };
                // Crea un nuevo círculo con radio 0
                return { ...mask, circles: [...mask.circles, { id: Date.now().toString(), x: pos.x, y: pos.y, radius: 0 }] };
            }
            else {
                // Crea una nueva línea (Pincel/Borrador)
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
                // Actualiza ancho/alto del rectángulo en tiempo real
                const newRects = [...mask.rectangles];
                const lastRect = newRects[newRects.length - 1];
                lastRect.width = point.x - startPos.current.x;
                lastRect.height = point.y - startPos.current.y;
                return { ...mask, rectangles: newRects };
            } 
            else if (tool === 'circle' && startPos.current) {
                // Actualiza radio del círculo usando pitágoras
                const newCircles = [...mask.circles];
                const lastCircle = newCircles[newCircles.length - 1];
                const dx = point.x - startPos.current.x;
                const dy = point.y - startPos.current.y;
                lastCircle.radius = Math.sqrt(dx*dx + dy*dy);
                return { ...mask, circles: newCircles };
            }
            else if (tool === 'brush' || tool === 'eraser') {
                // Agrega puntos a la línea actual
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

  // --- 6. GESTIÓN DE ARCHIVOS Y CAPAS ---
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

  // --- 7. EXPORTACIÓN ---
  
  // Exporta la vista actual del canvas (incluyendo recorte si está activo)
  const handleExport = () => {
    if (stageRef.current) {
        const uri = stageRef.current.toDataURL({ 
            pixelRatio: 2 // Exportar en alta calidad (Retina)
        });
        
        const link = document.createElement("a");
        // Nomenclatura única: NombreProyecto_Tipo_Fecha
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

  // Simulación de guardado al Backend
  const handleSave = () => {
    const data = {
        imageId: projectName,
        timestamp: new Date().toISOString(),
        masks: masks.map(m => ({
            name: m.name, 
            color: m.color, 
            strokes: m.lines.length, 
            rects: m.rectangles.length,
            circles: m.circles.length
        }))
    };
    console.log("GUARDANDO DATOS EN BD:", data);
    alert(`Proyecto "${projectName}" guardado exitosamente (Ver consola)`);
  };

  // --- 8. RENDERIZADO (UI) ---
  return (
    <Box sx={{ display: "flex", gap: 2, height: "calc(100vh - 32px)", p: 2 }}>
      
      {/* --- PANEL IZQUIERDO (CONTROLES) --- */}
      <Paper sx={{ width: 300, p: 2, display: "flex", flexDirection: "column", gap: 2, height: "100%" }}>
        
        <TextField 
            label="Nombre del Proyecto / Paciente" 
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

        {/* HERRAMIENTAS Y UNDO/REDO */}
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

        {/* SLIDER DE GROSOR (Oculto si es rect/círculo) */}
        {!isCropMode && tool !== 'rectangle' && tool !== 'circle' && (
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

        {/* LISTA DE CAPAS */}
        <List sx={{ overflow: "auto", width: '100%', minHeight: "100px" }}>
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

        <Box sx={{ flexGrow: 1 }} /> 
        <Button variant="contained" color="success" startIcon={<Download />} onClick={handleExport} fullWidth>Descargar</Button>
      </Paper>

      {/* --- ÁREA DE TRABAJO (CANVAS) --- */}
      <Paper sx={{ flexGrow: 1, height: "100%", display: "flex", justifyContent: "center", alignItems: "center", backgroundImage: 'conic-gradient(#eee 0.25turn, transparent 0.25turn 0.5turn, #eee 0.5turn 0.75turn, transparent 0.75turn)', backgroundSize: '20px 20px', bgcolor: "#e0e0e0", overflow: "hidden", border: "1px solid #ccc" }}>
        <Stage width={STAGE_WIDTH} height={STAGE_HEIGHT} onMouseDown={handleMouseDown} onMousemove={handleMouseMove} onMouseup={handleMouseUp} ref={stageRef}>
          {/* Capa Base: Imagen */}
          <Layer>{!isCropMode && image && <KonvaImage image={image} x={imgProps.x} y={imgProps.y} width={imgProps.width} height={imgProps.height} />}</Layer>
          
          {/* Capa Interactiva: Máscaras */}
          <Layer>
            {!isCropMode ? (
              // MODO EDICIÓN: Formas semitransparentes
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
              // MODO RECORTE: Formas sólidas para clipping mask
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