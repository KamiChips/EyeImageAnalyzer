import { Container, Typography, Box } from '@mui/material';
import { DashLayout } from '../layouts/DashLayout';
import StatCard from '../components/StatCard';
import ActionItem from '../components/ActionItem';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const navigate = useNavigate();

  return (
    <DashLayout>
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>

        <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: '#333' }}>
          Dashboard
        </Typography>

        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mb: 5 }}>
          <StatCard label="Total Images" value="1,240" labelBold valueSize={35} valueWeight={700} />
          <StatCard label="Expedientes Registrados" value="350" labelBold valueSize={35} valueWeight={700}/>
        </Box>

        <Typography variant="h6" sx={{ mb: 2, color: '#555' }}>Quick Actions</Typography>
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mb: 5, p: 4, bgcolor: '#fff', borderRadius: '12px', boxShadow:3 }}>
          <ActionItem title="New Register" buttonLabel="Add New Register" onClick={() => navigate('/records', {state:{openUploadModal:true}})} />
          <ActionItem title="Registers" buttonLabel="View Registers" onClick={() => navigate('/records')} />
          <ActionItem title="Segments" buttonLabel="View Segmentet Images" onClick={() => navigate('/segmentation')} />
        </Box>

        <Typography variant="h6" sx={{ mb: 2, color: '#555' }}>Recent Activity</Typography>
        <Box sx={{ p: 3, borderRadius: '12px', minHeight: '150px', bgcolor: '#fff' }}>
          <Typography variant="body1" color="text.secondary" align="center" sx={{ mt: 4 }}>
            * Tabla pendiente *
          </Typography>
        </Box>

      </Container>
    </DashLayout>
  );
}
