import { FormControl, IconButton, InputAdornment, InputLabel, OutlinedInput, type OutlinedInputProps } from "@mui/material";
import React from "react";
import {Visibility, VisibilityOff} from '@mui/icons-material';


interface PasswordProps extends OutlinedInputProps{
    label: string;
}

export default function PasswordField({label, ...rest}:PasswordProps){
    const[showPassword, setShowPassword] = React.useState(false);
    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) =>{
        event.preventDefault();
    }


    return(
        <FormControl variant="outlined" fullWidth>
            <InputLabel htmlFor="outlined-adornment-password">{label}
            </InputLabel>
            <OutlinedInput
            id="outlined-adornment-password"
            type={showPassword ? 'text' : 'password'}
            label={label}
            endAdornment={
                <InputAdornment position="end">
                    <IconButton aria-label={
                        showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'
                    }
                    onClick={handleClickShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    edge="end"
                    >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                </InputAdornment>
            }
            {...rest}
            />
        </FormControl>    
    );
}