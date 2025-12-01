import { FormControl, InputLabel, Select, MenuItem, type SelectChangeEvent } from "@mui/material";

interface Option {
  value: string | number;
  label: string;
}

interface SelectFieldProps {
  label: string;
  value: string | number;
  onChange: (event: SelectChangeEvent<string | number>) => void; // <--- aquí
  options: Option[];
  fullWidth?: boolean;
  disabled?: boolean;
}

export default function SelectField({
  label,
  value,
  onChange,
  options,
  fullWidth = true,
  disabled = false,
}: SelectFieldProps) {
  return (
    <FormControl fullWidth={fullWidth} variant="outlined" disabled={disabled}>
      <InputLabel>{label}</InputLabel>
      <Select
        value={value}
        onChange={onChange} // <--- tipo compatible
        label={label}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
