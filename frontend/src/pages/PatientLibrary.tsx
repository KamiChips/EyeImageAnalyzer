import { useState, useEffect } from "react";
import { Stack, IconButton, Tooltip, Typography, Box, Grid, Paper, TextField } from "@mui/material";
import { Visibility, Edit, ContentCut } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import { MainLayout } from "../layouts/MainLayout";
import ModalCustom from "../components/ModalCustom";

// Usamos 'type' para evitar errores de compilación
import ReusableTable, { type Column } from "../components/table/ReusableTable"; 

// 1. IMPORTAMOS EL SERVICIO DE CONEXIÓN
import { patientService } from "../services/api";

interface PatientRow {
  key_id: string;
  secure_key: string;
  images_count: number;
  mask_count: number;
}

export default function PatientLibrary() {
  const navigate = useNavigate();

  // 2. ESTADO PARA LOS DATOS REALES (Empieza vacío)
  const [rows, setRows] = useState<PatientRow[]>([]);
  const [loading, setLoading] = useState(true);

  // Estados del Modal
  const [openModal, setOpenModal] = useState(false);
  const [modalMode, setModalMode] = useState<"view" | "edit">("view");
  const [selectedRow, setSelectedRow] = useState<PatientRow | null>(null);
  const [diagnosisText, setDiagnosisText] = useState("");

  // --- 3. CONEXIÓN CON EL BACKEND (GET /keys) ---
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      // Llamamos al endpoint real
      const data = await patientService.getAll();
      
      // Convertimos los datos del Backend al formato de nuestra Tabla
      // (Backend usa 'image_count', nosotros 'images_count')
      const formattedData = data.map((item: any) => ({
        key_id: item.key_id,       
        secure_key: item.secure_key,
        images_count: item.image_count || 0, 
        mask_count: 0, // El backend aún no manda esto, lo dejamos en 0
      }));

      setRows(formattedData);
    } catch (error) {
      console.error("Error conectando al backend:", error);
      // Opcional: Mostrar alerta si falla
    } finally {
      setLoading(false);
    }
  };

  // --- COLUMNAS ---
  const columns: readonly Column<PatientRow>[] = [
    { id: "key_id", label: "Key ID", minWidth: 120 },
    { id: "secure_key", label: "Secure Key", minWidth: 180 },
    { id: "images_count", label: "Images Count", minWidth: 120, align: "center" },
    { id: "mask_count", label: "Mask Count", minWidth: 120, align: "center" },
  ];

  // --- ACCIONES ---

  const handleView = (row: PatientRow) => {
    setSelectedRow(row);
    setModalMode("view");
    // Aquí podrías hacer otra petición (patientService.getOne) para traer notas reales
    setDiagnosisText("Diagnóstico cargado del sistema (Simulado)..."); 
    setOpenModal(true);
  };

  const handleEdit = (row: PatientRow) => {
    setSelectedRow(row);
    setModalMode("edit");
    setDiagnosisText("Diagnóstico cargado del sistema (Simulado)...");
    setOpenModal(true);
  };

  const handleCrop = (row: PatientRow) => {
    console.log("Enviando a segmentar ID:", row.key_id);
    navigate("/segmentation");
  };

  const handleClose = () => {
    setOpenModal(false);
    setSelectedRow(null);
  };

  const handleSave = () => {
    // Aquí conectarías con patientService.update()
    alert(`Cambios guardados para ${selectedRow?.key_id}`);
    setOpenModal(false);
  };

  return (
    <MainLayout title="Biblioteca de Pacientes">
      
      <ReusableTable
        title={loading ? "Cargando expedientes..." : "Listado de Expedientes"}
        columns={columns}
        rows={rows} // 4. USAMOS LA VARIABLE DE ESTADO 'rows'
        searchableField="key_id"
        // INYECCIÓN DE BOTONES
        actionColumn={(row) => (
          <Stack direction="row" spacing={1} justifyContent="center">
            
            <Tooltip title="Ver (Investigador)">
              <IconButton size="small" color="primary" onClick={() => handleView(row)}>
                <Visibility fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title="Recortar (Clínico)">
              <IconButton 
                size="small" 
                onClick={() => handleCrop(row)}
                sx={{ color: '#444', '&:hover': { color: 'black' } }}
              >
                <ContentCut fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title="Editar (Investigador)">
              <IconButton size="small" sx={{ color: "orange" }} onClick={() => handleEdit(row)}>
                <Edit fontSize="small" />
              </IconButton>
            </Tooltip>

          </Stack>
        )}
      />

      {/* --- MODAL --- */}
      <ModalCustom
        open={openModal}
        onClose={handleClose}
        title={modalMode === "view" ? `Detalles: ${selectedRow?.key_id}` : `Editar: ${selectedRow?.key_id}`}
        showSaveButton={modalMode === "edit"}
        onSave={handleSave}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {/* Imágenes */}
          <Box>
            <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>Imágenes y Máscaras:</Typography>
            <Grid container spacing={2}>
              {[1, 2, 3].map((i) => (
                <Grid size={{ xs: 6 }} key={i}>
                  <Paper sx={{ height: 100, bgcolor: "#eee", display: "flex", alignItems: "center", justifyContent: "center", color: "gray" }}>
                    IMG_{i}
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
          
          {/* Texto */}
          <Box>
            <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Notas / Diagnóstico:
            </Typography>
            
            {modalMode === "view" ? (
                <Paper sx={{ p: 2, bgcolor: "#f9f9f9", border: "1px solid #eee" }} elevation={0}>
                    <Typography variant="body1">{diagnosisText}</Typography>
                </Paper>
            ) : (
                <TextField 
                    multiline 
                    rows={4} 
                    fullWidth 
                    variant="outlined"
                    value={diagnosisText} 
                    onChange={(e) => setDiagnosisText(e.target.value)} 
                    placeholder="Escribe el diagnóstico aquí..."
                />
            )}
          </Box>
        </Box>
      </ModalCustom>

    </MainLayout>
  );
}
