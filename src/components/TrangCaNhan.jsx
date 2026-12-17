/* ============================================================================
   TỆP: src/components/TrangCaNhan.jsx — TRANG CÁ NHÂN & TƯỜNG KỶ NIỆM
   Gồm 2 phần gọn gàng:
   - [PHẦN 1] Khung đầu hồ sơ: Đổi ảnh đại diện, Sửa hồ sơ (tên + trạng thái), nút ⚙️ Cài đặt
   - [PHẦN 2] 2 mục chuyển đổi: Tường kỷ niệm (tải ảnh, phóng to, xóa) & Bài viết đã lưu
   ============================================================================ */
import { useState } from "react";

function TrangCaNhan({
  profile,
  savedPosts,
  viewingFriend = null,
  friendPosts = [],
  profileSubTab = "wall",
  onChangeProfileSubTab,
  onBackToMyProfile,
  onOpenSettings,
  onUpdateProfile,
  onToggleSavePost,
}) {
  // State cục bộ phục vụ sửa hồ sơ, tải ảnh tường và phóng to ảnh
  const [dangSuaHoSo, setDangSuaHoSo] = useState(false);
  const [oTenHienThi, setOTenHienThi] = useState(profile.name);
  const [oTrangThai, setOTrangThai] = useState(profile.statusBubble);

  const [mucNoiBo, setMucNoiBo] = useState("wall");
  const mucDangXem = onChangeProfileSubTab ? profileSubTab : mucNoiBo;
  const datMucDangXem = onChangeProfileSubTab || setMucNoiBo;

  const [chuThichAnhTuong, setChuThichAnhTuong] = useState("");
  const [anhPhongTo, setAnhPhongTo] = useState(null);

  // Mở biểu mẫu sửa hồ sơ và nạp sẵn dữ liệu hiện tại
  function xuLyBatDauSua() {
    setOTenHienThi(profile.name);
    setOTrangThai(profile.statusBubble);
    setDangSuaHoSo(true);
  }

  // Lưu tên hiển thị & bong bóng trạng thái lên App.jsx
  function xuLyLuuHoSo(e) {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name: oTenHienThi.trim() || profile.name,
      statusBubble: oTrangThai.trim() || "Xin chào, mình ở đây nè!",
    });
    setDangSuaHoSo(false);
  }

  // Đổi ảnh đại diện từ máy -> đồng bộ tức thì toàn ứng dụng qua onUpdateProfile
  function xuLyDoiAnhDaiDien(e) {
    const tep = e.target.files?.[0];
    if (!tep) return;
    const boDoc = new FileReader();
    boDoc.onload = () => {
      onUpdateProfile({
        ...profile,
        avatarImage: boDoc.result,
      });
    };
    boDoc.readAsDataURL(tep);
    e.target.value = "";
  }

  // Tải ảnh mới lên Tường kỷ niệm (Immutable: tạo mảng mới [anhMoi, ...cũ])
  function xuLyTaiAnhLenTuong(e) {
    const tep = e.target.files?.[0];
    if (!tep) return;

    const boDoc = new FileReader();
    boDoc.onload = () => {
      const soLuong = profile.wallPhotos.length;
      const gocXoay = [-4, 3, -2, 4, -3, 2];
      const homNay = new Date();
      const ngayThang = `${String(homNay.getDate()).padStart(2, "0")}/${String(
        homNay.getMonth() + 1
      ).padStart(2, "0")}`;

      const anhMoi = {
        id: `wall-${Date.now()}`,
        caption: chuThichAnhTuong.trim() || "Khoảnh khắc mới",
        date: ngayThang,
        rotate: gocXoay[soLuong % gocXoay.length],
        borderType: soLuong % 2 === 0 ? "neon" : "white",
        bg: "linear-gradient(135deg, #312e81, #ec4899)",
        emoji: "📸",
        image: boDoc.result,
      };

      onUpdateProfile({
        ...profile,
        wallPhotos: [anhMoi, ...profile.wallPhotos],
      });
      setChuThichAnhTuong("");
    };
    boDoc.readAsDataURL(tep);
    e.target.value = "";
  }

  // Xóa 1 ảnh khỏi Tường kỷ niệm bằng .filter() (Immutable)
  function xuLyXoaAnhTuong(maAnh) {
    const danhSachCapNhat = profile.wallPhotos.filter((p) => p.id !== maAnh);
    onUpdateProfile({ ...profile, wallPhotos: danhSachCapNhat });
  }

  // Chế độ xem trang cá nhân của một người dùng khác (mở từ Thanh tìm kiếm)
  if (viewingFriend) {
    return (
      <section className="yope-space">
        {/* Khung thông tin người dùng đang xem */}
        <div className="cosmic-hero">
          <div className="cosmic-planet planet-one" />
          <div className="cosmic-planet planet-two" />

          {/* Nút quay lại trang cá nhân của mình */}
          <div className="hero-top-actions">
            <button
              type="button"
              className="btn-ghost hero-edit-btn"
              onClick={onBackToMyProfile}
            >
              ← Trang cá nhân của bạn
            </button>
          </div>

          {/* Ảnh đại diện và dòng trạng thái của người này */}
          <div className="hero-avatar-wrap">
            <div
              className="yope-main-avatar"
              style={{ background: viewingFriend.avatarBg }}
            >
              <span>{viewingFriend.avatarText}</span>
            </div>
            <div className="status-speech-bubble">{viewingFriend.status}</div>
          </div>

          {/* Tên hiển thị và tên tài khoản (@handle) */}
          <div className="neon-name-tag">{viewingFriend.name}</div>
          <p className="yope-handle">{viewingFriend.handle}</p>
        </div>

        {/* Danh sách các bài viết của người này */}
        <div className="panel-card saved-posts-box">
          <h3 className="sub-heading">
            📝 Bài viết của {viewingFriend.name} ({friendPosts.length})
          </h3>
          {friendPosts.length === 0 ? (
            <p className="empty-saved-text">
              {viewingFriend.name} chưa đăng bài viết nào.
            </p>
          ) : (
            <div className="saved-posts-list">
              {friendPosts.map((post) => (
                <div key={post.id} className="saved-post-item">
                  {post.image && (
                    <img
                      src={post.image}
                      alt={post.content}
                      className="saved-post-thumb"
                    />
                  )}
                  <div className="saved-post-info">
                    <strong>
                      {post.author} <span>· {post.time}</span>
                    </strong>
                    <p>{post.content}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="yope-space">
      {/* 1. KHUNG ĐẦU HỒ SƠ CÁ NHÂN */}
      <div className="cosmic-hero">
        {/* Hai hình tròn trang trí nền khung hồ sơ */}
        <div className="cosmic-planet planet-one" />
        <div className="cosmic-planet planet-two" />

        {/* Hàng nút góc phải trên: Sửa hồ sơ & Mở trang Cài đặt */}
        <div className="hero-top-actions">
          <span />
          <div className="hero-right-btns">
            <button
              type="button"
              className="btn-ghost hero-edit-btn"
              onClick={() =>
                dangSuaHoSo ? setDangSuaHoSo(false) : xuLyBatDauSua()
              }
            >
              {dangSuaHoSo ? "Đóng sửa" : "✏️ Sửa hồ sơ"}
            </button>

            <button
              type="button"
              className="btn-ghost hero-edit-btn"
              onClick={onOpenSettings}
            >
              ⚙️ Cài đặt
            </button>
          </div>
        </div>

        {/* Ảnh đại diện chính + nút máy ảnh đổi avatar + bong bóng trạng thái */}
        <div className="hero-avatar-wrap">
          <div
            className="yope-main-avatar"
            style={{ background: profile.avatarBg }}
          >
            {profile.avatarImage ? (
              <img src={profile.avatarImage} alt={profile.name} />
            ) : (
              <span>{profile.avatarEmoji || profile.avatarText}</span>
            )}
          </div>

          {/* Bấm biểu tượng máy ảnh để chọn ảnh đại diện mới từ máy tính */}
          <label
            className="avatar-upload-badge"
            title="Đổi ảnh đại diện từ máy tính"
          >
            📷
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={xuLyDoiAnhDaiDien}
            />
          </label>

          {/* Bong bóng dòng trạng thái cạnh ảnh đại diện */}
          <div className="status-speech-bubble">{profile.statusBubble}</div>
        </div>

        {/* Tên hiển thị và tên tài khoản (@handle) */}
        <div className="neon-name-tag">{profile.name}</div>
        <p className="yope-handle">{profile.handle}</p>

        {/* Biểu mẫu sửa Tên & Bong bóng trạng thái (chỉ hiện khi dangSuaHoSo = true) */}
        {dangSuaHoSo && (
          <form className="yope-edit-form" onSubmit={xuLyLuuHoSo}>
            <div className="edit-field">
              <label>Tên hiển thị</label>
              <input
                type="text"
                value={oTenHienThi}
                onChange={(e) => setOTenHienThi(e.target.value)}
              />
            </div>
            <div className="edit-field">
              <label>Bong bóng trạng thái</label>
              <input
                type="text"
                value={oTrangThai}
                onChange={(e) => setOTrangThai(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-primary">
              Lưu thay đổi
            </button>
          </form>
        )}
      </div>

      {/* 2. THANH CHUYỂN MỤC: TƯỜNG KỶ NIỆM <-> BÀI VIẾT ĐÃ LƯU */}
      <div className="profile-sub-tabs">
        <button
          type="button"
          className={`sub-tab-btn ${mucDangXem === "wall" ? "active" : ""}`}
          onClick={() => datMucDangXem("wall")}
        >
          🖼️ Tường kỷ niệm của tôi
        </button>
        <button
          type="button"
          className={`sub-tab-btn ${mucDangXem === "saved" ? "active" : ""}`}
          onClick={() => datMucDangXem("saved")}
        >
          🔖 Bài viết đã lưu ({savedPosts.length})
        </button>
      </div>

      {/* 3. HIỂN THỊ NỘI DUNG THEO MỤC ĐANG CHỌN (wall hoặc saved) */}
      {mucDangXem === "wall" ? (
        /* 3A. TƯỜNG HỒ SƠ (TƯỜNG KỶ NIỆM) */
        <div className="my-wall-section">
          {/* Tiêu đề & số lượng ảnh kỷ niệm */}
          <div className="wall-header-row">
            <h2 className="wall-art-title">TƯỜNG KỶ NIỆM</h2>
            <span className="wall-count-pill">
              {profile.wallPhotos.length} kỷ niệm
            </span>
          </div>

          {/* Thanh nhập chú thích + nút chọn ảnh từ máy tải lên tường */}
          <div className="wall-upload-bar">
            <input
              type="text"
              placeholder="Nhập chú thích ngắn trước khi tải ảnh..."
              value={chuThichAnhTuong}
              onChange={(e) => setChuThichAnhTuong(e.target.value)}
            />
            <label className="wall-upload-btn">
              + Tải ảnh lên tường
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={xuLyTaiAnhLenTuong}
              />
            </label>
          </div>

          {/* Lưới ảnh kỷ niệm: duyệt từng ảnh trong profile.wallPhotos */}
          <div className="scrapbook-grid">
            {profile.wallPhotos.map((anh) => (
              <div
                key={anh.id}
                className={`scrapbook-card ${
                  anh.borderType === "neon" ? "border-neon" : "border-white"
                }`}
                style={{ transform: `rotate(${anh.rotate}deg)` }}
              >
                {/* Bấm vào khung ảnh để mở chế độ phóng to */}
                <div
                  className="scrapbook-media"
                  onClick={() => setAnhPhongTo(anh)}
                  title="Bấm để phóng to ảnh"
                >
                  {anh.image ? (
                    <img src={anh.image} alt={anh.caption} />
                  ) : (
                    <div
                      className="scrapbook-placeholder"
                      style={{ background: anh.bg }}
                    >
                      <span>{anh.emoji || "✨"}</span>
                    </div>
                  )}
                </div>

                {/* Chú thích, ngày đăng và nút xóa ảnh */}
                <div className="scrapbook-meta">
                  <div>
                    <strong>{anh.caption}</strong>
                    <span className="wall-date"> · {anh.date}</span>
                  </div>
                  <div className="wall-card-tools">
                    <button
                      type="button"
                      className="wall-tool-btn"
                      title="Xóa ảnh này"
                      onClick={() => xuLyXoaAnhTuong(anh.id)}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* 3B. BỘ SƯU TẬP BÀI VIẾT ĐÃ LƯU */
        <div className="panel-card saved-posts-box">
          <h3 className="sub-heading">🔖 Bộ sưu tập bài viết đã lưu</h3>
          {savedPosts.length === 0 ? (
            <p className="empty-saved-text">
              Chưa có bài viết nào được lưu. Hãy bấm nút <strong>🔖 Lưu</strong>{" "}
              ở Trang chủ để lưu lại những bài hay nhé!
            </p>
          ) : (
            /* Duyệt từng bài viết đã lưu và cung cấp nút Bỏ lưu */
            <div className="saved-posts-list">
              {savedPosts.map((post) => (
                <div key={post.id} className="saved-post-item">
                  {post.image && (
                    <img
                      src={post.image}
                      alt={post.content}
                      className="saved-post-thumb"
                    />
                  )}
                  <div className="saved-post-info">
                    <strong>
                      {post.author} <span>· {post.time}</span>
                    </strong>
                    <p>{post.content}</p>
                  </div>
                  <button
                    type="button"
                    className="btn-mini"
                    onClick={() => onToggleSavePost(post.id)}
                  >
                    Bỏ lưu
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 4. KHUNG PHÓNG TO ẢNH (chỉ hiện khi người dùng bấm vào 1 ảnh trên Tường kỷ niệm) */}
      {anhPhongTo && (
        <div
          className="lightbox-overlay"
          onClick={() => setAnhPhongTo(null)}
        >
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Nút đóng ảnh phóng to */}
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setAnhPhongTo(null)}
            >
              ✕
            </button>
            {anhPhongTo.image ? (
              <img src={anhPhongTo.image} alt={anhPhongTo.caption} />
            ) : (
              <div
                className="lightbox-fallback"
                style={{ background: anhPhongTo.bg }}
              >
                {anhPhongTo.emoji}
              </div>
            )}
            {/* Chú thích và ngày chụp bên dưới ảnh phóng to */}
            <div className="lightbox-caption">
              <strong>{anhPhongTo.caption}</strong>
              <span>{anhPhongTo.date}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default TrangCaNhan;
