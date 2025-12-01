import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { login } from "../services/userService";

export const useAuth = () => {
    const auth = useContext(AuthContext);
    
    if (!auth) {
        throw new Error("useAuth debe ser usado dentro de un AuthProvider");
    }

    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    const loginUser = async (email: string, password: string) => {
        setLoading(true);
        setErrorMsg("");
        setSuccessMsg("");

        try {
            const res = await login({ email, password });
            
            // El backend devuelve: { token, user }
            const token = res.data.data.token;
            const user = res.data.data.user;

            // El login del contexto se encarga de decodificar el token y extraer los roles
            auth.login(token, user);
            
            setSuccessMsg("Inicio de sesión exitoso");
            return true;
        } catch (err: any) {
            const message = err.response?.data?.message || "Credenciales incorrectas";
            setErrorMsg(message);
            return false;
        } finally {
            setLoading(false);
        }
    };

    return {
        loginUser,
        loading,
        errorMsg,
        successMsg,
        user: auth.user,
        token: auth.token,
        roles: auth.roles, // Ahora es un array de roles
        isAuthenticated: auth.isAuthenticated,
        logout: auth.logout,
    };
};