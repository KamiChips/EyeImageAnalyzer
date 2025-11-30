import { MainLayout } from '../layouts/MainLayout';
import SegmentationEditor from '../components/SegmentationEditor';

export default function Segmentation() {
    return (
        // Usamos MainLayout para que tenga el Sidebar colapsable y el título
        <MainLayout title="">
            <SegmentationEditor />
        </MainLayout>
    );
}