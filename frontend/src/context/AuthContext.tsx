import { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

interface User {
    user_id: string;
    name: string;
    lastname: string;
    email: string;
    active: boolean;
}

interface DecodedToken {
    userId: string;
    email: string;
    roles: string[];
    exp: number;
    iat: number;
}

interface AuthContextType {
    user: User | null;
    roles: string[];
    token: string | null;
    isAuthenticated: boolean;
    login: (token: string, userData: User) => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [roles, setRoles] = useState<string[]>([]);
    const [token, setToken] = useState<string | null>(null);

    useEffect(() => {
        const storedToken = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");

        if (storedToken && storedUser) {
            try {
                // Decodificar el token para obtener los roles
                const decoded: DecodedToken = jwtDecode(storedToken);
                
                // Verificar si el token no ha expirado
                const currentTime = Date.now() / 1000;
                if (decoded.exp < currentTime) {
                    // Token expirado, limpiar todo
                    logout();
                    return;
                }

                setToken(storedToken);
                setUser(JSON.parse(storedUser));
                setRoles(decoded.roles || []);
            } catch (error) {
                console.error("Error al decodificar el token:", error);
                logout();
            }
        }
    }, []);

    const login = (token: string, userData: User) => {
        try {
            // Decodificar el token para obtener los roles
            const decoded: DecodedToken = jwtDecode(token);

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(userData));

            setToken(token);
            setUser(userData);
            setRoles(decoded.roles || []);
        } catch (error) {
            console.error("Error al procesar el login:", error);
            throw new Error("Token inválido");
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        setRoles([]);
        setToken(null);
    };

    const isAuthenticated = !!token && !!user;

    return (
        <AuthContext.Provider value={{ user, roles, token, isAuthenticated, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}