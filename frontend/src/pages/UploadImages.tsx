import { useState } from 'react';
import { Box, Container, Paper, Typography, Grid, TextField } from '@mui/material';
import { CloudUpload as CloudUploadIcon } from '@mui/icons-material';
import SideBar from '../components/SideBar';
import InputTextField from '../components/InputText';
import ButtonCustom from '../components/Button';
import SelectField from '../components/SelectField';

export default function UploadImages() {
    const [patientId, setPatientId] = useState("");
    const [eye, setEye] = useState("");
    const [date, setDate] = useState("");
    const [camera, setCamera] = useState("");
    const [notes, setNotes] = useState("");

    const handleUpload = () => {
        console.log("Subiendo datos...", { patientId, eye, date, camera, notes });
    };

    return (
        <Box sx={{ display: 'flex' }}>
            <SideBar />
            
            <Box component="main" sx={{ flexGrow: 1, height: '100vh', overflow: 'auto', bgcolor: '#f5f5f5', p: 3 }}>
                <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
                    
                    <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: '#333' }}>
                        Cargar nuevas Imágenes
                    </Typography>

                    <Paper sx={{ p: 4, borderRadius: '12px' }} elevation={1}>
                        
                        {/* ZONA DE ARRASTRAR Y SOLTAR */}
                        <Box 
                            sx={{ 
                                border: '2px dashed #ccc', 
                                borderRadius: '12px', 
                                p: 6, 
                                textAlign: 'center',
                                backgroundColor: '#fafafa',
                                cursor: 'pointer',
                                mb: 5,
                                transition: '0.3s',
                                '&:hover': {
                                    borderColor: '#2E66D9',
                                    backgroundColor: '#f0f7ff'
                                }
                            }}
                        >
                            <CloudUploadIcon sx={{ fontSize: 60, color: '#ccc', mb: 2 }} />
                            <Typography variant="h6" color="text.secondary" gutterBottom>
                                Arrastra y suelta tus archivos aquí
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                o
                            </Typography>
                            <ButtonCustom 
                                label="Seleccionar archivos" 
                                onClick={() => {}} 
                                className="w-48 mx-auto"
                            />
                        </Box>

                        {}
                        <Grid container spacing={3}>
                            
                            {/* ID Paciente */}
                            <Grid size={{ xs: 12, md: 6 }}>
                                <InputTextField 
                                    label="ID Paciente"
                                    value={patientId}
                                    onChange={(e) => setPatientId(e.target.value)}
                                />
                            </Grid>

                            {/* Selector de Ojo */}
                            <Grid size={{ xs: 12, md: 6 }}>
                                <SelectField 
                                    label="Ojo (Izquierdo o Derecho)"
                                    value={eye}
                                    onChange={(e) => setEye(e.target.value)}
                                    options={[
                                        { value: 'OD', label: 'Ojo Derecho (OD)' },
                                        { value: 'OS', label: 'Ojo Izquierdo (OS)' }
                                    ]}
                                />
                            </Grid>

                            {/* Fecha de Captura */}
                            <Grid size={{ xs: 12, md: 6 }}>
                                <InputTextField 
                                    label="Fecha de captura"
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                />
                            </Grid>

                            {/* Cámara */}
                            <Grid size={{ xs: 12, md: 6 }}>
                                <InputTextField 
                                    label="Cámara"
                                    value={camera}
                                    onChange={(e) => setCamera(e.target.value)}
                                />
                            </Grid>

                            {/* Notas Adicionales */}
                            <Grid size={{ xs: 12 }}>
                                <TextField
                                    label="Notas Adicionales"
                                    multiline
                                    rows={4}
                                    fullWidth
                                    variant="outlined"
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                />
                            </Grid>

                            {/* Botón Final */}
                            <Grid size={{ xs: 12 }} sx={{ mt: 2 }}>
                                <ButtonCustom 
                                    label="Cargar Imágenes" 
                                    onClick={handleUpload}
                                    sx={{ height: 50, fontSize: '1.1rem' }}
                                />
                            </Grid>

                        </Grid>
                    </Paper>
                </Container>
            </Box>
        </Box>
    );
}