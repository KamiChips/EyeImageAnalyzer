import { useState, useEffect } from 'react';
import { Box, Grid, Typography, Paper, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { MainLayout } from '../layouts/MainLayout';
import StatCard from '../components/StatCard';
import ActionItem from '../components/ActionItem';
import ReusableTable, { type Column } from '../components/table/ReusableTable';

// Importamos los servicios
import { patientService, imageService } from '../services/api';

// Tipo de dato para la tabla de actividad
interface RecentActivityRow {
    id: string;
    patient_id: string;
    eye: string;
    date: string;
    status: string;
}

export default function Dashboard() {
    const navigate = useNavigate();

    // ESTADOS PARA DATOS REALES
    const [stats, setStats] = useState({ images: 0, patients: 0 });
    const [recentRows, setRecentRows] = useState<RecentActivityRow[]>([]);
    const [loading, setLoading] = useState(true);

    // --- CONEXIÓN AL BACKEND ---
    useEffect(() => {
        const loadDashboardData = async () => {
            try {
                setLoading(true);
                
                // 1. Pedimos Pacientes y Imágenes en paralelo
                const [patientsData, imagesData] = await Promise.all([
                    patientService.getAll(),
                    imageService.getAll() // Asegúrate de haber agregado este en api.ts
                ]);

                // 2. Actualizamos Estadísticas
                setStats({
                    patients: patientsData.length, // Total de expedientes
                    images: imagesData.length      // Total de imágenes
                });

                // 3. Preparamos la Tabla de Actividad Reciente (Últimas 5 imágenes)
                // Asumiendo que el backend devuelve un array. Tomamos los últimos 5.
                const lastImages = imagesData.slice(0, 5); 
                
                const formattedRows = lastImages.map((img: any) => ({
                    id: img.image_id,
                    patient_id: img.patient_key_id, // Ajusta según tu modelo de BD
                    eye: img.taken_eye === 'OD' ? 'Derecho' : 'Izquierdo',
                    date: new Date(img.upload_date || Date.now()).toLocaleDateString(),
                    status: 'Subido' // O el estado real si lo tienes
                }));

                setRecentRows(formattedRows);

            } catch (error) {
                console.error("Error cargando dashboard:", error);
            } finally {
                setLoading(false);
            }
        };

        loadDashboardData();
    }, []);

    // Configuración de columnas para la tabla mini
    const columns: readonly Column<RecentActivityRow>[] = [
        { id: 'patient_id', label: 'ID Paciente', minWidth: 120 },
        { id: 'eye', label: 'Ojo', minWidth: 80 },
        { id: 'date', label: 'Fecha', minWidth: 100 },
        { 
            id: 'status', 
            label: 'Estado', 
            minWidth: 100, 
            format: (value: string) => value // Podrías retornar un Chip aquí si modificas la tabla
        },
    ];

    return (
        <MainLayout title="">
            
            {/* 1. ESTADÍSTICAS (CONECTADAS) */}
            <Typography variant="h6" sx={{ mb: 2, color: '#555' }}>Estadísticas del Sistema</Typography>
            <Grid container spacing={3} sx={{ mb: 5 }}>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <StatCard 
                        label="Imágenes Totales" 
                        value={loading ? "..." : stats.images.toString()} 
                        valueSize="60px" // Hacemos este número más grande
                    />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <StatCard 
                        label="Expedientes Registrados" 
                        value={loading ? "..." : stats.patients.toString()} 
                        valueSize="60px"
                    />
                </Grid>
            </Grid>

            {/* 2. ACCIONES RÁPIDAS (Igual que antes) */}
            <Typography variant="h6" sx={{ mb: 2, color: '#555' }}>Acciones Rápidas</Typography>
            <Paper sx={{ p: 4, borderRadius: '12px', mb: 5 }} elevation={1}>
                <Grid container spacing={4}>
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
            </Paper>

            {/* 3. ACTIVIDAD RECIENTE (TABLA REAL) */}
            <Box>
                 <Typography variant="h6" sx={{ mb: 2, color: '#555' }}>Actividad Reciente</Typography>
                 {/* Usamos ReusableTable en modo "solo lectura" (sin acciones) */}
                 <ReusableTable 
                    title=""
                    columns={columns}
                    rows={recentRows}
                    // No pasamos actionColumn ni searchableField para mantenerlo simple
                 />
            </Box>

        </MainLayout>
    );
}