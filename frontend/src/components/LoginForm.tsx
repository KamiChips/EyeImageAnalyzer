import { useState, useEffect } from "react";
import SnackbarMsg from "./SnackbarMsg";
import InputTextField from "./InputText";
import PasswordField from "./PasswordField";
import ButtonCustom from "./Button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info" as "success" | "error" | "warning" | "info",
  });

  const navigate = useNavigate();
  const { loginUser, loading, errorMsg, successMsg, roles } = useAuth();

  useEffect(() => {
    if (errorMsg) {
      setSnackbar({
        open: true,
        message: errorMsg,
        severity: "error",
      });
    }
    if (successMsg) {
      setSnackbar({
        open: true,
        message: successMsg,
        severity: "success",
      });
    }
  }, [errorMsg, successMsg]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validación básica
    if (!email.trim() || !password.trim()) {
      setSnackbar({
        open: true,
        message: "Por favor completa todos los campos",
        severity: "warning",
      });
      return;
    }

    // 1. Capturamos el usuario que nos devuelve useAuth
    const loggedUser = await loginUser(email, password);
    console.log("1. Intentando hacer login..."); // <--- AGREGA ESTO
    console.log("2. Usuario recibido del backend:", loggedUser); // <--- AGREGA ESTO
    // 2. Verificamos si el login fue exitoso (loggedUser no es null)
    if (loggedUser) {
      // 3. VERIFICACIÓN INMEDIATA DE ESTADO (Aquí arreglamos el bug)
      // Usamos el dato fresco que acaba de llegar del backend.
      if (loggedUser.active === false) {
        // Si no está activo, lo mandamos a la sala de espera DIRECTAMENTE
        navigate("/pending-approval");
        return; // Cortamos la ejecución aquí
      }

      // 4. Si está activo, esperamos un segundo para leer los roles y redirigir
      // (Mantenemos el timeout para dar tiempo a que React actualice el contexto de los roles)
      setTimeout(() => {
        if (roles.includes("Admin")) {
          navigate("/admin/dashboard");
        } else if (roles.includes("Clínico")) {
          navigate("/dashboard");
        } else if (roles.includes("Investigador")) {
          navigate("/dashboard");
        } else {
          // Si no tiene rol específico o es usuario normal
          navigate("/dashboard");
        }
      }, 1000);
    }
  };

  return (
    <>
      <div className="bg-white rounded-t-4xl p-10 w-full max-w-md mx-auto">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <InputTextField
            label="Correo electrónico"
            type="email"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEmail(e.target.value)
            }
          />
          <PasswordField
            label="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <ButtonCustom
            label={loading ? "Cargando..." : "Iniciar Sesión"}
            type="submit"
            className="h-14"
            disabled={loading}
          />
        </form>
      </div>

      <SnackbarMsg
        open={snackbar.open}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        message={snackbar.message}
        severity={snackbar.severity}
      />
    </>
  );
}
