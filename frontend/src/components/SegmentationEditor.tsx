import React, { useState, useRef, useEffect } from "react";
import { Stage, Layer, Image as KonvaImage, Line, Group } from "react-konva";
import {
  Box,
  Button,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Divider,
  Slider,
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
} from "@mui/icons-material";

// Interfaz para guardar el grosor de cada línea individualmente
interface LineData {
  tool: "brush" | "eraser";
  points: number[];
  strokeWidth: number;
}

interface MaskLayer {
  id: number;
  name: string;
  color: string;
  lines: LineData[];
  isVisible: boolean;
}

export default function SegmentationEditor() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const stageRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Carga inicial (Rick Astley placeholder o lo que gustes)
  useEffect(() => {
    const img = new Image();
    img.src =
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Ophthalmoscope_retina_image.jpg/600px-Ophthalmoscope_retina_image.jpg";
    img.crossOrigin = "Anonymous";
    img.onload = () => setImage(img);
  }, []);

  // ESTADOS
  const [tool, setTool] = useState<"brush" | "eraser">("brush");

  // 1. SOLUCIÓN: TAMAÑOS INDEPENDIENTES PARA PINCEL Y BORRADOR
  const [brushSize, setBrushSize] = useState(5);
  const [eraserSize, setEraserSize] = useState(20); // El borrador empieza más grande por defecto

  const [isCropMode, setIsCropMode] = useState(false);

  // Iniciamos con una capa por defecto
  const [masks, setMasks] = useState<MaskLayer[]>([
    { id: 1, name: "Máscara 1", color: "#df4b26", lines: [], isVisible: true },
  ]);
  const [activeMaskId, setActiveMaskId] = useState<number>(1);
  const isDrawing = useRef(false);

  // Helper para obtener el tamaño actual según la herramienta
  const currentSize = tool === "brush" ? brushSize : eraserSize;
  const setCurrentSize = tool === "brush" ? setBrushSize : setEraserSize;

  // --- LÓGICA DE DIBUJO ---
  const handleMouseDown = (e: any) => {
    if (isCropMode || !activeMaskId) return;
    isDrawing.current = true;
    const pos = e.target.getStage().getPointerPosition();

    setMasks(
      masks.map((mask) => {
        if (mask.id === activeMaskId) {
          return {
            ...mask,
            lines: [
              ...mask.lines,
              // Guardamos la línea con el tamaño ACTUAL de la herramienta seleccionada
              { tool, points: [pos.x, pos.y], strokeWidth: currentSize },
            ],
          };
        }
        return mask;
      })
    );
  };

  const handleMouseMove = (e: any) => {
    if (!isDrawing.current || isCropMode || !activeMaskId) return;

    const stage = e.target.getStage();
    const point = stage.getPointerPosition();

    setMasks(
      masks.map((mask) => {
        if (mask.id === activeMaskId) {
          const lines = [...mask.lines];
          let lastLine = lines[lines.length - 1];
          if (!lastLine) return mask;

          lastLine.points = lastLine.points.concat([point.x, point.y]);
          lines.splice(lines.length - 1, 1, lastLine);
          return { ...mask, lines };
        }
        return mask;
      })
    );
  };

  const handleMouseUp = () => {
    isDrawing.current = false;
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => setImage(img);
      };
      reader.readAsDataURL(file);
    }
  };

  const addMask = () => {
    const newId = Date.now();
    setMasks([
      ...masks,
      {
        id: newId,
        name: `Máscara ${masks.length + 1}`,
        color: "#2E66D9",
        lines: [],
        isVisible: true,
      },
    ]);
    setActiveMaskId(newId);
  };

  const deleteMask = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const newMasks = masks.filter((m) => m.id !== id);
    setMasks(newMasks);
    if (activeMaskId === id && newMasks.length > 0) {
      setActiveMaskId(newMasks[0].id);
    }
  };

  const changeMaskColor = (id: number, newColor: string) => {
    setMasks(masks.map((m) => (m.id === id ? { ...m, color: newColor } : m)));
  };

  const toggleVisibility = (id: number) => {
    setMasks(
      masks.map((m) => (m.id === id ? { ...m, isVisible: !m.isVisible } : m))
    );
  };

  const handleExport = () => {
    if (stageRef.current) {
      const uri = stageRef.current.toDataURL({ pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = isCropMode ? "recorte.png" : "segmentacion.png";
      link.href = uri;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <Box sx={{ display: "flex", gap: 2, height: "85vh", p: 2 }}>
      {/* PANEL IZQUIERDO */}
      <Paper
        sx={{
          width: 300,
          p: 2,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Typography variant="h6" fontWeight="bold">
          Segmentación
        </Typography>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleImageUpload}
        />
        <Button
          variant="outlined"
          startIcon={<UploadFile />}
          onClick={() => fileInputRef.current?.click()}
        >
          Subir Imagen
        </Button>

        <Divider />

        <Typography variant="subtitle2" color="text.secondary">
          Herramientas
        </Typography>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            variant={tool === "brush" && !isCropMode ? "contained" : "outlined"}
            onClick={() => {
              setTool("brush");
              setIsCropMode(false);
            }}
            startIcon={<Brush />}
            fullWidth
            sx={{
              bgcolor:
                tool === "brush" && !isCropMode ? "#2E66D9" : "transparent",
            }}
          >
            Pincel
          </Button>
          <Button
            variant={
              tool === "eraser" && !isCropMode ? "contained" : "outlined"
            }
            onClick={() => {
              setTool("eraser");
              setIsCropMode(false);
            }}
            color="error"
            fullWidth
            sx={{
              bgcolor:
                tool === "eraser" && !isCropMode ? "#d32f2f" : "transparent",
              color: tool === "eraser" && !isCropMode ? "white" : "error.main",
            }}
          >
            Borrador
          </Button>
        </Box>

        <Button
          variant={isCropMode ? "contained" : "outlined"}
          onClick={() => setIsCropMode(!isCropMode)}
          startIcon={<ContentCut />}
          fullWidth
          sx={{
            borderColor: isCropMode ? "transparent" : "#555",
            color: isCropMode ? "#fff" : "#555", 
            bgcolor: isCropMode ? "#555" : "transparent",
            "&:hover": {
              borderColor: "#333",
              color: isCropMode ? "#fff" : "#333",
              bgcolor: isCropMode ? "#333" : "rgba(0,0,0,0.05)",
            },
          }}
        >
          {isCropMode ? "Volver a Editar" : "Ver Recorte"}
        </Button>

        {/* 2. SOLUCIÓN: PREVISUALIZACIÓN DEL GROSOR */}
        <Box sx={{ mt: 1 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 1,
            }}
          >
            <Typography fontSize="0.9rem">
              Grosor ({tool === "brush" ? "Pincel" : "Borrador"}): {currentSize}
              px
            </Typography>
            {/* CÍRCULO DE MUESTRA */}
            <Box
              sx={{
                width: currentSize,
                height: currentSize,
                borderRadius: "50%",
                bgcolor:
                  tool === "eraser"
                    ? "gray"
                    : masks.find((m) => m.id === activeMaskId)?.color ||
                      "black",
                border: "1px solid #ccc",
              }}
            />
          </Box>
          <Slider
            value={currentSize}
            min={1}
            max={100}
            onChange={(_, v) => setCurrentSize(v as number)}
            size="small"
            // Color del slider cambia según la herramienta
            sx={{ color: tool === "eraser" ? "error.main" : "primary.main" }}
          />
        </Box>

        <Divider />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="subtitle1" fontWeight="bold">
            Capas
          </Typography>
          <IconButton size="small" onClick={addMask} color="primary">
            <AddIcon />
          </IconButton>
        </Box>

        <List
          dense
          sx={{
            flexGrow: 1,
            overflow: "auto",
            bgcolor: "#f9f9f9",
            borderRadius: 2,
            border: "1px solid #eee",
          }}
        >
          {masks.map((mask) => (
            <ListItem
              key={mask.id}
              sx={{
                bgcolor: activeMaskId === mask.id ? "#e3f2fd" : "transparent",
                borderLeft:
                  activeMaskId === mask.id
                    ? `4px solid ${mask.color}`
                    : "4px solid transparent",
                mb: 0.5,
              }}
            >
              <IconButton
                onClick={() => toggleVisibility(mask.id)}
                size="small"
              >
                {mask.isVisible ? (
                  <Visibility fontSize="small" />
                ) : (
                  <VisibilityOff fontSize="small" />
                )}
              </IconButton>

              <input
                type="color"
                value={mask.color}
                onChange={(e) => changeMaskColor(mask.id, e.target.value)}
                style={{
                  width: 24,
                  height: 24,
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  marginRight: 8,
                }}
                title="Cambiar color"
              />

              <ListItemText
                primary={mask.name}
                onClick={() => setActiveMaskId(mask.id)}
                sx={{ cursor: "pointer", opacity: mask.isVisible ? 1 : 0.5 }}
              />

              <IconButton size="small" onClick={(e) => deleteMask(mask.id, e)}>
                <Delete fontSize="small" color="action" />
              </IconButton>
            </ListItem>
          ))}
          {masks.length === 0 && (
            <Typography variant="caption" sx={{ p: 2, color: "gray" }}>
              No hay capas. Agrega una.
            </Typography>
          )}
        </List>

        <Button
          variant="contained"
          color="success"
          startIcon={<Download />}
          onClick={handleExport}
          fullWidth
        >
          Descargar
        </Button>
      </Paper>

      {/* ÁREA DE TRABAJO */}
      <Paper
        sx={{
          flexGrow: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          bgcolor: "#e0e0e0",
          overflow: "hidden",
          border: "1px solid #ccc",
        }}
      >
        <Stage
          width={800}
          height={600}
          onMouseDown={handleMouseDown}
          onMousemove={handleMouseMove}
          onMouseup={handleMouseUp}
          ref={stageRef}
          style={{ backgroundColor: "white" }}
        >
          <Layer>
            {!isCropMode && image && (
              <KonvaImage image={image} width={800} height={600} />
            )}
          </Layer>

          <Layer>
            {!isCropMode ? (
              <>
                {masks.map(
                  (mask) =>
                    mask.isVisible && (
                      <Group key={mask.id}>
                        {mask.lines.map((line, i) => (
                          <Line
                            key={i}
                            points={line.points}
                            stroke={mask.color}
                            strokeWidth={line.strokeWidth}
                            tension={0.5}
                            lineCap="round"
                            lineJoin="round"
                            opacity={1}
                            globalCompositeOperation={
                              line.tool === "eraser"
                                ? "destination-out"
                                : "source-over"
                            }
                          />
                        ))}
                      </Group>
                    )
                )}
              </>
            ) : (
              <Group>
                {masks.map(
                  (mask) =>
                    mask.isVisible &&
                    mask.lines.map((line, i) => (
                      <Line
                        key={i}
                        points={line.points}
                        stroke="white"
                        strokeWidth={line.strokeWidth}
                        tension={0.5}
                        lineCap="round"
                        lineJoin="round"
                        // En modo recorte, el borrador debe "cortar" la máscara blanca
                        globalCompositeOperation={
                          line.tool === "eraser"
                            ? "destination-out"
                            : "source-over"
                        }
                      />
                    ))
                )}

                {image && (
                  <KonvaImage
                    image={image}
                    width={800}
                    height={600}
                    globalCompositeOperation="source-in"
                  />
                )}
              </Group>
            )}
          </Layer>
        </Stage>
      </Paper>
    </Box>
  );
}
