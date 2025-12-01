import { Box } from '@mui/material';
import StatCard from './StatCard';

export default function StatCardsRow() {
  return (
    <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', mb: 5 }}>
      <StatCard label="Imágenes Totales" value="1,240" labelBold valueSize={48} valueWeight={700} />
      <StatCard label="Expedientes Registrados" value="350" />
    </Box>
  );
}
