import Button from '@mui/material/Button';
import { type SxProps, type Theme } from '@mui/material';

interface ButtonProps {
    label: string;
    type?: "button" | "submit" | "reset";
    onClick?: () => void;
    className?: string;
    disabled?: boolean;
    sx?: SxProps<Theme>;
}


export default function ButtonCustom({label, type, onClick, className, disabled, sx}: ButtonProps){
    return(
        <Button 
        type={type}
        onClick={onClick}
        variant="contained"
        disabled={disabled}
            sx={{
                // Estilos Base
                backgroundColor: '#2E66D9',
                '&:hover' : {
                    backgroundColor: '#2051B1'
                },
                '&.Mui-disabled':{ backgroundColor: '#9BB4E8', color:'#ffffff'},
                textTransform: 'none',
                borderRadius: '6px',
                fontWeight: 'bold',
                
                ...sx 
            }}
            className={className}
            fullWidth
        >
            {label}
        </Button>
    );
}