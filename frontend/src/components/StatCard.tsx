import { Typography, Paper } from '@mui/material';

interface StatCardProps {
  label: string;
  value: string | number;
  labelBold?: boolean;
  valueSize?: number;
  valueWeight?: number;
}

export default function StatCard({ label, value, labelBold = false, valueSize = 32, valueWeight = 600 }: StatCardProps) {
  return (
    <Paper sx={{ p: 3, flex: 1, minWidth: '220px', borderRadius: '12px', boxShadow:3 }} elevation={1}>
      <Typography sx={{ fontWeight: labelBold ? 'bold' : 'normal', color: '#555', mb: 1 }}>
        {label}
      </Typography>
      <Typography sx={{ fontSize: valueSize, fontWeight: valueWeight, color: '#2E66D9' }}>
        {value}
      </Typography>
    </Paper>
  );
}
