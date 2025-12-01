import { useEffect, useState } from "react";
import InputTextField from "./InputText";
import PasswordField from "./PasswordField";
import ButtonCustom from "./Button";
import { useNavigate } from "react-router-dom";
import { useSignup } from "../hooks/useSignUp";
import SnackbarMsg from "./SnackbarMsg";


export default function SignUpForm(){
    const[nombre, setNombre] = useState("");
    const[apellido, setApellido] = useState("");
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");

    const navigate = useNavigate();
    const{signup, loading, errorMsg, successMsg} = useSignup();

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "info" as "success" | "error" | "warning" | "info",
    });

    useEffect(() => {
        if(errorMsg){
            setSnackbar({
                open: true,
                message: errorMsg,
                severity: "error",
            });
        }
            if(successMsg){
                setSnackbar({
                    open:true,
                    message: successMsg,
                    severity: "success",
                });
                setTimeout(() => navigate("/"), 1500);
            }
        }, [errorMsg, successMsg, navigate]);


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault();

        if(!nombre.trim() || !apellido.trim() || !email.trim() || !password.trim()){
            setSnackbar({
                open: true,
                message: "All fields required",
                severity: "warning",
            });
            return;
        }

        await signup({ nombre, apellido, email, password });
    }
    

    return(
        <>
        <div className="bg-white  p-10 w-full max-w-lg mx-auto">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <InputTextField 
            label="Nombre"
            type="text"
            value={nombre}
            onChange={(e : React.ChangeEvent<HTMLInputElement>) => setNombre(e.target.value)}
            />
            <InputTextField
            label="Apellido"
            type="text"
            value={apellido}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setApellido(e.target.value)}
            />
            <InputTextField 
            label="Correo electrónico"
            type="email"
            value={email}
            onChange={(e : React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            />
            <PasswordField 
            required
            label="Contraseña"
            value={password}
            onChange={(e : React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
            />
            <ButtonCustom
            label={loading? "Registrando..." : "Registrarse"}
            type="submit"
            className="h-14"
            />
        </form>
        </div>

        <SnackbarMsg 
        open={snackbar.open}
        onClose={() => setSnackbar({...snackbar, open:false})}
        message={snackbar.message}
        severity={snackbar.severity}
        /> 
        </>
    );
}