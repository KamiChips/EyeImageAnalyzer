import Button from '@mui/material/Button';

interface ButtonProps{
    label: string;
    type?: "button" | "submit" | "reset";
    onClick?: () => void;
    className?: string;
}


export default function ButtonCustom({label, type, onClick, className}: ButtonProps){
    return(
        <Button 
        type={type}
        onClick={onClick}
        variant="contained"
            sx={{
                backgroundColor: '#2E66D9',
                '&:hover' : {
                    backgroundColor: '##2051B1'
                },
                textTransform: 'none',
                borderRadius: '6px',
                fontWeight: 'bold',
                
            }}
            className={className}
            fullWidth
            >
                {label}
        </Button>
    );
}