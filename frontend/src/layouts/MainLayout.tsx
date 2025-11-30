import { Box } from "@mui/material";
import { Sidebar } from "../components/Sidebar/SideBar";


export const MainLayout = ({children} : {children : React.ReactNode}) => (
    <Box sx ={{display: "flex"}}>
        <Sidebar />
        <Box component="main" sx={{flexGrow: 1, p: 3, display:"flex", alignItems:"center", justifyContent:"center", minHeight:"100vh", bgcolor:'#eeeeee'}}>
            <Box sx={{width: "100%", maxWidth: "90%"}}>
                {children}
            </Box>
        </Box>
    </Box>
)