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
        {label: "Expedientes", path:"/expedientes", icon:<LibraryBooks />},
        { label: "Carga de Imágenes", path:"/cargaDeImagen", icon:<Image />},
        { label: "Segmentación", path:"/segmentacion", icon: <PhotoSizeSelectLarge />},
        { label: "Accesos de cuentas", path:"/accesos", icon: <SupervisorAccount />},
    ],
    CLINICO: [
        { label:"Dashboard" , path:"/dashboard", icon: <Dashboard />},
        { label:"Expedientes" , path:"/expedientes", icon: <LibraryBooks />},
        { label: "Carga de Imágenes" , path:"/cargaDeImage", icon: <Image />},
        { label: "Segmentación" , path:"/segmentacion", icon: <PhotoSizeSelectLarge />},
    ],
    INVESTIGADOR: [
        {label: "Dashboard", path:"/", icon: <Dashboard />},
        {label: "Expedientes", path:"/", icon: <LibraryBooks />},
        {label: "Carga de Imágenes", path:"/", icon: <Image />},
        {label: "Segmentación", path:"/", icon: <PhotoSizeSelectLarge />},
    ]
}