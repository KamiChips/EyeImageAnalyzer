import {TextField} from '@mui/material';
import  Box  from '@mui/material/Box';

interface CustomInputProps{
    label:string;
    type?:string;
    value:string;
    onChange: (e : React.ChangeEvent<HTMLInputElement>) => void;
}


export default function InputTextField({label, value ,type = "text", onChange}:CustomInputProps){
    return(
        
            <Box
                component="div"
                className='w-full'
            >
            <TextField
                required
                label={label}
                type={type}
                variant="outlined"
                color="primary"
                fullWidth
                value={value}
                onChange={onChange}
            />
        </Box>
    );
};