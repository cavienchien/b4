/* ============================================================================
   TỆP: src/components/TrangCaiDat.jsx — TRANG CÀI ĐẶT TỐI GIẢN
   Chỉ giữ 2 chức năng cốt lõi:
   1. Chuyển đổi giao diện Nền trắng (ban ngày) / Nền đen (ban đêm lên đèn)
   2. Khôi phục toàn bộ dữ liệu mẫu ban đầu
   ============================================================================ */

function TrangCaiDat({ profile, theme, onChangeTheme, onResetData, onBack }) {
  return (
    <section className="settings-page">
      <div className="panel-card settings-page-header">
        <button type="button" className="btn-ghost" onClick={onBack}>
          ← Trang cá nhân
        </button>
        <div>
          <h2 className="section-title">⚙️ Cài đặt</h2>
          <p className="section-sub">
            Tài khoản {profile.name} ({profile.handle})
          </p>
        </div>
      </div>

      {/* 1. Chế độ giao diện (Nền trắng / Nền đen) */}
      <div className="panel-card settings-group">
        <h3 className="sub-heading">🎨 Giao diện ứng dụng</h3>
        <p className="settings-desc">
          Chuyển đổi giữa nền sáng (vườn hoa ban ngày) và nền tối (ngôi nhà lên
          đèn ban đêm).
        </p>
        <div className="theme-choice-grid">
          <button
            type="button"
            className={`theme-choice-btn ${
              theme === "light" ? "selected" : ""
            }`}
            onClick={() => onChangeTheme("light")}
          >
            <span className="theme-swatch light" />
            <div>
              <strong>☀️ Nền trắng</strong>
              <small>Sáng rõ, dễ nhìn ban ngày</small>
            </div>
          </button>

          <button
            type="button"
            className={`theme-choice-btn ${theme === "dark" ? "selected" : ""}`}
            onClick={() => onChangeTheme("dark")}
          >
            <span className="theme-swatch dark" />
            <div>
              <strong>🌙 Nền đen</strong>
              <small>Dịu mắt khi dùng ban đêm</small>
            </div>
          </button>
        </div>
      </div>

      {/* 2. Quản lý dữ liệu */}
      <div className="panel-card settings-group">
        <h3 className="sub-heading">🗂️ Quản lý dữ liệu</h3>
        <p className="settings-desc">
          Toàn bộ bài viết, hồ sơ và danh sách theo dõi đang được lưu trên bộ
          nhớ trình duyệt.
        </p>
        <button type="button" className="reset-btn" onClick={onResetData}>
          ↺ Khôi phục toàn bộ dữ liệu mẫu ban đầu
        </button>
      </div>
    </section>
  );
}

export default TrangCaiDat;
