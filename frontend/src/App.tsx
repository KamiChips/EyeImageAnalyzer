import theme from "./theme/theme";
import { ThemeProvider } from "@emotion/react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import AdminPage from "./pages/admin/AdminPage";
import RecordsPage from "./pages/RecordsPage";

function App() {

  return (
    <ThemeProvider theme={theme}>
      <Router>
        <Routes>
          <Route path="/" element={<AuthPage />}/>
          <Route path="/access" element={<AdminPage />} />
          <Route path="/records" element={<RecordsPage />}/>
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App
