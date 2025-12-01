// components/PatientRecordModal.tsx
import { useState, useEffect } from 'react';
import { Box, Typography, TextField, Modal, Stack, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ButtonCustom from './Button';
import SelectField from './SelectedField';
import SnackbarMsg from './SnackbarMsg';
import { getPatientKeyById, updatePatientKey } from '../services/recordsService';
import { getImagesByKeyId } from '../services/imageService'; // ✅ Import correcto

interface PatientRecordData {
  key_id: string;
  secure_key: string;
  images?: any[];
  patientId?: string;
  eye?: string;
  captureDate?: string;
  diagnosis?: string;
}

interface PatientRecordModalProps {
  open: boolean;
  onClose: () => void;
  mode: 'view' | 'edit';
  recordId: string | null;
  onSave?: (data: PatientRecordData) => void;
}

export default function PatientRecordModal({ 
  open, 
  onClose, 
  mode, 
  recordId,
  onSave 
}: PatientRecordModalProps) {
  const [loading, setLoading] = useState(false);
  const [patientId, setPatientId] = useState("");
  const [eye, setEye] = useState("");
  const [captureDate, setCaptureDate] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [images, setImages] = useState<any[]>([]);
  
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info" as "success" | "error" | "warning" | "info",
  });

  const isViewMode = mode === 'view';

  useEffect(() => {
    if (open && recordId) {
      loadRecordData(recordId);
    }
  }, [open, recordId]);

  const loadRecordData = async (keyId: string) => { 
    setLoading(true);
    try {
      console.log("Cargando datos para key_id:", keyId); // LOG

      // 1. Obtener datos del PatientKey
      const keyResponse = await getPatientKeyById(keyId);
      console.log("Respuesta PatientKey:", keyResponse.data); // LOG
      
      const keyData = keyResponse.data.data;
      
      if (!keyData) {
        throw new Error("No se encontró el PatientKey");
      }

      // 2. Obtener imágenes asociadas
      const imagesResponse = await getImagesByKeyId(keyId);
      console.log("Respuesta Images:", imagesResponse.data); // LOG
      
      const imagesData = imagesResponse.data.data || [];
      
      // 3. Establecer datos en el estado
      setPatientId(keyData.secure_key || "");
      setImages(imagesData);

      // 4. Si hay imágenes, usar los datos de la primera imagen
      if (imagesData.length > 0) {
        const firstImage = imagesData[0];
        console.log("Primera imagen:", firstImage); // LOG
        
        setEye(firstImage.taken_eye || "");
        
        // Formatear la fecha correctamente
        if (firstImage.taken_date) {
          const date = new Date(firstImage.taken_date);
          const formattedDate = date.toISOString().split('T')[0];
          setCaptureDate(formattedDate);
        }
        
        setDiagnosis(firstImage.diagnosis || "");
      } else {
        // Limpiar campos si no hay imágenes
        setEye("");
        setCaptureDate("");
        setDiagnosis("");
      }

      console.log("Datos cargados exitosamente"); // LOG
      
    } catch (error: any) {
      console.error("Error cargando datos:", error);
      console.error("Detalles del error:", error.response?.data); // LOG
      
      setSnackbar({
        open: true,
        message: error.response?.data?.message || "Error al cargar los datos",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (isViewMode || !recordId) return;
    
    setLoading(true);
    try {
      // Actualizar el secure_key
      await updatePatientKey(recordId, {
        secure_key: patientId,
      });

      // TODO: Si necesitas actualizar las imágenes también
      // Aquí puedes agregar lógica para actualizar cada imagen con updateImage

      if (onSave) {
        const data: PatientRecordData = {
          key_id: recordId,
          secure_key: patientId,
          patientId,
          eye,
          captureDate,
          diagnosis,
          images,
        };
        onSave(data);
      }

      setSnackbar({
        open: true,
        message: "Registro actualizado exitosamente",
        severity: "success",
      });

      setTimeout(() => {
        onClose();
      }, 1500);

    } catch (error: any) {
      console.error("Error guardando datos:", error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || "Error al guardar los cambios",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    // Limpiar formulario al cerrar
    setPatientId("");
    setEye("");
    setCaptureDate("");
    setDiagnosis("");
    setImages([]);
    onClose();
  };

  return (
    <>
      <Modal open={open} onClose={handleClose}>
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
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant="h5" fontWeight="bold">
              {isViewMode ? 'Ver Registro' : 'Editar Registro'}
            </Typography>
            <IconButton onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </Stack>

          {loading ? (
            <Stack alignItems="center" py={5}>
              <Typography>Cargando datos...</Typography>
            </Stack>
          ) : (
            <>
              {/* Sección de imágenes */}
              <Box
                sx={{
                  border: '2px solid #e0e0e0',
                  borderRadius: 2,
                  p: 3,
                  mb: 3,
                  backgroundColor: '#fafafa',
                }}
              >
                <Typography variant="subtitle1" fontWeight="bold" mb={2}>
                  Imágenes del Paciente ({images.length})
                </Typography>
                {images.length > 0 ? (
                  <Stack direction="row" spacing={2} flexWrap="wrap">
                    {images.map((img, idx) => (
                      <Box
                        key={idx}
                        component="img"
                        src={img.url_s3}
                        alt={`Imagen ${idx + 1}`}
                        onError={(e: any) => {
                          e.target.src = 'https://via.placeholder.com/100?text=No+Image';
                        }}
                        sx={{
                          width: 100,
                          height: 100,
                          objectFit: 'cover',
                          borderRadius: 1,
                          border: '1px solid #ddd',
                        }}
                      />
                    ))}
                  </Stack>
                ) : (
                  <Typography color="text.secondary">
                    No hay imágenes disponibles para este registro
                  </Typography>
                )}
              </Box>

              {/* Formulario */}
              <Stack spacing={2}>
                <TextField
                  label="Secure Key"
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  fullWidth
                  disabled={isViewMode}
                  InputProps={{
                    readOnly: isViewMode,
                  }}
                />

                <SelectField
                  label="Ojo (Izquierdo o Derecho)"
                  value={eye}
                  onChange={(e) => setEye(e.target.value as string)}
                  options={[
                    { value: '', label: 'No especificado' },
                    { value: 'OD', label: 'Ojo Derecho (OD)' },
                    { value: 'OS', label: 'Ojo Izquierdo (OS)' },
                  ]}
                  disabled={isViewMode}
                />

                <TextField
                  label="Fecha de Captura"
                  type="date"
                  fullWidth
                  value={captureDate}
                  onChange={(e) => setCaptureDate(e.target.value)}
                  disabled={isViewMode}
                  InputProps={{
                    readOnly: isViewMode,
                  }}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />

                <TextField
                  label="Diagnóstico"
                  multiline
                  rows={4}
                  fullWidth
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  disabled={isViewMode}
                  InputProps={{
                    readOnly: isViewMode,
                  }}
                  placeholder={images.length === 0 ? "No hay imágenes con diagnóstico" : ""}
                />

                <Stack direction="row" spacing={2} mt={2} justifyContent="flex-end">
                  <ButtonCustom
                    label="Cerrar"
                    onClick={handleClose}
                  />
                  {!isViewMode && (
                    <ButtonCustom
                      label={loading ? "Guardando..." : "Guardar Cambios"}
                      onClick={handleSave}
                      disabled={loading}
                    />
                  )}
                </Stack>
              </Stack>
            </>
          )}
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