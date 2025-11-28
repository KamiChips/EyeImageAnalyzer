import { 
    Drawer, List, ListItem, ListItemButton, 
    ListItemIcon, ListItemText, Box, Divider 
} from '@mui/material';
import { 
    Dashboard as DashboardIcon, 
    CloudUpload as UploadIcon, 
    PhotoLibrary as LibraryIcon, 
    Visibility as EyeIcon, 
    Settings as SettingsIcon,
    Logout as LogoutIcon
} from '@mui/icons-material'; 
import { useNavigate, useLocation } from 'react-router-dom';
import DeepOpticsLogo from '../assets/DeepOptics.png';

const drawerWidth = 240;

export default function SideBar() {
    const navigate = useNavigate();
    const location = useLocation();

    // Elementos del menú 
    const menuItems = [
        { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
        { text: 'Cargar Imágenes', icon: <UploadIcon />, path: '/upload' },
        { text: 'Biblioteca', icon: <LibraryIcon />, path: '/library' },
        { text: 'Segmentación', icon: <EyeIcon />, path: '/segmentation' },
    ];

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box', backgroundColor: '#F8F9FA' },
            }}
        >
            {/* 2. Sección del Logo */}
            <Box sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img 
                    src={DeepOpticsLogo} 
                    alt="DeepOptics Logo" 
                    style={{ width: '100%', maxWidth: '160px', height: '%100', maxHeight: '160px' }} 
                />
            </Box>
            
            <Divider />
            
            <Box sx={{ overflow: 'auto', flexGrow: 1 }}>
                <List>
                    {menuItems.map((item) => (
                        <ListItem key={item.text} disablePadding>
                            <ListItemButton 
                                onClick={() => navigate(item.path)}
                                selected={location.pathname === item.path}
                                sx={{
                                    '&.Mui-selected': {
                                        backgroundColor: 'rgba(46, 102, 217, 0.1)', 
                                        borderRight: '4px solid #2E66D9',
                                        '&:hover': { backgroundColor: 'rgba(46, 102, 217, 0.2)' }
                                    }
                                }}
                            >
                                <ListItemIcon sx={{ color: location.pathname === item.path ? '#2E66D9' : 'inherit' }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText primary={item.text} />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
            </Box>

            <Divider />
            {/* Sección inferior: Configuración y Cerrar Sesión */}
            <List>
                <ListItem disablePadding>
                    <ListItemButton onClick={() => navigate('/settings')}>
                        <ListItemIcon><SettingsIcon /></ListItemIcon>
                        <ListItemText primary="Configuración" />
                    </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                    <ListItemButton onClick={handleLogout}>
                        <ListItemIcon><LogoutIcon color="error" /></ListItemIcon>
                        <ListItemText primary="Cerrar Sesión" primaryTypographyProps={{ color: 'error' }} />
                    </ListItemButton>
                </ListItem>
            </List>
        </Drawer>
    );
}