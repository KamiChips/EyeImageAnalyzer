import { Box, Grid, Paper, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

// 1. Usamos el layout unificado
import { MainLayout } from '../layouts/MainLayout';

import StatCard from '../components/StatCard';
import ActionItem from '../components/ActionItem';

export default function Dashboard() {
    const navigate = useNavigate();

    return (
        <MainLayout title="Panel Principal">
            
            {/* 1. ESTADÍSTICAS */}
            <Grid container spacing={3} sx={{ mb: 5 }}>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <StatCard label="Imágenes Totales" value="1,240" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <StatCard label="Expedientes Registrados" value="350" />
                </Grid>
            </Grid>

            {/* 2. ACCIONES RÁPIDAS */}
            <Grid container spacing={4} sx={{ mb: 5 }}>
                <Grid size={{ xs: 12, md: 4 }}>
                    <ActionItem 
                        title="Carga de Datos" 
                        buttonLabel="Cargar Nuevas Imágenes" 
                        onClick={() => navigate('/upload')} 
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <ActionItem 
                        title="Gestión" 
                        buttonLabel="Ver Biblioteca" 
                        onClick={() => navigate('/library')} 
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <ActionItem 
                        title="Análisis" 
                        buttonLabel="Nueva Segmentación" 
                        onClick={() => navigate('/segmentation')} 
                    />
                </Grid>
            </Grid>

            {/* 3. ACTIVIDAD RECIENTE (Placeholder por ahora) */}
            <Box>
                 <Typography variant="h6" sx={{ mb: 2, color: '#555' }}>Actividad Reciente</Typography>
                 <Paper sx={{ p: 3, borderRadius: '12px', minHeight: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Typography variant="body1" color="text.secondary">
                        * Tabla pendiente *
                    </Typography>
                 </Paper>
            </Box>

        </MainLayout>
    );
}