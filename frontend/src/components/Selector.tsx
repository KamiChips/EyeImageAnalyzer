import { Box, FormControl, InputLabel, MenuItem, Select, type SelectChangeEvent } from "@mui/material";
import { useState } from "react";


export default function Selector(){
    const[role, setRole] = useState("");
    const handleChange = (event : SelectChangeEvent) => {
        setRole(event.target.value as string);
    }

    return(
        <Box>
            <FormControl sx={{width:"100%"}}>
                <InputLabel id="demo-simple-select-label">Rol</InputLabel>
                <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={role}
                label="Rol"
                onChange={handleChange}
                >
                 <MenuItem value={"Clinico"}>Clínico</MenuItem> 
                 <MenuItem value={"Investigador"}>Investigador</MenuItem>  
                </Select>
            </FormControl>
        </Box>

    );
}