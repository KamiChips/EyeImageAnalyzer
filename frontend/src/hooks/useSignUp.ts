import { useState } from "react";
import { signUpRequest } from "../services/authService";

export const useSignup = () =>{
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");

    const signup = async (data:any) => {
        setLoading(true);
        setErrorMsg("");
        setSuccessMsg("");
    

    try{
        await signUpRequest(data);
        setSuccessMsg("Solicitud de acceso enviada.");
    } catch(error : any)
{
    setErrorMsg(error.response?.data?.message || "Error al registrar");
} finally{
    setLoading(false);
}
    };

    return{signup, loading, errorMsg, successMsg};
}


