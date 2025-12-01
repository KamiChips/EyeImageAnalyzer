import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Typography, Button } from '@mui/material';
import { Close } from '@mui/icons-material';

interface ModalCustomProps {
    open: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    showSaveButton?: boolean;
    onSave?: () => void;
}

export default function ModalCustom({ open, onClose, title, children, showSaveButton, onSave }: ModalCustomProps) {
    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
            <DialogTitle sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee' }}>
                <Typography variant="h6" fontWeight="bold" color="primary">
                    {title}
                </Typography>
                <IconButton onClick={onClose}>
                    <Close />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers sx={{ p: 3 }}>
                {children}
            </DialogContent>

            <DialogActions sx={{ p: 2, borderTop: '1px solid #eee', bgcolor: '#f9f9f9' }}>
                <Button onClick={onClose} variant="outlined" color="inherit">
                    Cerrar
                </Button>
                {showSaveButton && (
                    <Button onClick={onSave} variant="contained" color="primary">
                        Guardar Cambios
                    </Button>
                )}
            </DialogActions>
        </Dialog>
    );
}