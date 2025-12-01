import { useState } from "react";
import { signup as signupRequest } from "../services/userService"; // usar el servicio real

export const useSignup = () => {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const signup = async (data: any) => {
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try{
        await signupRequest(data);
        setSuccessMsg("Access request sent.");
        return true;
    }catch(error:any){
        setErrorMsg(error.response?.data?.message || "There was an error sending the request.");
        return false;
    }finally{
        setLoading(false);
    }
  };

  return { signup, loading, errorMsg, successMsg };
};
