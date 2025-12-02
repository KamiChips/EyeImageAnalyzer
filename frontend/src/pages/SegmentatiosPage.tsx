// pages/PatientLibraryPage.tsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import SegmentationTable from "../components/table/SegmentationTable";
import PatientDetailsModal from "../components/PatientModa";
import { useAuth } from "../hooks/useAuth";

// Importar los servicios individuales
import { getAllPatientKeys } from "../services/recordsService";
import { getImagesByKeyId, updateImage } from "../services/imageService";
import { getAllMasksByImageId } from "../services/maskService";

interface PatientRow {
  key_id: string;
  secure_key: string;
  images_count: number;
  mask_count: number;
}

export default function PatientLibraryPage() {
  const navigate = useNavigate();
  const { roles } = useAuth();
  
  // Estado de la tabla
  const [rows, setRows] = useState<PatientRow[]>([]);
  const [loading, setLoading] = useState(true);

  // Estado del modal
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"view" | "edit">("view");
  const [selectedPatient, setSelectedPatient] = useState<PatientRow | null>(null);
  const [patientImages, setPatientImages] = useState<any[]>([]);
  const [diagnosis, setDiagnosis] = useState("");
  const [modalLoading, setModalLoading] = useState(false);

  // Obtener el primer rol del usuario
  const userRole = roles && roles.length > 0 ? roles[0] : "";

  // Cargar datos iniciales
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await getAllPatientKeys();
      const data = response.data.data || [];

      // Obtener conteo de imágenes para cada patient key
      const formattedData: PatientRow[] = await Promise.all(
        data.map(async (item: any) => {
          try {
            // Obtener imágenes del paciente
            const imagesResponse = await getImagesByKeyId(item.key_id);
            const images = imagesResponse.data.data || [];
            
            // Contar máscaras totales
            let totalMasks = 0;
            for (const img of images) {
              try {
                const masksResponse = await getAllMasksByImageId(img.image_id);
                const masks = masksResponse.data.data || [];
                totalMasks += masks.length;
              } catch (error) {
                console.error(`Error loading masks for image ${img.image_id}:`, error);
              }
            }

            return {
              key_id: item.key_id,
              secure_key: item.secure_key,
              images_count: images.length,
              mask_count: totalMasks,
            };
          } catch (error) {
            console.error(`Error loading images for key ${item.key_id}:`, error);
            return {
              key_id: item.key_id,
              secure_key: item.secure_key,
              images_count: 0,
              mask_count: 0,
            };
          }
        })
      );

      setRows(formattedData);
    } catch (error) {
      console.error("Error loading patient data:", error);
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  // Cargar detalles del paciente
  const loadPatientDetails = async (keyId: string) => {
    setModalLoading(true);
    try {
      // Obtener imágenes del paciente
      const imagesResponse = await getImagesByKeyId(keyId);
      const images = imagesResponse.data.data || [];
      
      // Para cada imagen, obtener el conteo de máscaras
      const imagesWithMasks = await Promise.all(
        images.map(async (img: any) => {
          try {
            const masksResponse = await getAllMasksByImageId(img.image_id);
            const masks = masksResponse.data.data || [];
            return {
              ...img,
              mask_count: masks.length,
            };
          } catch (error) {
            console.error(`Error loading masks for image ${img.image_id}:`, error);
            return {
              ...img,
              mask_count: 0,
            };
          }
        })
      );

      setPatientImages(imagesWithMasks);
      
      // Usar el diagnóstico de la primera imagen
      if (imagesWithMasks.length > 0) {
        setDiagnosis(imagesWithMasks[0].diagnosis || "");
      } else {
        setDiagnosis("");
      }
      
    } catch (error) {
      console.error("Error loading patient details:", error);
      setPatientImages([]);
      setDiagnosis("");
    } finally {
      setModalLoading(false);
    }
  };

  // Handlers de acciones
  const handleView = async (row: PatientRow) => {
    setSelectedPatient(row);
    setModalMode("view");
    setModalOpen(true);
    await loadPatientDetails(row.key_id);
  };

  const handleEdit = async (row: PatientRow) => {
    setSelectedPatient(row);
    setModalMode("edit");
    setModalOpen(true);
    await loadPatientDetails(row.key_id);
  };

  const handleCrop = (row: PatientRow) => {
    // Navegar a la página de segmentación con el patient key
    navigate(`/segmentation?keyId=${row.key_id}`);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedPatient(null);
    setPatientImages([]);
    setDiagnosis("");
  };

  const handleSaveDiagnosis = async (newDiagnosis: string) => {
    if (!selectedPatient || patientImages.length === 0) {
      alert("No images found to update");
      return;
    }

    try {
      // Actualizar diagnóstico de la primera imagen
      const firstImage = patientImages[0];
      
      // Construir el objeto con todos los campos requeridos
      const imageData = {
        taken_date: firstImage.taken_date,
        taken_eye: firstImage.taken_eye,
        diagnosis: newDiagnosis, // El nuevo diagnóstico
        url_s3: firstImage.url_s3,
        file_format: firstImage.file_format,
        user_id: firstImage.user_id,
        key_id: firstImage.key_id,
      };

      await updateImage(firstImage.image_id, imageData);

      alert("Diagnosis updated successfully");
      handleCloseModal();
      
      // Recargar datos de la tabla
      loadData();
    } catch (error: any) {
      console.error("Error updating diagnosis:", error);
      alert(error.response?.data?.message || "Error updating diagnosis");
    }
  };

  return (
    <MainLayout title="Segmentation">
      <SegmentationTable
        rows={rows}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onCrop={handleCrop}
        userRole={userRole}
      />

      <PatientDetailsModal
        open={modalOpen}
        onClose={handleCloseModal}
        mode={modalMode}
        patientKeyId={selectedPatient?.key_id || null}
        images={patientImages}
        diagnosis={diagnosis}
        onSave={handleSaveDiagnosis}
        loading={modalLoading}
      />
    </MainLayout>
  );
}