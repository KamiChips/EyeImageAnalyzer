import { useState } from 'react';
import { Box, Typography, TextField, Modal, Stack } from '@mui/material';
import { CloudUpload as CloudUploadIcon } from '@mui/icons-material';
import ButtonCustom from './Button';
import SelectField from './SelectedField';
import InputTextField from './InputText';
import SnackbarMsg from './SnackbarMsg';
// Asegúrate de importar tu servicio de imágenes y el hook de autenticación
import { createPatientKey } from '../services/recordsService';
import { imageService } from '../services/api'; 
import { useAuth } from '../hooks/useAuth';

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
}

export default function UploadImagesModal({ open, onClose }: UploadModalProps) {
  const { user } = useAuth(); // Obtenemos el usuario actual para enviar su ID
  
  const [secureKey, setSecureKey] = useState("");
  const [eye, setEye] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [diagnosis, setDiagnosis] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
    
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "warning" | "info",
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files));
    }
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const imageFiles = Array.from(files).filter(file => 
        file.type.startsWith('image/')
      );
      
      if (imageFiles.length > 0) {
        setSelectedFiles(imageFiles);
      } else {
        setSnackbar({
          open: true,
          message: "Please only upload image files.",
          severity: "warning",
        });
      }
    }
  };

  const handleUpload = async () => {
    // Validación de campos requeridos
    if (!secureKey.trim()) {
      setSnackbar({
        open: true,
        message: "Please enter a secure key.",
        severity: "warning",
      });
      return;
    }

    if (!user?.user_id) {
        setSnackbar({
          open: true,
          message: "User session not found. Please login again.",
          severity: "error",
        });
        return;
    }

    setLoading(true);
    try {
      // 1. Crear el registro del paciente (PatientKey)
      const keyResponse = await createPatientKey({
        secure_key: secureKey,
      });

      // Obtenemos el ID del key recién creado
      // NOTA: Verifica si tu backend devuelve el objeto directo o dentro de .data
      const newKeyId = keyResponse.data.key_id || keyResponse.data.data?.key_id; 

      console.log("PatientKey created with ID:", newKeyId);

      // 2. Subir las imágenes una por una vinculadas a ese Key
      if (selectedFiles.length > 0 && newKeyId) {
        
        // Iteramos sobre cada archivo seleccionado
        for (const file of selectedFiles) {
            const formData = new FormData();
            
            // --- AQUÍ ESTÁ LA CLAVE PARA MULTER ---
            // El nombre 'image' debe coincidir con upload.single('image') del backend
            formData.append('image', file); 
            
            // Datos adicionales que pide tu ImageController
            formData.append('taken_date', date);
            formData.append('taken_eye', eye);
            formData.append('diagnosis', diagnosis);
            formData.append('user_id', user.user_id); // El ID del usuario que sube la foto
            formData.append('key_id', newKeyId);      // El ID del registro que acabamos de crear

            // Enviamos al backend
            await imageService.upload(formData);
        }
      }

      setSnackbar({
        open: true,
        message: "Records and images uploaded successfully!",
        severity: "success",
      });

      // Limpiar formulario
      setSecureKey("");
      setEye("");
      setDate(new Date().toISOString().split("T")[0]);
      setDiagnosis("");
      setSelectedFiles([]);

      setTimeout(() => {
        onClose();
      }, 1500);

    } catch (error: any) {
      console.error("Error uploading data:", error);
      
      setSnackbar({
        open: true,
        message: error.response?.data?.message || "Error creating record",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setSecureKey("");
    setEye("");
    setDate(new Date().toISOString().split("T")[0]);
    setDiagnosis("");
    setSelectedFiles([]);
    setIsDragging(false);
    onClose();
  };

  return (
    <>
      <Modal open={open} onClose={handleCloseModal}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '50%',
            maxWidth: 700,
            bgcolor: 'background.paper',
            borderRadius: 2,
            p: 4,
            boxShadow: 24,
            maxHeight: '90vh',
            overflowY: 'auto',
          }}
        >
          <Typography variant="h5" fontWeight="bold" mb={3}>
            Add New Record
          </Typography>

          {/* Zona de carga de archivos con Drag & Drop */}
          <Box
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            sx={{
              border: isDragging ? '2px dashed #2E66D9' : '2px dashed #ccc',
              borderRadius: 2,
              p: 4,
              textAlign: 'center',
              backgroundColor: isDragging ? '#f0f7ff' : '#fafafa',
              cursor: 'pointer',
              mb: 2,
              transition: 'all 0.3s ease',
              '&:hover': {
                borderColor: '#2E66D9',
                backgroundColor: '#f0f7ff',
              },
            }}
          >
            <input
              type="file"
              multiple
              accept="image/*"
              hidden
              id="file-upload"
              onChange={handleFileSelect}
            />
            <label htmlFor="file-upload" style={{ cursor: 'pointer', display: 'block' }}>
              <CloudUploadIcon 
                sx={{ 
                  fontSize: 60, 
                  color: isDragging ? '#2E66D9' : '#ccc', 
                  mb: 1,
                  transition: 'color 0.3s ease',
                }} 
              />
              <Typography 
                variant="body1" 
                color={isDragging ? "primary" : "text.secondary"} 
                sx={{ mb: 2 }}
              >
                {isDragging 
                  ? 'Drop the files here!' 
                  : selectedFiles.length > 0
                    ? `${selectedFiles.length} selected file(s)`
                    : 'Drag and drop your files here or click to select'
                }
              </Typography>
              
              {selectedFiles.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  {selectedFiles.map((file, idx) => (
                    <Typography 
                      key={idx} 
                      variant="caption" 
                      display="block"
                      sx={{ color: 'text.secondary' }}
                    >
                      📄 {file.name}
                    </Typography>
                  ))}
                </Box>
              )}
            </label>
          </Box>

          {/* Formulario */}
          <Stack spacing={2}>
            <InputTextField
              label="Secure Key"
              type="text"
              value={secureKey}
              onChange={(e) => setSecureKey(e.target.value)}
            />

            <SelectField
              label="Eye"
              value={eye}
              onChange={(e) => setEye(e.target.value as string)}
              options={[
                { value: '', label: 'Select...' },
                { value: 'OD', label: 'Right Eye (OD)' },
                { value: 'OS', label: 'Left Eye (OS)' },
              ]}
            />

            <TextField
              label="Capture Date"
              type="date"
              fullWidth
              value={date}
              onChange={(e) => setDate(e.target.value)}
              InputLabelProps={{
                shrink: true,
              }}
            />

            <TextField
              label="Diagnosis"
              multiline
              rows={4}
              fullWidth
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              placeholder="Enter patient diagnosis (optional)"
            />

            <Stack direction="row" spacing={2} mt={2} justifyContent="flex-end">
              <ButtonCustom 
                label="Cancel" 
                onClick={handleCloseModal} 
              />
              <ButtonCustom
                label={loading ? "Creating..." : "Create"}
                onClick={handleUpload}
                disabled={loading || !secureKey.trim()}
              />
            </Stack>
          </Stack>
        </Box>
      </Modal>

      <SnackbarMsg
        open={snackbar.open}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        message={snackbar.message}
        severity={snackbar.severity}
      />
    </>
  );
}