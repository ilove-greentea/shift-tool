import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

import LoginPage from "./pages/LoginPage";
import UserRegisterPage from "./pages/UserRegisterPage";
import CompanyRegisterPage from "./pages/CompanyRegisterPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/UserRegister" element={<UserRegisterPage />} />
        <Route path="/CompanyRegister" element={<CompanyRegisterPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
