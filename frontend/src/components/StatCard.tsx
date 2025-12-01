import { Paper, Typography, type SxProps, type Theme } from '@mui/material';

interface StatCardProps {
    label: string;
    value: string;
    sx?: SxProps<Theme>;
    valueSize?: string | number;
    valueWeight?: string | number; // Ej: 'bold', 'normal', 500, 900
    labelBold?: boolean;           // true o false
}

export default function StatCard({ 
    label, 
    value, 
    sx, 
    valueSize = "h3",
    valueWeight = 'bold',
    labelBold = false 
}: StatCardProps) {
    
    const isVariant = typeof valueSize === 'string' && valueSize.startsWith('h');

    return (
        <Paper
            elevation={2}
            sx={{
                p: 3, display: 'flex', flexDirection: 'column', height: 140, width: '100%',
                justifyContent: 'center', borderRadius: '12px', borderLeft: '5px solid #2E66D9',
                transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-3px)' },
                ...sx 
            }}
        >
            {/* Título del Label */}
            <Typography 
                color="text.secondary" 
                gutterBottom
                // Si labelBold es true, ponemos fontWeight bold, si no normal
                sx={{ fontWeight: labelBold ? 'bold' : 'normal' }}
            >
                {label}
            </Typography>
            
            {/* Valor del Número */}
            <Typography 
                component="p" 
                variant={isVariant ? (valueSize as any) : 'inherit'}
                sx={{ 
                    // Aquí usamos la propiedad valueWeight que recibimos
                    fontWeight: valueWeight, 
                    color: '#2E66D9',
                    fontSize: !isVariant ? valueSize : undefined 
                }}
            >
                {value}
            </Typography>
        </Paper>
    );
}