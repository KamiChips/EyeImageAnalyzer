import { Box, Button } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";

export const SidebarFooter = ({
  open,
  onLogout,
}: {
  open: boolean;
  onLogout: () => void;
}) => {
 

  return (
    <Box
  sx={{
    p: 2,
    mb: 1,
    display: "flex",
    justifyContent: open ? "flex-start" : "center",
  }}
>
  <Button
    onClick={onLogout}
    fullWidth={open}
    variant="contained"
    sx={{
      boxShadow: 0,
      display: "flex",
      justifyContent: open ? "flex-start" : "center",
      gap: open ? 1 : 0,
      bgcolor: "#ffffff",
      color: "red",
      minWidth: open ? "auto" : 48,   // evita que se estire innecesariamente
    }}
  >
    <LogoutIcon sx={{ color: "red" }} />
    {open && "LogOut"}
  </Button>
</Box>

  );
};