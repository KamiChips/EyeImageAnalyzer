import {TextField} from '@mui/material';
import  Box  from '@mui/material/Box';

interface CustomInputProps{
    label:string;
    type?:string;
    value:string;
    onChange: (e : React.ChangeEvent<HTMLInputElement>) => void;
}


export default function InputTextField({label}:CustomInputProps){
    return(
        
            <Box
                component="form"
                noValidate
                autoComplete="off"
                className='w-full'
            >
            <TextField
                required
                label={label}
                variant="outlined"
                color="primary"
                fullWidth
            />
        </Box>
    );
};