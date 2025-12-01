import { Box, Typography } from '@mui/material';
import ButtonCustom from './Button';

interface ActionItemProps {
  title: string;
  buttonLabel: string;
  onClick: () => void;
  titleWeight?: 'normal' | 'bold';
  titleSize?: number;
}

export default function ActionItem({ title, buttonLabel, onClick, titleWeight = 'bold', titleSize = 18 }: ActionItemProps) {
  return (
    <Box sx={{ flex: 1, minWidth: '220px' }}>
      <Typography sx={{ fontWeight: titleWeight, fontSize: titleSize, mb: 2, color: '#333' }}>
        {title}
      </Typography>
      <ButtonCustom label={buttonLabel} onClick={onClick} />
    </Box>
  );
}
