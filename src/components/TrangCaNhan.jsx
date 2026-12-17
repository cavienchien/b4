/* ============================================================================
   TỆP: src/components/TrangCaNhan.jsx — TRANG CÁ NHÂN CỦA NGƯỜI DÙNG
   Gồm 3 phần chính:
   - [PHẦN 1] Khung đầu hồ sơ: Trạng thái hoạt động, nút Sửa hồ sơ, nút Cài đặt,
              đổi ảnh đại diện từ máy, thống kê Đang theo dõi / Người theo dõi / Bạn bè
   - [PHẦN 2] Tự bạch cá nhân & Lưới sở thích (+ Thêm sở thích)
   - [PHẦN 3] Chuyển mục giữa Tường kỷ niệm (tải ảnh, phóng to, nhãn dán, xóa)
              và Bài viết đã lưu
   ============================================================================ */
import { useState } from "react";

const MAU_NEN_SO_THICH = [
  "linear-gradient(135deg, #ec4899, #8b5cf6)",
  "linear-gradient(135deg, #06b6d4, #2563eb)",
  "linear-gradient(135deg, #f59e0b, #ef4444)",
  "linear-gradient(135deg, #10b981, #0ea5e9)",
];

const NHAN_DAN_TUONG = ["", "✨", "🦋", "🎀", "💖", "🔥"];

function TrangCaNhan({
  profile,
  friends,
  followingIds,
  savedPosts,
  viewingFriend = null,
  friendPosts = [],
  profileSubTab = "wall",
  onChangeProfileSubTab,
  onBackToMyProfile,
  showActivityStatus,
  onToggleFollow,
  onOpenSettings,
  onUpdateProfile,
  onToggleSavePost,
}) {
  const [dangSuaHoSo, setDangSuaHoSo] = useState(false);
  const [oTenHienThi, setOTenHienThi] = useState(profile.name);
  const [oTrangThai, setOTrangThai] = useState(profile.statusBubble);
  const [oTuBach, setOTuBach] = useState(profile.bios.join("\n"));

  const [moThemSoThich, setMoThemSoThich] = useState(false);
  const [tenSoThich, setTenSoThich] = useState("");
  const [bieuTuongSoThich, setBieuTuongSoThich] = useState("⭐");

  const [mucNoiBo, setMucNoiBo] = useState("wall");
  const mucDangXem = onChangeProfileSubTab ? profileSubTab : mucNoiBo;
  const datMucDangXem = onChangeProfileSubTab || setMucNoiBo;
  const [chuThichAnhTuong, setChuThichAnhTuong] = useState("");
  const [anhPhongTo, setAnhPhongTo] = useState(null);

  // Hộp thoại danh sách Đang theo dõi / Người theo dõi / Bạn bè
  const [mucHopKetNoi, setMucHopKetNoi] = useState(null);

  const danhSachDangTheoDoi = friends.filter((f) =>
    followingIds.includes(f.id)
  );
  const danhSachNguoiTheoDoi = friends.filter((f) => f.followsMe);
  const danhSachBanBe = friends.filter(
    (f) => f.followsMe && followingIds.includes(f.id)
  );

  function layNhanTheoDoi(nguoiDung) {
    const minhDangTheoDoi = followingIds.includes(nguoiDung.id);
    if (minhDangTheoDoi && nguoiDung.followsMe) return "🤝 Bạn bè";
    if (minhDangTheoDoi) return "✓ Đang theo dõi";
    if (nguoiDung.followsMe) return "Theo dõi lại";
    return "+ Theo dõi";
  }

  function xuLyBatDauSua() {
    setOTenHienThi(profile.name);
    setOTrangThai(profile.statusBubble);
    setOTuBach(profile.bios.join("\n"));
    setDangSuaHoSo(true);
  }

  function xuLyLuuHoSo(e) {
    e.preventDefault();
    const danhSachTuBach = oTuBach
      .split("\n")
      .map((dong) => dong.trim())
      .filter(Boolean);

    onUpdateProfile({
      ...profile,
      name: oTenHienThi.trim() || profile.name,
      statusBubble: oTrangThai.trim() || "Xin chào, mình ở đây nè!",
      bios: danhSachTuBach.length > 0 ? danhSachTuBach : profile.bios,
    });
    setDangSuaHoSo(false);
  }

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

  function xuLyThemSoThich(e) {
    e.preventDefault();
    if (!tenSoThich.trim()) return;

    const mauNen =
      MAU_NEN_SO_THICH[profile.interests.length % MAU_NEN_SO_THICH.length];
    const mucMoi = {
      id: `int-${Date.now()}`,
      name: tenSoThich.trim(),
      emoji: bieuTuongSoThich.trim() || "⭐",
      bg: mauNen,
    };

    onUpdateProfile({
      ...profile,
      interests: [...profile.interests, mucMoi],
    });
    setTenSoThich("");
    setBieuTuongSoThich("⭐");
    setMoThemSoThich(false);
  }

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
        sticker: "✨",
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

  function xuLyDoiNhanDan(maAnh) {
    const danhSachCapNhat = profile.wallPhotos.map((anh) => {
      if (anh.id !== maAnh) return anh;
      const viTri = NHAN_DAN_TUONG.indexOf(anh.sticker || "");
      const nhanDanKe = NHAN_DAN_TUONG[(viTri + 1) % NHAN_DAN_TUONG.length];
      return { ...anh, sticker: nhanDanKe };
    });
    onUpdateProfile({ ...profile, wallPhotos: danhSachCapNhat });
  }

  function xuLyXoaAnhTuong(maAnh) {
    const danhSachCapNhat = profile.wallPhotos.filter((p) => p.id !== maAnh);
    onUpdateProfile({ ...profile, wallPhotos: danhSachCapNhat });
  }

  const danhSachHopKetNoi =
    mucHopKetNoi === "following"
      ? danhSachDangTheoDoi
      : mucHopKetNoi === "followers"
      ? danhSachNguoiTheoDoi
      : danhSachBanBe;

  // Nếu đang xem trang cá nhân của một người bạn (từ Tin 24h hoặc Tìm kiếm)
  if (viewingFriend) {
    const dangTheoDoiBan = followingIds.includes(viewingFriend.id);
    return (
      <section className="yope-space">
        <div className="cosmic-hero">
          <div className="cosmic-planet planet-one" />
          <div className="cosmic-planet planet-two" />

          <div className="hero-top-actions">
            <button
              type="button"
              className="btn-ghost hero-edit-btn"
              onClick={onBackToMyProfile}
            >
              ← Trang cá nhân của bạn
            </button>

            <button
              type="button"
              className={`btn-ghost hero-edit-btn ${
                dangTheoDoiBan ? "" : "follow-accent-btn"
              }`}
              onClick={() => onToggleFollow(viewingFriend.id)}
            >
              {layNhanTheoDoi(viewingFriend)}
            </button>
          </div>

          <div className="hero-avatar-wrap">
            <div
              className="yope-main-avatar"
              style={{ background: viewingFriend.avatarBg }}
            >
              <span>{viewingFriend.avatarText}</span>
            </div>
            {showActivityStatus && viewingFriend.online && (
              <span className="hero-online-dot" />
            )}
            <div className="status-speech-bubble">{viewingFriend.status}</div>
          </div>

          <div className="neon-name-tag">{viewingFriend.name}</div>
          <p className="yope-handle">{viewingFriend.handle}</p>
        </div>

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
        <div className="cosmic-planet planet-one" />
        <div className="cosmic-planet planet-two" />

        <div className="hero-top-actions">
          <span
            className={`activity-status-pill ${
              showActivityStatus ? "online" : "offline"
            }`}
          >
            <span className="status-led" />
            {showActivityStatus ? "Đang hoạt động" : "Đã tắt trạng thái"}
          </span>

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

          {showActivityStatus && <span className="hero-online-dot" />}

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

          <div className="status-speech-bubble">{profile.statusBubble}</div>
        </div>

        <div className="neon-name-tag">{profile.name}</div>
        <p className="yope-handle">{profile.handle}</p>

        {/* Thanh thống kê Theo dõi & Bạn bè */}
        <div className="hero-stats-bar tiktok-stats">
          <button
            type="button"
            className="hero-stat-btn"
            onClick={() => setMucHopKetNoi("following")}
          >
            <strong>{danhSachDangTheoDoi.length}</strong>
            <span>Đang theo dõi</span>
          </button>
          <button
            type="button"
            className="hero-stat-btn"
            onClick={() => setMucHopKetNoi("followers")}
          >
            <strong>{danhSachNguoiTheoDoi.length}</strong>
            <span>Người theo dõi</span>
          </button>
          <button
            type="button"
            className="hero-stat-btn"
            onClick={() => setMucHopKetNoi("friends")}
          >
            <strong>{danhSachBanBe.length}</strong>
            <span>Bạn bè</span>
          </button>
        </div>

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
            <div className="edit-field">
              <label>Danh sách tự bạch (mỗi dòng 1 câu)</label>
              <textarea
                rows={3}
                value={oTuBach}
                onChange={(e) => setOTuBach(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-primary">
              Lưu thay đổi
            </button>
          </form>
        )}
      </div>

      {/* 2. PHẦN TỰ BẠCH & SỞ THÍCH */}
      <div className="bio-interest-grid">
        <div className="panel-card yope-bio-box">
          <h3 className="sub-heading">💭 Tự bạch của mình</h3>
          <ul className="bio-list">
            {profile.bios.map((dong, index) => (
              <li key={index} className="bio-chip">
                ✦ {dong}
              </li>
            ))}
          </ul>
        </div>

        <div className="panel-card yope-interest-box">
          <h3 className="sub-heading">💖 Sở thích & Thần tượng</h3>
          <div className="interest-circles-grid">
            {profile.interests.map((muc) => (
              <div key={muc.id} className="interest-item">
                <div
                  className="interest-avatar"
                  style={{ background: muc.bg }}
                >
                  {muc.emoji}
                </div>
                <span>{muc.name}</span>
              </div>
            ))}

            <button
              type="button"
              className="interest-item add-interest-trigger"
              onClick={() => setMoThemSoThich((truoc) => !truoc)}
            >
              <div className="interest-avatar add-circle">+</div>
              <span>Thêm sở thích</span>
            </button>
          </div>

          {moThemSoThich && (
            <form className="add-interest-form" onSubmit={xuLyThemSoThich}>
              <input
                type="text"
                className="emoji-input"
                maxLength={2}
                value={bieuTuongSoThich}
                onChange={(e) => setBieuTuongSoThich(e.target.value)}
                title="Biểu tượng"
              />
              <input
                type="text"
                placeholder="Tên sở thích / thần tượng..."
                value={tenSoThich}
                onChange={(e) => setTenSoThich(e.target.value)}
              />
              <button type="submit" className="btn-mini">
                Thêm
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Thanh chuyển mục: Tường kỷ niệm / Bài viết đã lưu */}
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

      {/* 3A. TƯỜNG KỶ NIỆM */}
      {mucDangXem === "wall" ? (
        <div className="my-wall-section">
          <div className="wall-top-strip">
            <div className="wall-privacy-strip">🔒 khu vực chỉ bạn bè thấy</div>
          </div>

          <div className="wall-header-row">
            <h2 className="wall-art-title">TƯỜNG KỶ NIỆM</h2>
            <span className="wall-count-pill">
              {profile.wallPhotos.length} kỷ niệm
            </span>
          </div>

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

          <div className="scrapbook-grid">
            {profile.wallPhotos.map((anh) => (
              <div
                key={anh.id}
                className={`scrapbook-card ${
                  anh.borderType === "neon" ? "border-neon" : "border-white"
                }`}
                style={{ transform: `rotate(${anh.rotate}deg)` }}
              >
                {anh.sticker && (
                  <span className="wall-sticker-badge">{anh.sticker}</span>
                )}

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

                <div className="scrapbook-meta">
                  <div>
                    <strong>{anh.caption}</strong>
                    <span className="wall-date"> · {anh.date}</span>
                  </div>
                  <div className="wall-card-tools">
                    <button
                      type="button"
                      className="wall-tool-btn"
                      title="Đổi nhãn dán trang trí"
                      onClick={() => xuLyDoiNhanDan(anh.id)}
                    >
                      ✨
                    </button>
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
        <div className="panel-card saved-posts-box">
          <h3 className="sub-heading">🔖 Bộ sưu tập bài viết đã lưu</h3>
          {savedPosts.length === 0 ? (
            <p className="empty-saved-text">
              Chưa có bài viết nào được lưu. Hãy bấm nút <strong>🔖 Lưu</strong>{" "}
              ở Trang chủ để lưu lại những bài hay nhé!
            </p>
          ) : (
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

      {/* Hộp thoại quản lý Đang theo dõi / Người theo dõi / Bạn bè */}
      {mucHopKetNoi && (
        <div
          className="lightbox-overlay"
          onClick={() => setMucHopKetNoi(null)}
        >
          <div
            className="activity-detail-modal social-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="share-popover-head">
              <strong>Kết nối của {profile.name}</strong>
              <button
                type="button"
                className="ig-dropdown-close"
                onClick={() => setMucHopKetNoi(null)}
              >
                ✕
              </button>
            </div>

            <div className="social-modal-tabs">
              <button
                type="button"
                className={mucHopKetNoi === "following" ? "active" : ""}
                onClick={() => setMucHopKetNoi("following")}
              >
                Đang theo dõi ({danhSachDangTheoDoi.length})
              </button>
              <button
                type="button"
                className={mucHopKetNoi === "followers" ? "active" : ""}
                onClick={() => setMucHopKetNoi("followers")}
              >
                Người theo dõi ({danhSachNguoiTheoDoi.length})
              </button>
              <button
                type="button"
                className={mucHopKetNoi === "friends" ? "active" : ""}
                onClick={() => setMucHopKetNoi("friends")}
              >
                Bạn bè ({danhSachBanBe.length})
              </button>
            </div>

            <div className="social-users-list">
              {danhSachHopKetNoi.length === 0 ? (
                <p className="empty-saved-text">Danh sách đang trống.</p>
              ) : (
                danhSachHopKetNoi.map((nguoiDung) => (
                  <div key={nguoiDung.id} className="social-user-row">
                    <div className="fb-chat-avatar-wrap">
                      <div
                        className="avatar-circle avatar-sm"
                        style={{ background: nguoiDung.avatarBg }}
                      >
                        {nguoiDung.avatarText}
                      </div>
                      {showActivityStatus && nguoiDung.online && (
                        <span className="fb-online-dot" />
                      )}
                    </div>
                    <div className="classmate-info">
                      <strong>{nguoiDung.name}</strong>
                      <span>{nguoiDung.handle}</span>
                    </div>
                    <div className="social-row-actions">
                      <button
                        type="button"
                        className={`btn-mini ${
                          followingIds.includes(nguoiDung.id)
                            ? ""
                            : "follow-accent-btn"
                        }`}
                        onClick={() => onToggleFollow(nguoiDung.id)}
                      >
                        {layNhanTheoDoi(nguoiDung)}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Khung phóng to ảnh Tường kỷ niệm */}
      {anhPhongTo && (
        <div
          className="lightbox-overlay"
          onClick={() => setAnhPhongTo(null)}
        >
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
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
