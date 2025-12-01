import { Box, Typography } from "@mui/material";
import { Sidebar } from "../components/Sidebar/SideBar";

interface MainLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export const MainLayout = ({ children, title }: MainLayoutProps) => (
  <Box sx={{ display: "flex" }}>
    {/* Sidebar (incluye AppBar) */}
    <Sidebar />

    <Box
      component="main"
      sx={{
        flexGrow: 1,
        p: 3,
        minHeight: "100vh",
        bgcolor: "#eeeeee",

        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",

        // ⬇️ ESTE EMPUJA EL CONTENIDO HACIA ABAJO PARA QUE NO SE META DETRÁS DE LA APPBAR
        mt: "64px",
      }}
    >
      <Box
        sx={{
          width: "95%",
          bgcolor: "#fff",
          borderRadius: 2,
          p: 3,
          boxShadow: 2,
        }}
      >
        {title && (
          <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
            {title}
          </Typography>
        )}

        {children}
      </Box>
    </Box>
  </Box>
);
