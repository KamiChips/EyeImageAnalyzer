import { Visibility, VisibilityOff } from "@mui/icons-material";
import { OutlinedInput, FormControl, IconButton, InputAdornment, InputLabel} from "@mui/material";
import type { OutlinedInputProps } from "@mui/material";
import React from "react";

interface CustomPasswordProps extends OutlinedInputProps{
    label : string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    sx?: any;
}


const PasswordField : React.FC<CustomPasswordProps> = ({label, sx, value, onChange ,...props}) => {

    const[ showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };

    const handleMouseUpPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };


    return(

        <FormControl variant='outlined' fullWidth required>
            <InputLabel htmlFor="outlined-adornment-password">{label}</InputLabel>
            <OutlinedInput 
            id="outlined-adornment-password"
            type = {showPassword ? 'text' : 'password'}
            value={value}
            onChange={onChange}
            endAdornment = {
                <InputAdornment position="end">
                    <IconButton aria-label={
                        showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
                    }
                    onClick = {handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    onMouseUp={handleMouseUpPassword}
                    edge = "end">
                        {showPassword ? <VisibilityOff /> : <Visibility />}

                    </IconButton>
                </InputAdornment>
            }
            {...props}
            label = {label}
            />

        </FormControl>
    );
};

export default PasswordField;