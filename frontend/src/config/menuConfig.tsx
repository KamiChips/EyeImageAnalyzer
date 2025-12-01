import { Dashboard, Image, LibraryBooks, PhotoSizeSelectLarge, SupervisorAccount } from "@mui/icons-material";
import type { JSX } from "react";

export interface MenuItem{
    label: string;
    path: string;
    icon: JSX.Element;
}

export const menuConfig: Record<string, MenuItem[]> = {
    ADMIN: [
        { label: "Dashboard", path:"/dashboard", icon:<Dashboard />},
        {label: "Expedientes", path:"/records", icon:<LibraryBooks />},
        { label: "Carga de Imágenes", path:"/uploadImage", icon:<Image />},
        { label: "Segmentación", path:"/segmentation", icon: <PhotoSizeSelectLarge />},
        { label: "Accesos de cuentas", path:"/access", icon: <SupervisorAccount />},
    ],
    CLINICO: [
        { label:"Dashboard" , path:"/dashboard", icon: <Dashboard />},
        { label:"Expedientes" , path:"/records", icon: <LibraryBooks />},
        { label: "Carga de Imágenes" , path:"/uploadImage", icon: <Image />},
        { label: "Segmentación" , path:"/segmentation", icon: <PhotoSizeSelectLarge />},
    ],
    INVESTIGADOR: [
        {label: "Dashboard", path:"/dashboard", icon: <Dashboard />},
        {label: "Expedientes", path:"/records", icon: <LibraryBooks />},
        {label: "Carga de Imágenes", path:"/imageManagement", icon: <Image />},
        {label: "Segmentación", path:"/segmentation", icon: <PhotoSizeSelectLarge />},
    ]
}