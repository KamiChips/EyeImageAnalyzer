import theme from "./theme/theme";
import { ThemeProvider } from "@emotion/react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import AdminPage from "./pages/admin/AdminPage";
import RecordsPage from "./pages/RecordsPage";
import Segmentation from "./pages/Segmentation";
import Dashboard from "./pages/Dashboard";
import UploadImages from "./pages/UploadImages";

function App() {

  return (
    <ThemeProvider theme={theme}>
      <Router>
        <Routes>
          <Route path="/segmentation" element={<Segmentation />} />
          <Route path="/" element={<AuthPage />}/>
          <Route path="/access" element={<AdminPage />} />
          <Route path="/records" element={<RecordsPage />}/>
          <Route path="/dashboard" element={<Dashboard />} /> 
          <Route path="/upload-images" element={<UploadImages />} />
        </Routes>
      </Router>
    </ThemeProvider>
  )
}
//borrar dashboard antes de deploy
export default App
