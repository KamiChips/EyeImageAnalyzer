import { Paper, Box, Divider } from "@mui/material";
import ToolsBar from "./ToolsBar";
import MaskLayersPanel from "./MaskLayerPanel";
import SliderSizeControl from "./SliderSizeControl";
import InputTextField from "../InputText";
import ButtonCustom from "../Button";

export default function SegmentationSidebar(props: any) {
  const {
    projectName, setProjectName,
    handleSaveProject, handleImageUpload, fileInputRef, triggerFileInput,
    tool, setTool, isCropMode, setIsCropMode,
    history, future, handleUndo, handleRedo,
    brushSize, eraserSize, setBrushSize, setEraserSize,
    masks, activeMaskIndex, setActiveMaskIndex, addMask, deleteMask, updateMaskAt,
    handleExportDownload
  } = props;

  return (
    <Paper sx={{ width: 300, p: 2, display: "flex", flexDirection: "column", gap: 2, height: "100%" }}>
      <InputTextField label="Secure_Key" value={projectName} onChange={(e) => setProjectName(e.target.value)} />

      <input type="file" ref={fileInputRef} accept="image/*" style={{ display: "none" }} onChange={handleImageUpload} />
      <ButtonCustom label="Subir Imagen" onClick={() => triggerFileInput()} />

      <ButtonCustom label="Guardar Progreso" onClick={handleSaveProject} />

      <Divider />

      <ToolsBar
        tool={tool}
        setTool={setTool}
        isCropMode={isCropMode}
        setIsCropMode={setIsCropMode}
        history={history}
        future={future}
        handleUndo={handleUndo}
        handleRedo={handleRedo}
      />

      <SliderSizeControl tool={tool} brushSize={brushSize} eraserSize={eraserSize} setBrushSize={setBrushSize} setEraserSize={setEraserSize} masks={masks} activeMaskIndex={activeMaskIndex} />

      <Divider />

      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box component="span" sx={{width:'50%', fontWeight: 700 }}>Layouts</Box>
        <ButtonCustom label="Add" onClick={addMask} sx={{width:'30%'}}/>
      </Box>

      <MaskLayersPanel
        masks={masks}
        activeMaskIndex={activeMaskIndex}
        setActiveMaskIndex={setActiveMaskIndex}
        deleteMask={deleteMask}
        updateMaskAt={updateMaskAt}
      />

      <ButtonCustom label="Download PNG" onClick={handleExportDownload} />
    </Paper>
  );
}
