import { Typography, Box, type SxProps, type Theme } from '@mui/material';
import ButtonCustom from './Button';

interface ActionItemProps {
    title: string;
    buttonLabel: string;
    onClick: () => void;
    sx?: SxProps<Theme>;
    titleSize?: string | number;  
    titleWeight?: string | number; 
}

export default function ActionItem({ 
    title, 
    buttonLabel, 
    onClick, 
    sx,
    // Valores por defecto
    titleSize = "subtitle1",
    titleWeight = 500 
}: ActionItemProps) {

    const isVariant = typeof titleSize === 'string' && 
                      (titleSize.startsWith('h') || titleSize.startsWith('subtitle') || titleSize.startsWith('body'));

    return (
        <Box sx={{ ...sx }}>
            <Typography 
                variant={isVariant ? (titleSize as any) : 'inherit'}
                sx={{ 
                    mb: 1, 
                    fontWeight: titleWeight,
                    fontSize: !isVariant ? titleSize : undefined
                }}
            >
                {title}
            </Typography>
            
            <ButtonCustom 
                label={buttonLabel} 
                onClick={onClick} 
            />
        </Box>
    );
}