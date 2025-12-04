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

      const token = res.data.data.token;
      const user = res.data.data.user; // Aquí el backend dice { active: true }

      auth.login(token, user); // Guardamos en el contexto (para el futuro)

      setSuccessMsg("Inicio de sesión exitoso");

      // --- CAMBIO CLAVE AQUÍ ---
      // En lugar de devolver 'true', devolvemos el usuario completo
      // para que quien llame a esta función pueda ver si está activo YA MISMO.
      return user;
    } catch (err: any) {
      const message = err.response?.data?.message || "Credenciales incorrectas";
      setErrorMsg(message);
      return null; // Devolvemos null si falló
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
