import { Box, FormControl, InputLabel, MenuItem, Select, type SelectChangeEvent } from "@mui/material";

interface SelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function Selector({ value, onChange }: SelectorProps) {
  const handleChange = (event: SelectChangeEvent) => {
    onChange(event.target.value as string);
  };

  return (
    <Box>
      <FormControl required sx={{ width: "100%" }}>
        <InputLabel id="rol-select">Rol</InputLabel>
        <Select
          labelId="rol-select"
          id="rol-select-input"
          value={value}
          label="Rol"
          onChange={handleChange}
        >
          <MenuItem value={"Clínico"}>Clínico</MenuItem>
          <MenuItem value={"Investigador"}>Investigador</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
