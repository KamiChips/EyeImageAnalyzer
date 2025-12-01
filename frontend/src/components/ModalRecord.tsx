import { useState} from 'react'; 
import { Box, Typography, TextField, Modal, Stack } from '@mui/material'; 
import { CloudUpload as CloudUploadIcon } from '@mui/icons-material'; 
import InputTextField from '../components/InputText'; 
import ButtonCustom from '../components/Button'; 
import SelectField from './SelectedField'; 
import SnackbarMsg from '../components/SnackbarMsg'; 

interface UploadModalProps { 
    open: boolean; 
    onClose: () => void; 
} 

export default function UploadImagesModal({ open, onClose }: UploadModalProps)
 { 
    const [patientId, setPatientId] = useState(""); 
    const [eye, setEye] = useState(""); 
    const [date, setDate] = useState(new Date().toISOString().split("T")[0]); 
    const [diagnosis, setDiagnosis] = useState(""); 
    const [notes, setNotes] = useState(""); 
    const [snackbarOpen, setSnackbarOpen] = useState(false); 
    
    const handleUpload = () => { 
        console.log("Subiendo datos...", { patientId, eye, date, diagnosis, notes }); 
        setSnackbarOpen(true); onClose(); }; 
        return ( 
        <> 
        <Modal 
        open={open} 
        onClose={onClose}> 
            <Box sx={{ 
                position: 'absolute' as 'absolute', 
                top: '50%', left: '50%', 
                transform: 'translate(-50%, -50%)', 
                width: '50%', height: '85%', 
                bgcolor: 'background.paper', 
                borderRadius: 2, p: 4, 
                boxShadow: 24, 
                maxHeight: '90vh', 
                overflowY: 'auto' }} > 
                <Typography variant="h5" fontWeight="bold" mb={3}> 
                    Agregar nuevo registro 
                    </Typography> 
                    <Box sx={{ 
                        border: '2px dashed #ccc', 
                        borderRadius: 2, p: 4, 
                        textAlign: 'center', 
                        backgroundColor: '#fafafa', 
                        cursor: 'pointer', mb: 2, 
                        '&:hover': { 
                            borderColor: '#2E66D9', 
                            backgroundColor: '#f0f7ff' } }} > 
                            <CloudUploadIcon sx={{ fontSize: 60, color: '#ccc', mb: 1 }} /> 
                            <Typography variant="body1" color="text.secondary" sx={{mb:2 }}>
                                Arrastra y suelta tus archivos aquí o selecciona manualmente 
                                </Typography> 
                                <ButtonCustom 
                                label="Seleccionar archivos" 
                                onClick={() => {}} 
                                className="w-48 mx-auto mt-2" /> 
                                </Box> <Stack spacing={2}> 
                                    <Stack direction="row" spacing={2}> 
                                        <InputTextField 
                                        label="ID Paciente" 
                                        value={patientId} 
                                        onChange={(e) => setPatientId(e.target.value)} /> 
                                        <SelectField 
                                        label="Ojo (Izquierdo o Derecho)" 
                                        value={eye} 
                                        onChange={(e) => setEye(e.target.value as string)} 
                                        options={[ { value: 'OD', label: 'Ojo Derecho (OD)' }, 
                                            { value: 'OS', label: 'Ojo Izquierdo (OS)' } ]} /> 
                                            </Stack> 
                                            <TextField 
                                            label="Capture Date" 
                                            type="date" 
                                            fullWidth 
                                            value={date} 
                                            onChange={(e) => setDate(e.target.value)} /> 
                                            <TextField 
                                            label="Diagnosis" 
                                            multiline 
                                            rows={4} 
                                            fullWidth 
                                            value={setDiagnosis} 
                                            onChange={(e) => setNotes(e.target.value)} /> 
                                            <Stack direction="row" spacing={2} mt={2}> 
                                                <ButtonCustom 
                                                label="Cancelar" 
                                                onClick={onClose} /> 
                                                <ButtonCustom 
                                                label="Crear" 
                                                onClick={handleUpload} /> 
                                                </Stack> 
                                            </Stack> 
                                        </Box> 
                                    </Modal> 
                                    <SnackbarMsg 
                                    open={snackbarOpen} 
                                    onClose={() => setSnackbarOpen(false)} 
                                    message="Registro creado exitosamente" 
                                    severity="success" /> 
                                </> 
                                ); 
                            }