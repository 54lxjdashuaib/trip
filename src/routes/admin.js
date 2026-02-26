import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import LoginPage from "../apps/admin/pages/LoginPage"; // 登录页
import HotelAuditPage from "../apps/admin/pages/HotelAuditPage"; // 审核页
import HotelEditPage from "../apps/admin/pages/HotelEditPage"; // 编辑页（如果有）

export default function AdminRoutes() {
  return (
    <Routes>
      {/* 默认跳登录页 */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      {/* 登录页 */}
      <Route path="/login" element={<LoginPage />} />
      {/* 审核页（管理员） */}
      <Route path="/audit" element={<HotelAuditPage />} />
      {/* 编辑页（商户） */}
      <Route path="/edit" element={<HotelEditPage />} />
      {/* 其他路径都跳登录页 */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}