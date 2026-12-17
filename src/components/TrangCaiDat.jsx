/* ============================================================================
   TỆP: src/components/TrangCaiDat.jsx — TRANG CÀI ĐẶT & QUYỀN RIÊNG TƯ
   Mở từ nút ⚙️ Cài đặt trong Trang cá nhân, bao gồm:
   1. Giao diện ứng dụng: Chuyển đổi Nền trắng (Sáng) / Nền đen (Tối)
   2. Trạng thái hoạt động: Bật / Tắt chấm xanh Đang hoạt động
   3. Quyền riêng tư: Tài khoản riêng tư
   4. Quản lý dữ liệu: Khôi phục toàn bộ dữ liệu mẫu ban đầu
   ============================================================================ */

function TrangCaiDat({
  profile,
  theme,
  settings,
  onChangeTheme,
  onUpdateSettings,
  onResetData,
  onBack,
}) {
  return (
    <section className="settings-page">
      <div className="panel-card settings-page-header">
        <button type="button" className="btn-ghost" onClick={onBack}>
          ← Trang cá nhân
        </button>
        <div>
          <h2 className="section-title">⚙️ Cài đặt & quyền riêng tư</h2>
          <p className="section-sub">
            Tài khoản {profile.name} ({profile.handle})
          </p>
        </div>
      </div>

      {/* 1. Chế độ giao diện (Nền trắng / Nền đen) */}
      <div className="panel-card settings-group">
        <h3 className="sub-heading">🎨 Giao diện ứng dụng</h3>
        <p className="settings-desc">
          Chỉ chủ tài khoản mới có thể chuyển đổi nền sáng hoặc tối cho MINI SPACE.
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

      {/* 2. Trạng thái hoạt động */}
      <div className="panel-card settings-group">
        <h3 className="sub-heading">🟢 Trạng thái hoạt động</h3>

        <label className="settings-toggle-row">
          <div>
            <strong>Hiển thị trạng thái hoạt động</strong>
            <p className="settings-desc">
              Cho phép bạn bè và người theo dõi thấy chấm xanh "Đang hoạt động"
              của bạn. Khi tắt, bạn cũng sẽ không thấy trạng thái hoạt động của
              người khác.
            </p>
          </div>
          <input
            type="checkbox"
            className="ig-switch"
            checked={settings.showActivityStatus}
            onChange={(e) =>
              onUpdateSettings({
                ...settings,
                showActivityStatus: e.target.checked,
              })
            }
          />
        </label>
      </div>

      {/* 3. Quyền riêng tư */}
      <div className="panel-card settings-group">
        <h3 className="sub-heading">🔒 Quyền riêng tư</h3>

        <label className="settings-toggle-row">
          <div>
            <strong>Tài khoản riêng tư</strong>
            <p className="settings-desc">
              Chỉ những người là Bạn bè / Người theo dõi được duyệt mới xem được
              Tường kỷ niệm của bạn.
            </p>
          </div>
          <input
            type="checkbox"
            className="ig-switch"
            checked={settings.privateAccount}
            onChange={(e) =>
              onUpdateSettings({
                ...settings,
                privateAccount: e.target.checked,
              })
            }
          />
        </label>
      </div>

      {/* 4. Dữ liệu ứng dụng */}
      <div className="panel-card settings-group">
        <h3 className="sub-heading">🗂️ Quản lý dữ liệu</h3>
        <p className="settings-desc">
          Toàn bộ bài viết, hồ sơ và danh sách theo dõi đang được lưu trực tiếp
          trên bộ nhớ trình duyệt.
        </p>
        <button type="button" className="reset-btn" onClick={onResetData}>
          ↺ Khôi phục toàn bộ dữ liệu mẫu ban đầu
        </button>
      </div>
    </section>
  );
}

export default TrangCaiDat;
