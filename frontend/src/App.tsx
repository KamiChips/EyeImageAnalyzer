import theme from "./theme/theme";
import { ThemeProvider } from "@emotion/react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import LogIn from "./pages/LogIn";
import SignUp from "./pages/SignUp";

function App() {

  return (
    <ThemeProvider theme={theme}>
      <Router>
        <Routes>
          <Route path="/" element={<LogIn />}/>
          <Route path="/signup" element={<SignUp />}/>
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App
