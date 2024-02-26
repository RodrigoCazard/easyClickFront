import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "../pages/HomePage/HomePage";
import ProfilePage from "../pages/ProfilePage/ProfilePage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      {/* Ejemplo para agregar más pages */}
      <Route path="/perfil" element={<ProfilePage />} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
