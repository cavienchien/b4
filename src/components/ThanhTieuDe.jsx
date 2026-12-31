/* ============================================================================
   TỆP: src/components/ThanhTieuDe.jsx — THANH TIÊU ĐỀ PHÍA TRÊN CỦA MINI SPACE
   - Bên trái: Biểu tượng, tên ứng dụng MINI SPACE và thông tin sinh viên
   - Bên phải: Thanh tìm kiếm thông minh tìm chức năng cơ bản, người dùng & bài viết trong b4
   ============================================================================ */
import { useEffect, useRef, useState } from "react";
import Navigation from "./Navigation";

const CHUC_NANG_CO_BAN = [
  {
    ma: "ve-trang-chu",
    bieuTuong: "🏠",
    ten: "Trang chủ · Bảng tin",
    moTa: "Xem danh sách bài viết mới nhất",
    tuKhoa: "trang chu bang tin bai viet",
  },
  {
    ma: "mo-dang-bai",
    bieuTuong: "✍️",
    ten: "Tạo bài viết mới",
    moTa: "Đăng chữ hoặc hình ảnh lên Trang chủ",
    tuKhoa: "dang bai tao bai viet moi hinh anh chu",
  },
  {
    ma: "mo-ca-nhan",
    bieuTuong: "👤",
    ten: "Trang cá nhân của bạn",
    moTa: "Hồ sơ, đổi ảnh đại diện, sửa tên và trạng thái",
    tuKhoa: "trang ca nhan ho so sua ho so anh dai dien",
  },
  {
    ma: "mo-tuong",
    bieuTuong: "🖼️",
    ten: "Tường kỷ niệm của tôi",
    moTa: "Tải ảnh kỷ niệm, xem phóng to và xóa ảnh",
    tuKhoa: "tuong ky niem tuong ho so anh ky niem",
  },
  {
    ma: "mo-da-luu",
    bieuTuong: "🔖",
    ten: "Bài viết đã lưu",
    moTa: "Xem bộ sưu tập bài viết bạn đã lưu từ Trang chủ",
    tuKhoa: "bai viet da luu luu bo suu tap",
  },
  {
    ma: "mo-cai-dat",
    bieuTuong: "⚙️",
    ten: "Cài đặt",
    moTa: "Đổi nền trắng/đen và khôi phục dữ liệu mẫu",
    tuKhoa: "cai dat nen trang nen den sang toi khoi phuc du lieu",
  },
  {
    ma: "doi-giao-dien",
    bieuTuong: "🌗",
    ten: "Chuyển nhanh Nền sáng / Nền tối",
    moTa: "Đổi ngay giữa vườn hoa ban ngày và ngôi nhà lên đèn ban đêm",
    tuKhoa: "doi nen sang toi ban dem len den giao dien",
  },
];

// Chuyển chuỗi tiếng Việt có dấu sang không dấu để tìm kiếm dễ hơn
function boDauTiengViet(chuoi = "") {
  return chuoi
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function ThanhTieuDe({
  hoSo,
  danhSachNguoiDung = [],
  danhSachBaiViet = [],
  tuKhoaTim = "",
  khiDoiTuKhoa,
  khiGuiTimKiem,
  khiChayChucNang,
  khiMoTrangCaNhan,
  khiCuonToiBaiViet,
  khiVeTrangChu,
  khiVeHoSoCuaToi,
}) {
  const [moGoiY, setMoGoiY] = useState(false);
  const hopTimKiemRef = useRef(null);

  // Đóng hộp gợi ý khi bấm chuột ra ngoài thanh tìm kiếm
  useEffect(() => {
    function xuLyBamNgoai(suKien) {
      if (
        hopTimKiemRef.current &&
        !hopTimKiemRef.current.contains(suKien.target)
      ) {
        setMoGoiY(false);
      }
    }
    document.addEventListener("mousedown", xuLyBamNgoai);
    return () => document.removeEventListener("mousedown", xuLyBamNgoai);
  }, []);

  const tuKhoaSach = tuKhoaTim.trim();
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

  // 2. Lọc người dùng (chính mình + danh sách người dùng mẫu)
  const tatCaNguoiDung = [
    {
      ma: "chau",
      ten: hoSo.ten,
      taiKhoan: hoSo.taiKhoan,
      anhDaiDien: hoSo.anhDaiDien,
      chuDaiDien: hoSo.chuDaiDien,
      mauNen: hoSo.mauNen,
      laBan: true,
    },
    ...danhSachNguoiDung,
  ];

  const ketQuaNguoiDung = tuKhoaKhongDau
    ? tatCaNguoiDung.filter(
        (nguoi) =>
          boDauTiengViet(nguoi.ten).includes(tuKhoaKhongDau) ||
          boDauTiengViet(nguoi.taiKhoan).includes(tuKhoaKhongDau)
      )
    : [];

  // 3. Lọc bài viết khớp từ khóa
  const ketQuaBaiViet = tuKhoaKhongDau
    ? danhSachBaiViet
        .filter(
          (bai) =>
            boDauTiengViet(bai.noiDung || "").includes(tuKhoaKhongDau) ||
            boDauTiengViet(bai.tacGia || "").includes(tuKhoaKhongDau) ||
            boDauTiengViet(bai.chuDe || "").includes(tuKhoaKhongDau)
        )
        .slice(0, 4)
    : [];

  const coKetQua =
    ketQuaChucNang.length > 0 ||
    ketQuaNguoiDung.length > 0 ||
    ketQuaBaiViet.length > 0;

  // Gửi từ khóa tìm kiếm lên App.jsx khi nhấn Enter
  function xuLyGuiTimKiem(suKien) {
    suKien.preventDefault();
    if (!tuKhoaSach) return;
    khiGuiTimKiem(tuKhoaSach);
    setMoGoiY(false);
  }

  return (
    /* Thanh tiêu đề cố định trên cùng */
    <header className="ig-top-bar">
      <div className="ig-top-bar-inner">
        {/* Bên trái: Logo MINI SPACE + tên sinh viên (bấm để về Trang chủ) */}
        <button
          type="button"
          className="ig-brand-btn"
          onClick={() => {
            setMoGoiY(false);
            khiVeTrangChu();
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

        {/* Ở giữa: Thanh điều hướng React Router (Trang chủ, Đăng bài, Bản đồ, Hồ sơ, Giới thiệu) */}
        <Navigation onResetProfile={khiVeHoSoCuaToi} />

        {/* Bên phải: Ô tìm kiếm chức năng, người dùng & bài viết */}
        <div className="ig-top-search-wrap" ref={hopTimKiemRef}>
          {/* Biểu mẫu nhập từ khóa (nhấn Enter để lọc thẳng bài viết trên Trang chủ) */}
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
              placeholder="Tìm chức năng, bài viết, người dùng..."
              value={tuKhoaTim}
              onFocus={() => setMoGoiY(true)}
              onChange={(suKien) => {
                khiDoiTuKhoa(suKien.target.value);
                setMoGoiY(true);
              }}
              onKeyDown={(suKien) => {
                if (suKien.key === "Escape") setMoGoiY(false);
              }}
              aria-label="Tìm kiếm trong MINI SPACE"
            />

            {/* Nút X xóa nhanh từ khóa vừa nhập */}
            {tuKhoaTim && (
              <button
                type="button"
                className="ig-top-search-clear"
                onClick={() => khiDoiTuKhoa("")}
                title="Xóa từ khóa tìm kiếm"
                aria-label="Xóa từ khóa tìm kiếm"
              >
                ✕
              </button>
            )}
          </form>

          {/* Hộp thả xuống hiển thị gợi ý kết quả tìm kiếm */}
          {moGoiY && (
            <div className="ig-search-dropdown">
              {!coKetQua ? (
                <p className="ig-search-empty">
                  Không tìm thấy kết quả phù hợp cho "{tuKhoaSach}".
                </p>
              ) : (
                <>
                  {/* Nhóm 1: Lối tắt chức năng cơ bản trong b4 */}
                  {ketQuaChucNang.length > 0 && (
                    <div className="ig-search-section">
                      <span className="ig-search-section-title">
                        {tuKhoaSach ? "Chức năng trong ứng dụng" : "Lối tắt nhanh"}
                      </span>
                      {ketQuaChucNang.map((cn) => (
                        <button
                          key={cn.ma}
                          type="button"
                          className="ig-search-result-btn"
                          onClick={() => {
                            khiChayChucNang(cn.ma);
                            setMoGoiY(false);
                          }}
                        >
                          <span className="ig-search-result-badge">
                            {cn.bieuTuong}
                          </span>
                          <span className="ig-search-result-text">
                            <strong>{cn.ten}</strong>
                            <small>{cn.moTa}</small>
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Nhóm 2: Trang cá nhân & Người dùng */}
                  {ketQuaNguoiDung.length > 0 && (
                    <div className="ig-search-section">
                      <span className="ig-search-section-title">
                        Trang cá nhân & Người dùng
                      </span>
                      {ketQuaNguoiDung.map((nguoi) => (
                        <button
                          key={nguoi.ma}
                          type="button"
                          className="ig-search-result-btn"
                          onClick={() => {
                            khiMoTrangCaNhan(nguoi.ma);
                            setMoGoiY(false);
                          }}
                        >
                          {nguoi.anhDaiDien ? (
                            <img
                              src={nguoi.anhDaiDien}
                              alt={nguoi.ten}
                              className="avatar-circle avatar-sm avatar-img"
                            />
                          ) : (
                            <span
                              className="avatar-circle avatar-sm"
                              style={{ background: nguoi.mauNen }}
                            >
                              {nguoi.chuDaiDien}
                            </span>
                          )}
                          <span className="ig-search-result-text">
                            <strong>
                              {nguoi.ten} {nguoi.laBan ? "(Bạn)" : ""}
                            </strong>
                            <small>{nguoi.taiKhoan}</small>
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Nhóm 3: Bài viết khớp từ khóa */}
                  {ketQuaBaiViet.length > 0 && (
                    <div className="ig-search-section">
                      <span className="ig-search-section-title">Bài viết</span>
                      {ketQuaBaiViet.map((bai) => (
                        <button
                          key={bai.ma}
                          type="button"
                          className="ig-search-result-btn"
                          onClick={() => {
                            khiCuonToiBaiViet(bai.ma);
                            setMoGoiY(false);
                          }}
                        >
                          <span className="ig-search-result-badge">📝</span>
                          <span className="ig-search-result-text">
                            <strong>
                              {bai.tacGia} · {bai.chuDe}
                            </strong>
                            <small>{bai.noiDung}</small>
                          </span>
                        </button>
                      ))}

                      {/* Nút lọc toàn bộ bài viết khớp từ khóa ngay trên Trang chủ */}
                      <button
                        type="button"
                        className="ig-search-filter-all-btn"
                        onClick={() => {
                          khiGuiTimKiem(tuKhoaSach);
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
