import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette:{
        primary:{
            main: '#2E66D9',
            light: '#4E7EDF',
            dark: '#2051B1'
        },
        secondary:{
            main: '#F0F0F0',
            light: '#D9D9D9',
            dark: '#C2C2C2',
        }
    },
    typography:{
        fontFamily: "Inter, sans-serif",
    }
});

export default theme;