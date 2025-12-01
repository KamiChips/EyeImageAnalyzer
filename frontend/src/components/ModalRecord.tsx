import { useState } from 'react';
import { Box, Typography, TextField, Modal, Stack } from '@mui/material';
import { CloudUpload as CloudUploadIcon } from '@mui/icons-material';
import ButtonCustom from './Button';
import SelectField from './SelectedField';
import InputTextField from './InputText';
import SnackbarMsg from './SnackbarMsg';
import { createPatientKey } from '../services/recordsService';

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
}

export default function UploadImagesModal({ open, onClose }: UploadModalProps) {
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

    setLoading(true);
    try {
      // 1. Crear PatientKey
      const keyResponse = await createPatientKey({
        secure_key: secureKey,
      });

      console.log("PatientKey created:", keyResponse.data);

      // 2. TODO: Implementar subida de imágenes a S3 cuando esté listo
      if (selectedFiles.length > 0) {
        console.log(`${selectedFiles.length} file(s) selected, but image upload is not yet implemented`);
        // TODO: Aquí irá la lógica para subir a S3 y crear registros de imagen
      }

      setSnackbar({
        open: true,
        message: "Record created successfully",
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
      console.error("Error response:", error.response?.data);
      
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
            {/* ✅ Usando InputTextField reutilizable */}
            <InputTextField
              label="Secure Key"
              type="text"
              value={secureKey}
              onChange={(e) => setSecureKey(e.target.value)}
            />

            {/* ✅ Usando SelectField reutilizable */}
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

            {/* Campo de fecha (TextField nativo de MUI) */}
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

            {/* Campo de diagnóstico (TextField nativo de MUI con multiline) */}
            <TextField
              label="Diagnosis"
              multiline
              rows={4}
              fullWidth
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              placeholder="Enter patient diagnosis (optional)"
            />

            {selectedFiles.length > 0 && (
              <Typography variant="caption" color="warning.main">
                Note: Image upload functionality is under development. 
                Only the patient record will be created.
              </Typography>
            )}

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