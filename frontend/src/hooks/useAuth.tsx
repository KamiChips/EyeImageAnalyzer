import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { loginRequest } from "../services/authService";

export const useAuth = () => {
  const auth = useContext(AuthContext)!;
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const loginUser = async (email: string, password: string) => {
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const res = await loginRequest(email, password);
      auth.login(res.token, res.user);
      setSuccessMsg("Inicio de sesión exitoso");
      return true;
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || "Credenciales incorrectas");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { loginUser, loading, errorMsg, successMsg,
    user: auth.user,
    toke: auth.token,
    role: auth.role,
    isAuthenticated: auth.isAuthenticated,
    logout: auth.logout

   };
};
