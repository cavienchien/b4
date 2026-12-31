/* ============================================================================
   TỆP: src/components/Navigation.jsx — THANH ĐIỀU HƯỚNG REACT ROUTER (BUỔI 10)
   - Dùng NavLink để tự động tô sáng trang đang mở (isActive)
   - Thuộc tính end={to === "/"} giúp Trang chủ không bị sáng nhầm ở các URL khác
   ============================================================================ */
import { NavLink } from "react-router-dom";

const DANH_SACH_MUC = [
  ["/", "Trang chủ"],
  ["/create", "Đăng bài"],
  ["/map", "Bản đồ"],
  ["/profile", "Hồ sơ"],
  ["/about", "Giới thiệu"],
];

function Navigation({ onResetProfile }) {
  return (
    <nav className="router-nav" aria-label="Điều hướng chính">
      {DANH_SACH_MUC.map(([to, label]) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          onClick={() => {
            if (to === "/profile") onResetProfile?.();
          }}
          className={({ isActive }) =>
            isActive ? "router-nav-link active" : "router-nav-link"
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

export default Navigation;
