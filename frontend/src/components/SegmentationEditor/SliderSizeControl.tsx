import { Box, Typography, Slider } from "@mui/material";

export default function SliderSizeControl({ tool, brushSize, eraserSize, setBrushSize, setEraserSize, masks, activeMaskIndex }: any) {
  const currentSize = tool === "brush" ? brushSize : eraserSize;
  const setCurrentSize = tool === "brush" ? setBrushSize : setEraserSize;
  const activeColor = masks[activeMaskIndex]?.color || "black";

  return (
    <Box>
      <Box sx={{ mt: 1, p: 1, border: "1px solid #eee", borderRadius: 1, bgcolor: "#fafafa" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
          <Typography fontSize="0.8rem">Size: {currentSize}px</Typography>
          <Box sx={{ width: currentSize, height: currentSize, borderRadius: "50%", bgcolor: tool === "eraser" ? "pink" : activeColor, border: "1px solid #ccc", maxHeight: 30, maxWidth: 30 }} />
        </Box>
        <Slider value={currentSize} min={1} max={100} onChange={(_, v) => setCurrentSize(v as number)} size="small" />
      </Box>
    </Box>
  );
}
