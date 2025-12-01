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
        { label: "Carga de Imágenes", path:"/uploadImage", icon:<Image />},
        { label: "Image Segmentation", path:"/segmentation", icon: <PhotoSizeSelectLarge />},
        { label: "Accounts access", path:"/admin/dashboard", icon: <SupervisorAccount />},
    ],
    Clinico: [
        { label:"Dashboard" , path:"/dashboard", icon: <Dashboard />},
        { label:"Records" , path:"/records", icon: <LibraryBooks />},
        { label: "Carga de Imágenes" , path:"/uploadImage", icon: <Image />},
        { label: "Image Segmentation" , path:"/segmentation", icon: <PhotoSizeSelectLarge />},
    ],
    Investigador: [
        {label: "Dashboard", path:"/dashboard", icon: <Dashboard />},
        {label: "Records", path:"/records", icon: <LibraryBooks />},
        {label: "Carga de Imágenes", path:"/imageManagement", icon: <Image />},
        {label: "Image Segmentation", path:"/segmentation", icon: <PhotoSizeSelectLarge />},
    ]
}