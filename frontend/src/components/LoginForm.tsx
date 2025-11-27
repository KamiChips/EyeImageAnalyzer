import { useState } from "react";
import SnackbarMsg from "./SnackbarMsg";
import InputTextField from "./InputText";
import PasswordField from "./PasswordField";
import ButtonCustom from "./Button";
import { loginRequest } from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function LoginForm(){
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "error" as "success" | "error" | "warning" | "info",
    });

    const  navigate = useNavigate();

    const handleSubmit = async (e : React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSnackbar({...snackbar, open: false});


        try{
            const res = await loginRequest(email, password);
            const { token, user} = res.data;

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));
            localStorage.setItem("role", user.role);


            setSnackbar({
                open: true,
                message: "Inicio de sesión exitoso",
                severity: "success",
            });

            setTimeout(() => {
                if(user.role=== "ADMIN") window.location.href= "/admin/dashboard";
                else if(user.role === "CLINICO") window.location.href = "/clinico/home";
                else if(user.role === "INVESTIGADOR") window.location.href = "/investigacion/home";
                else window.location.href = "/";
            },1000);

        }catch{
            setSnackbar({
                open: true,
                message: "Credenciales incorrectas",
                severity: "error",
            });
        }
    };
    return(
        <>
        <div className="bg-white rounded-t-4xl shadow-2xl p-6 w-full max-w-md mx-auto mt-10">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h2 className="text-2xl text-black font-semibold items-center justify-center">Iniciar Sesión</h2>
                <InputTextField 
                label="Correo electrónico"
                type="email"
                value={email}
                onChange={(e : React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                />
                <PasswordField 
                label="Contraseña"
                type="password"
                value={password}
                onChange={(e)=> setPassword(e.target.value)}
                />
                <ButtonCustom 
                label="Iniciar Sesión"
                type="submit"
                />
                
            </form>
            <p className="text-center text-sm text-gray-600 mt-3">
                ¿Aun no tienes cuenta?
                <span
                onClick={() => navigate("/signup")}
                className="ml-1 text-blue-600 font-semibold hover:underline cursor-pointer"
                >
                    Regístrate
                </span>
            </p>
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