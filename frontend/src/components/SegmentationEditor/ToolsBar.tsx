import { Box, Button, IconButton, Tooltip } from "@mui/material";
import { Brush, Delete, CropSquare, RadioButtonUnchecked, ContentCut, Undo, Redo } from "@mui/icons-material";

export default function ToolsBar({ tool, setTool, isCropMode, setIsCropMode, history, future, handleUndo, handleRedo }: any) {
  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
        <Box component="span" sx={{ fontWeight: "bold" }}>Tools</Box>
        <Box>
          <Tooltip title="Undo">
            <span>
              <IconButton onClick={handleUndo} disabled={history.length === 0} size="small"><Undo /></IconButton>
            </span>
          </Tooltip>
          <Tooltip title="Redo">
            <span>
              <IconButton onClick={handleRedo} disabled={future.length === 0} size="small"><Redo /></IconButton>
            </span>
          </Tooltip>
        </Box>
      </Box>

      <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
        <Button variant={tool === "brush" && !isCropMode ? "contained" : "outlined"} onClick={() => { setTool("brush"); setIsCropMode(false); }} startIcon={<Brush />} sx={{ minWidth: 0, flex: 1 }}>Brush</Button>
        <Button variant={tool === "eraser" && !isCropMode ? "contained" : "outlined"} onClick={() => { setTool("eraser"); setIsCropMode(false); }} startIcon={<Delete />} sx={{ minWidth: 0, flex: 1 }}>Eraser</Button>
      </Box>

      <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
        <Button variant={tool === "rectangle" && !isCropMode ? "contained" : "outlined"} onClick={() => { setTool("rectangle"); setIsCropMode(false); }} startIcon={<CropSquare />} sx={{ minWidth: 0, flex: 1 }}>Rectangle</Button>
        <Button variant={tool === "circle" && !isCropMode ? "contained" : "outlined"} onClick={() => { setTool("circle"); setIsCropMode(false); }} startIcon={<RadioButtonUnchecked />} sx={{ minWidth: 0, flex: 1 }}>Circle</Button>
      </Box>

      <Button variant={isCropMode ? "contained" : "outlined"} onClick={() => setIsCropMode(!isCropMode)} startIcon={<ContentCut />} fullWidth>
        {isCropMode ? "Edit again" : "See segment"}
      </Button>
    </Box>
  );
}
