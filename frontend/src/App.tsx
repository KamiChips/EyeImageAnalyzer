import theme from "./theme/theme";
import { ThemeProvider } from "@emotion/react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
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
          <Route path="/" element={<AuthPage />}/>
          <Route path="/admin/dashboard" element={<AdminPage />} />
          <Route path="/records" element={<RecordsPage />}/>
          <Route path="/dashboard" element={<Dashboard />}/>
          <Route path="/segmentation" element={<PatientLibraryPage />}/>
          <Route path="/segmentation-editor" element={<SegmentationEditorPage />}/>
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App
