import theme from "./theme/theme";
import { ThemeProvider } from "@emotion/react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import Segmentation from "./pages/Segmentation";


function App() {

  return (
    <ThemeProvider theme={theme}>
      <Router>
        <Routes>
          <Route path="/segmentation" element={<Segmentation />} />
          <Route path="/" element={<AuthPage />}/>
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App
