import { Alert, Snackbar } from "@mui/material";

interface SnackbarProps {
    open : boolean;
    onClose: () => void;
    message: string;
    severity?: "success" | "error" | "warning" | "info";
}

export default function SnackbarMsg ({open, onClose, message, severity = "info"}:SnackbarProps){
    return(
        <Snackbar
        open={open}
        onClose={onClose}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: "top", horizontal:"right"}}
        >
            <Alert severity={severity} onClose={onClose} variant="filled">
                {message}
            </Alert>
            
        </Snackbar>
    );
}