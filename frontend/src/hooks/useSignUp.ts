import { useState } from "react";
import { signup as signupRequest } from "../services/userService";

export const useSignup = () => {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const signup = async (data: {
    nombre: string;
    apellido: string;
    email: string;
    password: string;
  }) => {
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      // Transformar los datos al formato que espera el backend
      const signupData = {
        name: data.nombre,
        lastname: data.apellido,
        email: data.email,
        passwordHash: data.password
      };


      await signupRequest(signupData);
      setSuccessMsg("Request sent successfully.");
      return true;
    } catch (error: any) {
      const message = error.response?.data?.message || "There was an error to send the request";
      setErrorMsg(message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { signup, loading, errorMsg, successMsg };
};