import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import SearchPage from "../apps/mobile/pages/SearchPage";
import HotelListPage from "../apps/mobile/pages/HotelListPage";
import HotelDetailPage from "../apps/mobile/pages/HotelDetailPage";

export default function MobileRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="search" replace />} />
      <Route path="search" element={<SearchPage />} />
      <Route path="list" element={<HotelListPage />} />
      <Route path="hotel/:id" element={<HotelDetailPage />} />
      <Route path="*" element={<Navigate to="search" replace />} />
    </Routes>
  );
}
