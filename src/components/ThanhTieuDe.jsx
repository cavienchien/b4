/* ============================================================================
   TỆP: src/components/ThanhTieuDe.jsx — THANH TIÊU ĐỀ PHÍA TRÊN CỦA MINI SPACE
   - Bên trái: Biểu tượng, tên ứng dụng MINI SPACE và thông tin sinh viên
   - Bên phải: Thanh tìm kiếm thông minh tìm chức năng cơ bản, người dùng, bài viết & #thẻ trong b4
   ============================================================================ */
import { useEffect, useRef, useState } from "react";

const CHUC_NANG_CO_BAN = [
  {
    id: "go-home",
    icon: "🏠",
    ten: "Trang chủ · Bảng tin",
    moTa: "Xem tin 24h và danh sách bài viết",
    tuKhoa: "trang chu bang tin home feed bai viet",
  },
  {
    id: "open-composer",
    icon: "✍️",
    ten: "Tạo bài viết mới",
    moTa: "Đăng chữ, ảnh/video, ghi âm hoặc #thẻ",
    tuKhoa: "dang bai tao bai viet moi ghi am anh video",
  },
  {
    id: "open-story",
    icon: "✨",
    ten: "Xem tin nổi bật 24h",
    moTa: "Mở trình xem tin của bạn và bạn bè",
    tuKhoa: "story tin noi bat tin 24h tin cua ban",
  },
  {
    id: "go-profile",
    icon: "👤",
    ten: "Trang cá nhân của bạn",
    moTa: "Hồ sơ, đổi ảnh đại diện, sửa thông tin, theo dõi",
    tuKhoa: "trang ca nhan ho so profile sua ho so avatar anh dai dien theo doi ban be",
  },
  {
    id: "go-wall",
    icon: "🖼️",
    ten: "Tường kỷ niệm của tôi",
    moTa: "Tải ảnh kỷ niệm, đổi nhãn dán và phóng to ảnh",
    tuKhoa: "tuong ky niem my wall anh ky niem nhan dan",
  },
  {
    id: "go-saved",
    icon: "🔖",
    ten: "Bài viết đã lưu",
    moTa: "Xem bộ sưu tập bài viết bạn đã lưu từ Trang chủ",
    tuKhoa: "bai viet da luu luu bo suu tap saved",
  },
  {
    id: "go-settings",
    icon: "⚙️",
    ten: "Cài đặt & quyền riêng tư",
    moTa: "Đổi nền trắng/đen, trạng thái hoạt động, khôi phục dữ liệu",
    tuKhoa: "cai dat quyen rieng tu nen trang nen den sang toi khoi phuc du lieu",
  },
  {
    id: "toggle-theme",
    icon: "🌗",
    ten: "Chuyển nhanh Nền sáng / Nền tối",
    moTa: "Đổi ngay giữa vườn hoa ban ngày và ngôi nhà lên đèn ban đêm",
    tuKhoa: "doi nen sang toi dark light ban dem len den giao dien",
  },
];

function boDauTiengViet(chuoi = "") {
  return chuoi
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function ThanhTieuDe({
  profile,
  friends = [],
  posts = [],
  searchQuery = "",
  onSearchChange,
  onSubmitSearch,
  onRunFeature,
  onOpenUserProfile,
  onJumpToPost,
  onGoHome,
}) {
  const [moGoiY, setMoGoiY] = useState(false);
  const hopTimKiemRef = useRef(null);

  useEffect(() => {
    function xuLyBamNgoai(e) {
      if (
        hopTimKiemRef.current &&
        !hopTimKiemRef.current.contains(e.target)
      ) {
        setMoGoiY(false);
      }
    }
    document.addEventListener("mousedown", xuLyBamNgoai);
    return () => document.removeEventListener("mousedown", xuLyBamNgoai);
  }, []);

  const tuKhoaSach = searchQuery.trim();
  const tuKhoaKhongDau = boDauTiengViet(tuKhoaSach);

  // 1. Lọc chức năng cơ bản trong b4
  const ketQuaChucNang = tuKhoaKhongDau
    ? CHUC_NANG_CO_BAN.filter(
        (cn) =>
          boDauTiengViet(cn.ten).includes(tuKhoaKhongDau) ||
          boDauTiengViet(cn.moTa).includes(tuKhoaKhongDau) ||
          cn.tuKhoa.includes(tuKhoaKhongDau)
      )
    : CHUC_NANG_CO_BAN.slice(0, 5);

  // 2. Lọc người dùng (chính mình + bạn bè)
  const danhSachNguoi = [
    {
      id: "chau",
      name: profile.name,
      handle: profile.handle,
      avatarImage: profile.avatarImage,
      avatarText: profile.avatarText,
      avatarBg: profile.avatarBg,
      laBan: true,
    },
    ...friends,
  ];

  const ketQuaNguoiDung = tuKhoaKhongDau
    ? danhSachNguoi.filter(
        (u) =>
          boDauTiengViet(u.name).includes(tuKhoaKhongDau) ||
          boDauTiengViet(u.handle).includes(tuKhoaKhongDau)
      )
    : [];

  // 3. Lọc bài viết & #thẻ
  const ketQuaBaiViet = tuKhoaKhongDau
    ? posts
        .filter((post) => {
          const khopThe = (post.hashtags || []).some((t) =>
            boDauTiengViet(t).includes(tuKhoaKhongDau)
          );
          return (
            boDauTiengViet(post.content || "").includes(tuKhoaKhongDau) ||
            boDauTiengViet(post.author || "").includes(tuKhoaKhongDau) ||
            boDauTiengViet(post.topic || "").includes(tuKhoaKhongDau) ||
            khopThe
          );
        })
        .slice(0, 4)
    : [];

  const coKetQua =
    ketQuaChucNang.length > 0 ||
    ketQuaNguoiDung.length > 0 ||
    ketQuaBaiViet.length > 0;

  function xuLyGuiTimKiem(e) {
    e.preventDefault();
    if (!tuKhoaSach) return;
    onSubmitSearch(tuKhoaSach);
    setMoGoiY(false);
  }

  return (
    <header className="ig-top-bar">
      <div className="ig-top-bar-inner">
        <button
          type="button"
          className="ig-brand-btn"
          onClick={() => {
            setMoGoiY(false);
            onGoHome();
          }}
          title="Về Trang chủ MINI SPACE"
        >
          <span className="ig-brand-mark">✦</span>
          <span className="ig-brand-stack">
            <strong className="ig-brand-name">MINI SPACE</strong>
            <small className="ig-brand-student">
              Châu Ngọc Minh Thư · 501250493
            </small>
          </span>
        </button>

        {/* Thanh tìm kiếm chức năng, người dùng, bài viết & #thẻ ngay trên thanh tiêu đề */}
        <div className="ig-top-search-wrap" ref={hopTimKiemRef}>
          <form className="ig-top-search-form" onSubmit={xuLyGuiTimKiem}>
            <span className="ig-top-search-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="20" y1="20" x2="16.2" y2="16.2" />
              </svg>
            </span>

            <input
              type="text"
              className="ig-top-search-input"
              placeholder="Tìm chức năng, bài viết, #thẻ, bạn bè..."
              value={searchQuery}
              onFocus={() => setMoGoiY(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setMoGoiY(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") setMoGoiY(false);
              }}
              aria-label="Tìm kiếm trong MINI SPACE"
            />

            {searchQuery && (
              <button
                type="button"
                className="ig-top-search-clear"
                onClick={() => onSearchChange("")}
                title="Xóa từ khóa tìm kiếm"
                aria-label="Xóa từ khóa tìm kiếm"
              >
                ✕
              </button>
            )}
          </form>

          {moGoiY && (
            <div className="ig-search-dropdown">
              {!coKetQua ? (
                <p className="ig-search-empty">
                  Không tìm thấy kết quả phù hợp cho "{tuKhoaSach}".
                </p>
              ) : (
                <>
                  {ketQuaChucNang.length > 0 && (
                    <div className="ig-search-section">
                      <span className="ig-search-section-title">
                        {tuKhoaSach ? "Chức năng trong ứng dụng" : "Lối tắt nhanh"}
                      </span>
                      {ketQuaChucNang.map((cn) => (
                        <button
                          key={cn.id}
                          type="button"
                          className="ig-search-result-btn"
                          onClick={() => {
                            onRunFeature(cn.id);
                            setMoGoiY(false);
                          }}
                        >
                          <span className="ig-search-result-badge">
                            {cn.icon}
                          </span>
                          <span className="ig-search-result-text">
                            <strong>{cn.ten}</strong>
                            <small>{cn.moTa}</small>
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {ketQuaNguoiDung.length > 0 && (
                    <div className="ig-search-section">
                      <span className="ig-search-section-title">
                        Trang cá nhân & Bạn bè
                      </span>
                      {ketQuaNguoiDung.map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          className="ig-search-result-btn"
                          onClick={() => {
                            onOpenUserProfile(u.id);
                            setMoGoiY(false);
                          }}
                        >
                          {u.avatarImage ? (
                            <img
                              src={u.avatarImage}
                              alt={u.name}
                              className="avatar-circle avatar-sm avatar-img"
                            />
                          ) : (
                            <span
                              className="avatar-circle avatar-sm"
                              style={{ background: u.avatarBg }}
                            >
                              {u.avatarText}
                            </span>
                          )}
                          <span className="ig-search-result-text">
                            <strong>
                              {u.name} {u.laBan ? "(Bạn)" : ""}
                            </strong>
                            <small>{u.handle}</small>
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {ketQuaBaiViet.length > 0 && (
                    <div className="ig-search-section">
                      <span className="ig-search-section-title">
                        Bài viết & Thẻ #
                      </span>
                      {ketQuaBaiViet.map((post) => (
                        <button
                          key={post.id}
                          type="button"
                          className="ig-search-result-btn"
                          onClick={() => {
                            onJumpToPost(post.id);
                            setMoGoiY(false);
                          }}
                        >
                          <span className="ig-search-result-badge">📝</span>
                          <span className="ig-search-result-text">
                            <strong>
                              {post.author} · {post.topic}
                            </strong>
                            <small>{post.content}</small>
                          </span>
                        </button>
                      ))}

                      <button
                        type="button"
                        className="ig-search-filter-all-btn"
                        onClick={() => {
                          onSubmitSearch(tuKhoaSach);
                          setMoGoiY(false);
                        }}
                      >
                        🔍 Lọc tất cả bài viết khớp "{tuKhoaSach}" trên Trang chủ
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default ThanhTieuDe;
