// TỆP: src/main.jsx — Điểm khởi chạy ứng dụng React, bọc <BrowserRouter> (Buổi 10)
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css"; // Giao diện màu sắc gốc (Sáng / Tối)
import App from "./App.jsx"; // Component cha điều phối toàn bộ ứng dụng

// Render ứng dụng vào DOM lần đầu (Mount) với React Router SPA
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
);
