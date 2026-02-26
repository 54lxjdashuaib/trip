import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import MobileRoutes from "./mobile";
import AdminRoutes from "./admin";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/m" replace />} />
      <Route path="/m/*" element={<MobileRoutes />} />
      <Route path="/admin/*" element={<AdminRoutes />} />
      <Route path="*" element={<Navigate to="/m" replace />} />
    </Routes>
  );
}
