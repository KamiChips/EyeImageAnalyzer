import theme from "./theme/theme";
import { ThemeProvider } from "@emotion/react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import AdminPage from "./pages/admin/AdminPage";
import RecordsPage from "./pages/RecordsPage";
import Segmentation from "./pages/Segmentation";
import PatientLibrary from "./pages/PatientLibrary";

function App() {

  return (
    <ThemeProvider theme={theme}>
      <Router>
        <Routes>
          <Route path="/segmentation" element={<Segmentation />} />
          <Route path="/" element={<AuthPage />}/>
          <Route path="/access" element={<AdminPage />} />
          <Route path="/records" element={<RecordsPage />}/>
          <Route path="/library" element={<PatientLibrary />} />
        </Routes>
      </Router>
    </ThemeProvider>
  )
}
export default App
