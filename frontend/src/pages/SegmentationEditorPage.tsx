import SegmentationEditor from "../components/SegmentationEditor/SegmentationEditor";
import { MainLayout } from "../layouts/MainLayout";

export default function SegmentationEditorPage() {
  return (
    <MainLayout title="Segmentation Editor">
      <SegmentationEditor />
    </MainLayout>
  );
}
