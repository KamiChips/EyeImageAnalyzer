import { useState } from "react";
import InputTextField from "./InputText";
import PasswordField from "./PasswordField";
import ButtonCustom from "./Button";
import Selector from "./Selector";




export default function SignUpForm(){
    const[nombre, setNombre] = useState("");
    const[apellido, setApellido] = useState("");
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault();
    }
    

    return(
        <div className="w-full flex justify-center items-center">
        <div className="bg-white rounded-3xl shadow-2xl p-14 w-full max-w-lg">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <h1 color="#2E66D9" className="text-3xl font-semibold items-center justify-center">Bienvenido</h1>
            <p className="items-center justify-center">Solicitar acceso</p>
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
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            />
            <Selector />
            <ButtonCustom
            label="Registrarse"
            type="submit"
            className="h-14"
            />
        </form>
        </div>
        </div>
    );
}