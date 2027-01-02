import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

import LoginPage from "./pages/LoginPage";
import UserRegisterPage from "./pages/UserRegisterPage";
import CompanyRegisterPage from "./pages/CompanyRegisterPage";
import AdminHomePage from "./pages/AdminHomePage";
import EmployeeHomePage from "./pages/EmployeeHomePage";
import ShiftCreatePage from "./pages/ShiftCreatePage";
import ShiftEditPage from "./pages/ShiftEditPage";
import ShiftRequestPage from "./pages/ShiftRequestPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/UserRegister" element={<UserRegisterPage />} />
        <Route path="/CompanyRegister" element={<CompanyRegisterPage />} />
        <Route path="/Home-Admin" element={<AdminHomePage />} />
        <Route path="/Home-Employee" element={<EmployeeHomePage />} />
        <Route path="/shift/create" element={<ShiftCreatePage />} />
        <Route path="/shift/create/:date" element={<ShiftEditPage />} />
        <Route path="/shift/submit" element={<ShiftRequestPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
