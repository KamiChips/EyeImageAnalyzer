import { createContext, useState, useEffect } from "react";

interface User{
    user_id: string;
    name: string;
    lastname: string;
    email: string;
    passwordHash: string;
    active: boolean;
}

interface AuthContextType {
  user: any;
  role: string | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, userData: User) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({children} : {children: React.ReactNode}){
    const [user, setUser] = useState<any>(null);
    const [role, setRole] = useState<string | null>(null);
    const [token, setToken] = useState<string | null>(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");
        const storedRole = localStorage.getItem("role");

        if(token && storedUser && storedRole){
            setUser({token,...JSON.parse(storedUser)});
            setRole(storedRole);
            setToken(storedRole);
        }
    }, []);

    const login = (token:string, userData: any) => {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("role", userData.role);
        setUser({token, ...userData});
        setRole(userData.role);
        setToken(userData.token);

    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");
        setUser(null);
        setRole(null);
        setToken(null);
    };

    const isAuthenticated = !!token;

    return(
        <AuthContext.Provider value={{user, role, token, isAuthenticated,login,logout}}>
            {children}
        </AuthContext.Provider>
    )
}