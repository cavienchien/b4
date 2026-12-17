// TỆP: src/main.jsx — Điểm khởi chạy ứng dụng React, gắn <App /> vào thẻ #root trong index.html
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // Giao diện màu sắc gốc (Sáng / Tối)
import App from "./App.jsx"; // Component cha điều phối toàn bộ ứng dụng

// Render ứng dụng vào DOM lần đầu (Mount)
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
