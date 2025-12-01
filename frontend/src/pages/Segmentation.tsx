import { Box } from '@mui/material';
import SideBar from '../components/SideBar';
import SegmentationEditor from '../components/SegmentationEditor';

export default function Segmentation() {
    return (
        <Box sx={{ display: 'flex' }}>
            {/* Sidebar Fijo */}
            <SideBar />
            
            {/* Área de Contenido */}
            <Box component="main" sx={{ flexGrow: 1, height: '100vh', overflow: 'hidden', bgcolor: '#f5f5f5' }}>
                <SegmentationEditor />
            </Box>
        </Box>
    );
}