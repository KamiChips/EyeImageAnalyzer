import theme from "./theme/theme";
import { ThemeProvider } from "@emotion/react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./routes/PrivateRoute";
import AuthPage from "./pages/AuthPage";
import AdminPage from "./pages/admin/AdminPage";
import RecordsPage from "./pages/RecordsPage";
import Dashboard from "./pages/Dashboard";
import PatientLibraryPage from "./pages/SegmentatiosPage";
import SegmentationEditorPage from "./pages/SegmentationEditorPage";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router>
        <Routes>
          <Route path="/" element={<AuthPage />} />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={["Admin"]}>
                <AdminPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/records"
            element={
              <ProtectedRoute allowedRoles={["Admin", "Clínico", "Investigador"]}>
                <RecordsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute allowedRoles={["Admin", "Clínico", "Investigador"]}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/segmentation"
            element={
              <ProtectedRoute allowedRoles={["Admin", "Clínico", "Investigador"]}>
                <PatientLibraryPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/segmentation-editor"
            element={
              <ProtectedRoute allowedRoles={["Admin", "Clínico"]}>
                <SegmentationEditorPage />
              </ProtectedRoute>
            }
          />

          <Route path="/unauthorized" element={<h1>Acceso no autorizado</h1>} />
          <Route path="/pending-approval" element={<h1>Tu cuenta está pendiente de aprobación</h1>} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
