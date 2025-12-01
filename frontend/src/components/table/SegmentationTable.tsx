// components/library/PatientLibraryTable.tsx
import { Stack, IconButton, Tooltip } from "@mui/material";
import { Visibility, Edit, ContentCut } from "@mui/icons-material";
import ReusableTable, { type Column } from "../table/ReusableTable";

interface PatientRow {
  key_id: string;
  secure_key: string;
  images_count: number;
  mask_count: number;
}

interface PatientLibraryTableProps {
  rows: PatientRow[];
  loading: boolean;
  onView: (row: PatientRow) => void;
  onEdit: (row: PatientRow) => void;
  onCrop: (row: PatientRow) => void;
  userRole: string;
}

export default function SegmentationTable({
  rows,
  loading,
  onView,
  onEdit,
  onCrop,
  userRole,
}: PatientLibraryTableProps) {
  
  const columns: readonly Column<PatientRow>[] = [
    { id: "key_id", label: "Key ID", minWidth: 120 },
    { id: "secure_key", label: "Secure Key", minWidth: 180 },
    { id: "images_count", label: "Images Count", minWidth: 120, align: "center" },
    { id: "mask_count", label: "Mask Count", minWidth: 120, align: "center" },
  ];

  return (
    <ReusableTable
      title={loading ? "Loading records..." : "Image Segmentation"}
      columns={columns}
      rows={rows}
      searchableField="secure_key"
      loading={loading}
      actionColumn={(row) => (
        <Stack direction="row" spacing={1} justifyContent="center">
          {/* Ver - Solo Investigador */}
          {userRole === "Investigador" && (
            <Tooltip title="View Details">
              <IconButton size="small" color="primary" onClick={() => onView(row)}>
                <Visibility fontSize="small" />
              </IconButton>
            </Tooltip>
          )}

          {/* Recortar - Solo Clínico */}
          {userRole === "Clinico" && (
            <Tooltip title="Segment/Crop">
              <IconButton 
                size="small" 
                onClick={() => onCrop(row)}
                sx={{ color: '#444', '&:hover': { color: 'black' } }}
              >
                <ContentCut fontSize="small" />
              </IconButton>
            </Tooltip>
          )}

          {/* Editar - Solo Investigador */}
          {userRole === "Investigador" && (
            <Tooltip title="Edit Diagnosis">
              <IconButton size="small" sx={{ color: "orange" }} onClick={() => onEdit(row)}>
                <Edit fontSize="small" />
              </IconButton>
            </Tooltip>
          )}

          {/* Admin puede ver todo */}
          {userRole === "Admin" && (
            <>
              <Tooltip title="View Details">
                <IconButton size="small" color="primary" onClick={() => onView(row)}>
                  <Visibility fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Segment/Crop">
                <IconButton 
                  size="small" 
                  onClick={() => onCrop(row)}
                  sx={{ color: '#444', '&:hover': { color: 'black' } }}
                >
                  <ContentCut fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Edit Diagnosis">
                <IconButton size="small" sx={{ color: "orange" }} onClick={() => onEdit(row)}>
                  <Edit fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          )}
        </Stack>
      )}
    />
  );
}