// components/library/PatientDetailsModal.tsx
import { useState, useEffect } from "react";
import { 
  Box, 
  Typography, 
  Modal, 
  Stack, 
  IconButton, 
  TextField,
  Paper,
  CircularProgress
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ButtonCustom from "./Button";

interface PatientDetailsModalProps {
  open: boolean;
  onClose: () => void;
  mode: 'view' | 'edit';
  patientKeyId: string | null;
  images: any[];
  diagnosis: string;
  onSave?: (diagnosis: string) => void;
  loading?: boolean;
}

export default function PatientDetailsModal({
  open,
  onClose,
  mode,
  patientKeyId,
  images,
  diagnosis: initialDiagnosis,
  onSave,
  loading = false,
}: PatientDetailsModalProps) {
  
  const [diagnosis, setDiagnosis] = useState(initialDiagnosis);

  useEffect(() => {
    setDiagnosis(initialDiagnosis);
  }, [initialDiagnosis]);

  const handleSave = () => {
    if (onSave) {
      onSave(diagnosis);
    }
  };

  const handleClose = () => {
    setDiagnosis(initialDiagnosis);
    onClose();
  };

  const isViewMode = mode === 'view';

  return (
    <Modal open={open} onClose={handleClose}>
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '60%',
          maxWidth: 800,
          bgcolor: 'background.paper',
          borderRadius: 2,
          p: 4,
          boxShadow: 24,
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h5" fontWeight="bold">
            {isViewMode ? 'Patient Details' : 'Edit Patient Details'}
          </Typography>
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </Stack>

        {loading ? (
          <Stack alignItems="center" py={5}>
            <CircularProgress />
            <Typography sx={{ mt: 2 }}>Loading data...</Typography>
          </Stack>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {/* Patient Key ID */}
            <Box>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Patient Key ID:
              </Typography>
              <Typography variant="body1" fontWeight="bold">
                {patientKeyId}
              </Typography>
            </Box>

            {/* Imágenes y Máscaras */}
            <Box>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2 }}>
                Images & Masks ({images.length}):
              </Typography>
              
              {images.length > 0 ? (
                <Stack 
                  direction="row" 
                  spacing={2} 
                  sx={{ 
                    flexWrap: 'wrap',
                    gap: 2 
                  }}
                >
                  {images.map((img, idx) => (
                    <Box 
                      key={img.image_id || idx}
                      sx={{ 
                        width: { xs: '100%', sm: 'calc(50% - 8px)', md: 'calc(33.333% - 11px)' },
                        mb: 2
                      }}
                    >
                      <Paper 
                        sx={{ 
                          height: 150, 
                          bgcolor: "#eee", 
                          display: "flex", 
                          alignItems: "center", 
                          justifyContent: "center",
                          overflow: "hidden",
                          position: "relative",
                        }}
                        elevation={2}
                      >
                        {img.url_s3 ? (
                          <img
                            src={img.url_s3}
                            alt={`Image ${idx + 1}`}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                            }}
                            onError={(e: any) => {
                              e.target.src = 'https://via.placeholder.com/150?text=No+Image';
                            }}
                          />
                        ) : (
                          <Typography color="gray">IMG_{idx + 1}</Typography>
                        )}
                        
                        {/* Badge con conteo de máscaras */}
                        {img.mask_count > 0 && (
                          <Box
                            sx={{
                              position: 'absolute',
                              top: 8,
                              right: 8,
                              bgcolor: 'primary.main',
                              color: 'white',
                              px: 1,
                              py: 0.5,
                              borderRadius: 1,
                              fontSize: '0.75rem',
                            }}
                          >
                            {img.mask_count} mask(s)
                          </Box>
                        )}
                      </Paper>
                      
                      {/* Info de la imagen */}
                      <Box sx={{ mt: 1 }}>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Eye: {img.taken_eye || 'N/A'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Date: {img.taken_date ? new Date(img.taken_date).toLocaleDateString() : 'N/A'}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Stack>
              ) : (
                <Paper sx={{ p: 3, textAlign: 'center', bgcolor: '#f9f9f9' }}>
                  <Typography color="text.secondary">
                    No images available for this patient
                  </Typography>
                </Paper>
              )}
            </Box>

            {/* Diagnóstico / Notas */}
            <Box>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Diagnosis / Notes:
              </Typography>

              {isViewMode ? (
                <Paper sx={{ p: 2, bgcolor: "#f9f9f9", border: "1px solid #eee" }} elevation={0}>
                  <Typography variant="body1">
                    {diagnosis || "No diagnosis recorded"}
                  </Typography>
                </Paper>
              ) : (
                <TextField 
                  multiline 
                  rows={6} 
                  fullWidth 
                  variant="outlined"
                  value={diagnosis} 
                  onChange={(e) => setDiagnosis(e.target.value)} 
                  placeholder="Enter diagnosis or notes here..."
                />
              )}
            </Box>

            {/* Botones */}
            <Stack direction="row" spacing={2} justifyContent="flex-end" mt={2}>
              <ButtonCustom label="Close" onClick={handleClose} />
              {!isViewMode && (
                <ButtonCustom
                  label="Save Changes"
                  onClick={handleSave}
                />
              )}
            </Stack>
          </Box>
        )}
      </Box>
    </Modal>
  );
}