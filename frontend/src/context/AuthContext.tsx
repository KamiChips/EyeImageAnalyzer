import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext<any>(null);

export function AuthProvider({children} : {children: React.ReactNode}){
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");

        if(token && storedUser){
            setUser({token,...JSON.parse(storedUser)});
        }
    }, []);

    const login = (token:string, userData: any) => {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("role", userData.role);
        setUser({token, ...userData});
    };

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return(
        <AuthContext.Provider value={{user,login,logout}}>
            {children}
        </AuthContext.Provider>
    )
}