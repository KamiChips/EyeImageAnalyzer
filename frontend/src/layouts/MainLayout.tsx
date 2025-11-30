import { Box, Typography } from "@mui/material";
import { Sidebar } from "../components/Sidebar/SideBar";

export const MainLayout = ({ children, title }: { children: React.ReactNode; title: string }) => (
  <Box sx={{ display: "flex" }}>
    <Sidebar />
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        minHeight: "100vh",
        bgcolor: "#eeeeee",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative", // importante para que el título absoluto se base en este contenedor
      }}
    >
      <Typography
        variant="h6"
        fontWeight="semi-bold"
        sx={{
          position: "absolute",
          top: "17%", 
          left: "10%",
          transform: "translateX(-50%)",
        }}
      >
        {title}
      </Typography>

      <Box sx={{ width: "100%", maxWidth: "93%" }}>{children}</Box>
    </Box>
  </Box>
);
