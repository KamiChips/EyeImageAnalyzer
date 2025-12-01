import { Box, Toolbar } from "@mui/material";
import { Sidebar } from "../components/Sidebar/SideBar";

interface DashLayoutProps {
  children: React.ReactNode;
}

export const DashLayout = ({ children }: DashLayoutProps) => {
  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: "100vh",
          bgcolor: "#f5f5f5",
          p: 3,
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
};
