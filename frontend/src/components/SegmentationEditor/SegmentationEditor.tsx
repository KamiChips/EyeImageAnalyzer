import { Box } from "@mui/material";
import SegmentationSidebar from "./SegmentationSideBar";
import SegmentationEditorCanvas from "./SegmentationCanvas";
import useSegmentationEditor from "../../hooks/useSegmentationEditor";

export default function SegmentationEditor() {
  const editor = useSegmentationEditor();

  return (
    <Box sx={{ display: "flex", gap: 2, p: 2 }}>
      <SegmentationSidebar {...editor} />
      <SegmentationEditorCanvas {...editor} />
    </Box>
  );
}
