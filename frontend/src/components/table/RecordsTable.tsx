import { Stack, IconButton } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ReusableTable from "./ReusableTable";
import { useEffect, useState } from "react";
import { 
  getAllPatientKeys, 
  deletePatientKey 
} from "../../services/recordsService";
import UploadImagesModal from "../ModalRecord";
import PatientRecordModal from "../PatientRecordModal";
import { useLocation } from "react-router-dom";

interface PatientKeyRow {
  key_id: string;
  secure_key: string;
  creation_date: string;
}

export default function RecordsTable() {
  const [rows, setRows] = useState<PatientKeyRow[]>([]);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    loadData();
    if(location.state?.openUploadModal){
      setUploadModalOpen(true);

      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await getAllPatientKeys();
      const data = response.data.data || [];
      setRows(data);
    } catch (error) {
      console.error("Error loading data:", error);
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  const handleView = (keyId: string) => {
    setSelectedRecordId(keyId);
    setViewModalOpen(true);
  };

  const handleEdit = (keyId: string) => {
    setSelectedRecordId(keyId);
    setEditModalOpen(true);
  };

  const handleDelete = async (keyId: string) => {
    if (!confirm("Are you sure you want to delete this record and all its associated images?")) {
      return;
    }

    try {
      await deletePatientKey(keyId);
      
      // Actualizar la tabla localmente sin recargar
      setRows((prevRows) => prevRows.filter((row) => row.key_id !== keyId));
      
      alert("Record successfully deleted.");
    } catch (error: any) {
      console.error("Error deleting record:", error);
      alert(error.response?.data?.message || "Error deleting record");
    }
  };

  const handleSaveEdit = () => {
    // Recargar datos después de editar
    loadData();
  };

  const handleCloseUploadModal = () => {
    setUploadModalOpen(false);
    loadData();
  };

  const columns = [
    { 
      id: "key_id", 
      label: "Key ID", 
      minWidth: 150 
    },
    { 
      id: "secure_key", 
      label: "Secure Key", 
      minWidth: 200 
    },
    { 
      id: "creation_date", 
      label: "Creation Date", 
      minWidth: 150,
      format: (value: string) => {
        // Formatear fecha si es necesario
        if (!value) return "-";
        const date = new Date(value);
        return date.toLocaleDateString('es-MX');
      }
    },
  ] as const;

  return (
    <>
      <ReusableTable
        title="Saved Records"
        columns={columns}
        rows={rows}
        searchableField="secure_key"
        loading={loading}
        actionColumn={(row) => (
          <Stack direction="row" spacing={1} justifyContent="center">
            <IconButton 
              onClick={() => handleView(row.key_id)} 
              color="primary"
              title="Ver detalles"
              size="small"
            >
              <VisibilityIcon />
            </IconButton>
            <IconButton 
              onClick={() => handleEdit(row.key_id)} 
              color="secondary"
              title="Editar registro"
              size="small"
            >
              <EditIcon />
            </IconButton>
            <IconButton 
              onClick={() => handleDelete(row.key_id)} 
              color="error"
              title="Eliminar registro"
              size="small"
            >
              <DeleteIcon />
            </IconButton>
          </Stack>
        )}
        onAdd={() => setUploadModalOpen(true)}
      />

      <UploadImagesModal 
        open={uploadModalOpen} 
        onClose={handleCloseUploadModal}
      />

      <PatientRecordModal
        open={viewModalOpen}
        onClose={() => {
          setViewModalOpen(false);
          setSelectedRecordId(null);
        }}
        mode="view"
        recordId={selectedRecordId}
      />

      <PatientRecordModal
        open={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setSelectedRecordId(null);
        }}
        mode="edit"
        recordId={selectedRecordId}
        onSave={handleSaveEdit}
      />
    </>
  );
}