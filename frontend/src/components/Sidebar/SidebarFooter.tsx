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
    <Box sx={{ p: 2, mb: 1 }}>
      <Button
        onClick={onLogout}
        fullWidth={open}
        variant="contained"
        color="error"
        sx={{
          display: "flex",
          justifyContent: open ? "flex-start" : "center",
          gap: open ? 1 : 0,
        }}
      >
        <LogoutIcon />
        {open && "Logout"}
      </Button>
    </Box>
  );
};