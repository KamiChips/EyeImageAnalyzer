import theme from "./theme/theme";
import { ThemeProvider } from "@emotion/react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Páginas
import LogIn from "./pages/LogIn";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import UploadImages from "./pages/UploadImages";

// Rutas protegidas
import PrivateRoute from "./routes/PrivateRoute";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router>
        <Routes>
          {/* Rutas Públicas */}
          <Route path="/" element={<LogIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Rutas Protegidas */}
          <Route 
            path="/dashboard" 
            element={
              <PrivateRoute> 
                <Dashboard />
              </PrivateRoute>
            } 
          />
          
          <Route 
            path="/upload" 
            element={
              <PrivateRoute> 
                <UploadImages /> 
              </PrivateRoute>
            } 
          />

        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App