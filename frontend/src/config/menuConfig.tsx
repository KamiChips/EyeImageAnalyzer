import { Dashboard, Image, LibraryBooks, PhotoSizeSelectLarge, SupervisorAccount } from "@mui/icons-material";
import type { JSX } from "react";

export interface MenuItem{
    label: string;
    path: string;
    icon: JSX.Element;
}

export const menuConfig: Record<string, MenuItem[]> = {
    Admin: [
        { label: "Dashboard", path:"/dashboard", icon:<Dashboard />},
        {label: "Records", path:"/records", icon:<LibraryBooks />},
        { label: "Segmentation", path:"/segmentation", icon:<Image />},
        { label: "Segmentation Editor", path:"/segmentation-editor", icon: <PhotoSizeSelectLarge />},
        { label: "Accounts access", path:"/admin/dashboard", icon: <SupervisorAccount />},
    ],
    Clínico: [
        { label:"Dashboard" , path:"/dashboard", icon: <Dashboard />},
        { label:"Records" , path:"/records", icon: <LibraryBooks />},
        { label: "Segmentation" , path:"/segmentation", icon: <Image />},
        { label: "Segmentation Editor" , path:"/segmentation-editor", icon: <PhotoSizeSelectLarge />},
    ],
    Investigador: [
        {label: "Dashboard", path:"/dashboard", icon: <Dashboard />},
        {label: "Records", path:"/records", icon: <LibraryBooks />},
        {label: "Segmentation", path:"/segmentation", icon: <Image />},
    ]
}