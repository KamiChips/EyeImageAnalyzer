import { IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { DrawerHeader } from "./sidebarStyles";
import largeDeepOptics from "../../assets/largeDeepOptics.png";

export const SidebarHeader = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  return (
    <DrawerHeader>
      {open && (
        <img
          src={largeDeepOptics}
          alt="DeepOpticsLogo"
          style={{ width: 120, height: 50, marginLeft: 40, marginTop:5 }}
        />
      )}
      <IconButton onClick={onClose}>
        <ChevronLeftIcon />
      </IconButton>
    </DrawerHeader>
  );
};