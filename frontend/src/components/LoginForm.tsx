import { useState } from "react";
import SnackbarMsg from "./SnackbarMsg";
import InputTextField from "./InputText";
import PasswordField from "./PasswordField";
import ButtonCustom from "./Button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function LoginForm(){
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "error" as "success" | "error" | "warning" | "info",
    });

    const navigate = useNavigate();
    const{ loginUser, loading, errorMsg } = useAuth();


    const handleSubmit = async (e : React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const ok = await loginUser(email, password);
        setSnackbar({...snackbar, open: false});

        if(ok) {
            setSnackbar({
                open: true,
                message: "Inicio de sesión exitoso",
                severity: "success",
            });

            setTimeout(() => {
                const role = localStorage.getItem("role");
                if(role === "ADMIN") navigate("/admin/dashboard");
                else if(role === "CLINICO") navigate("/clinico/home");
                else if(role === "INVESTIGADOR") navigate("/investigacion/home");
                else navigate("/");
            })
        }else{
            setSnackbar({
                open: true,
                message: errorMsg || "Credenciales incorrectas",
                severity: "error",
            });
        }
    };
    return(
        <>
        <div className="bg-white rounded-t-4xl p-10 w-full max-w-md mx-auto">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <InputTextField 
                label="Correo electrónico"
                type="email"
                value={email}
                onChange={(e : React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                />
                <PasswordField 
                label="Contraseña"
                value={password}
                onChange={(e)=> setPassword(e.target.value)}
                />
                <ButtonCustom 
                label={loading ? "Cargando..." : "Iniciar Sesión"}
                type="submit"
                className="h-14"
                disabled={loading}
                />
                
            </form>
        </div>
            <SnackbarMsg 
                open={snackbar.open}
                onClose={() => setSnackbar({...snackbar, open: false})}
                message={snackbar.message}
                severity={snackbar.severity}
            />
        </>
    )
}