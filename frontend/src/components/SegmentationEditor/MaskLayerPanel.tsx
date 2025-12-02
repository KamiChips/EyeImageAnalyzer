import { List, ListItem, IconButton, TextField } from "@mui/material";
import { Visibility, VisibilityOff, Delete } from "@mui/icons-material";

export default function MaskLayersPanel({ masks, activeMaskIndex, setActiveMaskIndex, deleteMask, updateMaskAt }: any) {
  return (
    <List sx={{ overflow: "auto", width: "100%", minHeight: "120px", flexGrow: 1 }}>
      {masks.map((mask: any, i: number) => (
        <ListItem key={mask.id || i}
          sx={{
            bgcolor: activeMaskIndex === i ? "#e3f2fd" : "#f9f9f9",
            borderLeft: activeMaskIndex === i ? `4px solid ${mask.color}` : "4px solid transparent",
            mb: 1, borderRadius: 1, border: "1px solid #eee",
            display: "flex", gap: 1, alignItems: "center"
          }}
          onClick={() => setActiveMaskIndex(i)}
        >
          <IconButton onClick={(e) => { e.stopPropagation(); updateMaskAt(i, (m: any) => ({ ...m, isVisible: !m.isVisible })); }} size="small">
            {mask.isVisible ? <Visibility fontSize="small" /> : <VisibilityOff fontSize="small" />}
          </IconButton>

          <input type="color" value={mask.color} onChange={(e) => { e.stopPropagation(); updateMaskAt(i, (m: any) => ({ ...m, color: e.target.value })); }} style={{ width: 24, height: 24, border: "none", background: "none", cursor: "pointer", marginRight: 8 }} />

          <TextField
            variant="standard"
            value={mask.name}
            onChange={(e) => updateMaskAt(i, (m: any) => ({ ...m, name: e.target.value }))}
            onClick={(e) => e.stopPropagation()}
            onFocus={() => setActiveMaskIndex(i)}
            InputProps={{ disableUnderline: true, style: { fontSize: "0.9rem", cursor: "text" } }}
            sx={{ flexGrow: 1 }}
          />

          <IconButton size="small" onClick={(e) => { e.stopPropagation(); deleteMask(i); }}><Delete fontSize="small" color="action" /></IconButton>
        </ListItem>
      ))}
    </List>
  );
}
