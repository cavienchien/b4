/* ============================================================================
   TỆP: src/components/ThanhDieuHuongDay.jsx — THANH ĐIỀU HƯỚNG 2 MỤC Ở ĐÁY MÀN HÌNH
   1. trangChu — Trang chủ (biểu tượng ngôi nhà)
   2. caNhan   — Trang cá nhân (biểu tượng người dùng)
   ============================================================================ */

// Thanh điều hướng cố định ở đáy màn hình: Trang chủ, Cá nhân và nút chuyển Sáng / Tối
function ThanhDieuHuongDay({
  trangDangMo,
  khiChuyenTrang,
  giaoDien = "sang",
  khiDoiGiaoDien,
}) {
  // Danh sách 2 mục điều hướng chính
  const danhSachMuc = [
    {
      ma: "trangChu",
      nhan: "Trang chủ",
      bieuTuong: (dangChon) => (
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill={dangChon ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5" />
        </svg>
      ),
    },
    {
      ma: "caNhan",
      nhan: "Cá nhân",
      bieuTuong: (dangChon) => (
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill={dangChon ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle
            cx="12"
            cy="12"
            r="9.5"
            fill="none"
            strokeWidth={dangChon ? "2.4" : "1.8"}
          />
          <circle cx="12" cy="9.5" r="3" />
          <path
            d="M6.8 18.4c1.3-2.2 3.1-3.4 5.2-3.4s3.9 1.2 5.2 3.4"
            fill="none"
          />
        </svg>
      ),
    },
  ];

  return (
    /* Thanh điều hướng cố định ở đáy màn hình */
    <nav className="ig-bottom-nav" aria-label="Điều hướng chính MINI SPACE">
      <div className="ig-bottom-nav-inner">
        {/* Duyệt 2 nút (Trang chủ, Cá nhân) và tô đậm nút đang mở */}
        {danhSachMuc.map((muc) => {
          const dangChon = trangDangMo === muc.ma;
          return (
            <button
              key={muc.ma}
              type="button"
              className={`ig-nav-item ${dangChon ? "active" : ""}`}
              onClick={() => khiChuyenTrang(muc.ma)}
              title={muc.nhan}
              aria-current={dangChon ? "page" : undefined}
            >
              {/* Biểu tượng + tên mục điều hướng */}
              <span className="ig-nav-icon-wrap">{muc.bieuTuong(dangChon)}</span>
              <span className="ig-nav-text">{muc.nhan}</span>
            </button>
          );
        })}
        {/* Nút chuyển nhanh giao diện Sáng / Tối nằm chung thanh điều hướng đáy */}
        {khiDoiGiaoDien && (
          <button
            type="button"
            className="ig-nav-item"
            onClick={khiDoiGiaoDien}
            title={
              giaoDien === "sang"
                ? "Chuyển sang giao diện Tối"
                : "Chuyển sang giao diện Sáng"
            }
            aria-label="Đổi giao diện Sáng / Tối"
          >
            <span className="ig-nav-icon-wrap">
              {giaoDien === "sang" ? (
                <svg
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              )}
            </span>
            <span className="ig-nav-text">
              {giaoDien === "sang" ? "Tối" : "Sáng"}
            </span>
          </button>
        )}
      </div>
    </nav>
  );
}

export default ThanhDieuHuongDay;
