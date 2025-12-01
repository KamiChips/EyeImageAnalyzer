import { TextField } from '@mui/material';
import Box from '@mui/material/Box';

interface CustomInputProps {
    label: string;
    type?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function InputTextField({ label, type, value, onChange }: CustomInputProps) {
    return (
        <Box
            component="form"
            noValidate
            autoComplete="off"
            className='w-full'
        >
            <TextField
                required
                label={label}
                type={type}
                value={value}
                onChange={onChange}
                variant="outlined"
                color="primary"
                fullWidth
                InputLabelProps={type === 'date' ? { shrink: true } : undefined}
            />
        </Box>
    );
};