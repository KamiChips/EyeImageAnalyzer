import { createContext, useState, useEffect } from "react";

interface AuthContextType {
  user: any;
  role: string | null;
  isAuthenticated: boolean;
  login: (token: string, userData: any) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({children} : {children: React.ReactNode}){
    const [user, setUser] = useState<any>(null);
    const [role, setRole] = useState<string | null>(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");
        const storedRole = localStorage.getItem("role");

        if(token && storedUser){
            setUser({token,...JSON.parse(storedUser)});
            setRole(storedRole);
        }
    }, []);

    const login = (token:string, userData: any) => {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("role", userData.role);
        setUser({token, ...userData});
        setRole(userData.role);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");
        setUser(null);
        setRole(null);
    };

    const isAuthenticated = !!user;

    return(
        <AuthContext.Provider value={{user, role, isAuthenticated,login,logout}}>
            {children}
        </AuthContext.Provider>
    )
}