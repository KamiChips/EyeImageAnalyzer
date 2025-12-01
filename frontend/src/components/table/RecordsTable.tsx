import { Stack, IconButton } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ReusableTable from "./ReusableTable";
import { useEffect, useState } from "react";
import { getAllPatientKeys } from "../../services/recordsService";
import UploadImagesModal from "../ModalRecord";

interface PatientKeyRow {
  key_id: string;
  secure_key: string;
  creation_date: string;
  image_count: number;
  last_upload: string;
}

export default function RecordsTable() {
  const [rows, setRows] = useState<PatientKeyRow[]>([]);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const response = await getAllPatientKeys();
    setRows(response.data);
  };

  const handleView = (id: string) => {
    console.log("View", id);
  };

  const handleEdit = (id: string) => {
    console.log("Edit", id);
  };

  const handleDelete = (id: string) => {
    console.log("Delete", id);
  };

  const columns = [
    { id: "key_id", label: "Key ID", minWidth: 150 },
    { id: "secure_key", label: "Secure Key", minWidth: 150 },
    { id: "creation_date", label: "Creation Date", minWidth: 150 },
    { id: "image_count", label: "Images", minWidth: 100, align: "center" },
    { id: "last_upload", label: "Last Upload", minWidth: 150 },
  ] as const;

  return (
    <>
      <ReusableTable
        title="Patients"
        columns={columns}
        rows={rows}
        searchableField="secure_key"
        actionColumn={(row) => (
          <Stack direction="row" spacing={1} justifyContent="center">
            <IconButton onClick={() => handleView(row.key_id)} color="primary">
              <VisibilityIcon />
            </IconButton>
            <IconButton onClick={() => handleEdit(row.key_id)} color="secondary">
              <EditIcon />
            </IconButton>
            <IconButton onClick={() => handleDelete(row.key_id)} color="error">
              <DeleteIcon />
            </IconButton>
          </Stack>
        )}
        onAdd={() => {
          setModalOpen(true);
        }}
      />
      <UploadImagesModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
