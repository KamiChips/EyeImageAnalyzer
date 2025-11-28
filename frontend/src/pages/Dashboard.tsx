import { Box, Grid, Paper, Typography, Container } from '@mui/material';
import SideBar from '../components/SideBar';
import { useNavigate } from 'react-router-dom';

import StatCard from '../components/StatCard';
import ActionItem from '../components/ActionItem';

export default function Dashboard() {
    const navigate = useNavigate();

    return (
        <Box sx={{ display: 'flex' }}>
            <SideBar />
            
            <Box component="main" sx={{ flexGrow: 1, height: '100vh', overflow: 'auto', bgcolor: '#f5f5f5', p: 3 }}>
                <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                    
                    <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: '#333' }}>
                        Panel Principal
                    </Typography>

                    {/* 1. SECCIÓN DE ESTADÍSTICAS (Escrita manualmente) */}
                    <Typography variant="h6" sx={{ mb: 2, color: '#555' }}>Estadísticas del Sistema</Typography>
                    
                    <Grid container spacing={3} sx={{ mb: 5 }}>
                        
                        {/* Tarjeta de Imágenes */}
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <StatCard 
                                label="Imágenes Totales" 
                                //ejemplos, labelBold={true} titulo en negrita
                                //ejemplos, labelBold={false} titulo normal
                                value="1,240" 
                                //ejemplos, valueSize={50} tamaño personalizado del num
                                //ejemplos, valueWeight={10} grosor personalizado del num
                            />
                        </Grid>

                        {/* Tarjeta de Expedientes */}
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <StatCard 
                                label="Expedientes Registrados" 
                                value="350" 
                            />
                        </Grid>

                    </Grid>

                    {/* 2. SECCIÓN DE ACCIONES RÁPIDAS */}
                    <Typography variant="h6" sx={{ mb: 2, color: '#555' }}>Acciones Rápidas</Typography>
                    <Paper sx={{ p: 4, borderRadius: '12px' }} elevation={1}>
                        <Grid container spacing={4}>
                            <Grid size={{ xs: 12, md: 4 }}>
                                <ActionItem 
                                    title="Carga de Datos" 
                                    //Ejemplo, titleWeight={'bold'} titulo en negrita
                                    //Ejemplo, titleSize={'h6'} cambio de tamaño del titulo
                                    //Ejemplo, titleSize={50} cambio de tamaño del titulo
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

                    {/* 3. SECCIÓN DE ACTIVIDAD RECIENTE */}
                    <Box sx={{ mt: 5 }}>
                         <Typography variant="h6" sx={{ mb: 2, color: '#555' }}>Actividad Reciente</Typography>
                         <Paper sx={{ p: 3, borderRadius: '12px', minHeight: '150px' }}>
                            <Typography variant="body1" color="text.secondary" align="center" sx={{mt: 4}}>
                                * Tabla pendiente *
                            </Typography>
                         </Paper>
                    </Box>

                </Container>
            </Box>
        </Box>
    );
}