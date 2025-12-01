import { useState } from "react";
import { Box, Tabs, Tab, Typography } from "@mui/material";
import LoginForm from "./LoginForm";
import SignUpForm from "./SignUpForm";

export default function AuthTabs() {
  const [isLogin, setIsLogin] = useState(true);

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setIsLogin(newValue === 0);
  };

  return (
    <Box sx={{ width: "100%", maxWidth: 480 }}>
      <Box sx={{ mb: 3, textAlign: "center" }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 700, color: "#2E66D9", mb: 1 }}
        >
          Bienvenido
        </Typography>
        <Typography variant="body2" sx={{ color: "#666" }}>
          {isLogin ? "Inicia sesión en tu cuenta" : "Pedir acceso"}
        </Typography>
      </Box>

      <Tabs
        value={isLogin ? 0 : 1}
        onChange={handleTabChange}
        centered
        sx={{ mb: 0 }}
      >
        <Tab label="Iniciar sesión" />
        <Tab label="Registrarse" />
      </Tabs>
      {isLogin ? <LoginForm /> : <SignUpForm />}
    </Box>
  );
}
