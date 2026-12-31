import { lazy, Suspense, useState } from "react";
// Chỉ tải MapView (mapbox-gl rất nặng) khi người dùng thực sự bấm "Hiện bản đồ"
const MapView = lazy(() => import("./MapView"));
// Thẻ hiển thị 1 bài viết (chỉ gồm chữ + ảnh, thích 1 lần, bình luận 1 cấp)
function TheBaiViet({
  baiViet,
  laBaiCuaToi,
  khiMoTrangCaNhan,
  khiThichBai,
  khiNhanDupThich,
  khiLuuBai,
  khiThemBinhLuan,
  khiSuaBai,
  khiXoaBai,
  khiXemViTriTrenBanDo,
}) {
  const [hieuUngTim, setHieuUngTim] = useState(false);
  const [noiDungBinhLuan, setNoiDungBinhLuan] = useState("");
  const [moRong, setMoRong] = useState(false);
  const laBaiDai = (baiViet.noiDung || "").length > 120;

  // Khi nhấp đúp vào ảnh: thích bài (tối đa 1 lần) và bật hiệu ứng tim bay
  function xuLyNhanDupAnh() {
    khiNhanDupThich(baiViet.ma);
    setHieuUngTim(true);
    setTimeout(() => setHieuUngTim(false), 650);
  }

  // Gửi bình luận mới lên App.jsx rồi làm trống ô nhập
  function xuLyGuiBinhLuan(suKien) {
    suKien.preventDefault();
    if (!noiDungBinhLuan.trim()) return;
    khiThemBinhLuan(baiViet.ma, noiDungBinhLuan.trim());
    setNoiDungBinhLuan("");
  }

  return (
    <article className="panel-card ig-post-card" id={`bai-viet-${baiViet.ma}`}>
      {/* Đầu bài viết: Ảnh đại diện + tên tác giả (bấm để tới trang cá nhân của tài khoản đó) */}
      <div className="ig-post-header">
        <button
          type="button"
          className="ig-author ig-author-btn"
          onClick={() => khiMoTrangCaNhan?.(baiViet.maTacGia, baiViet)}
          title={`Xem trang cá nhân của ${baiViet.tacGia}`}
        >
          <div className="fb-chat-avatar-wrap">
            {baiViet.anhDaiDien ? (
              <img
                src={baiViet.anhDaiDien}
                alt={baiViet.tacGia}
                className="avatar-circle avatar-img"
              />
            ) : (
              <div
                className="avatar-circle"
                style={{ background: baiViet.mauNen }}
              >
                {baiViet.chuDaiDien}
              </div>
            )}
          </div>
          <div className="ig-author-meta">
            <strong>{baiViet.tacGia}</strong>
            <span className="ig-time">
              {baiViet.gioDang}
              {baiViet.chuDe ? ` · ${baiViet.chuDe}` : ""}
              {baiViet.daSua ? " · Đã chỉnh sửa" : ""}
            </span>
          </div>
        </button>
      </div>

      {/* Nội dung chữ của bài viết (Bài 3: Xem thêm / Thu gọn với bài > 120 ký tự) */}
      {baiViet.noiDung && (
        <div className="post-body-wrap">
          <p className="post-body-text">
            {moRong || !laBaiDai
              ? baiViet.noiDung
              : baiViet.noiDung.slice(0, 120) + "..."}
          </p>
          {laBaiDai && (
            <button
              type="button"
              className="btn-link read-more-btn"
              onClick={() => setMoRong((v) => !v)}
            >
              {moRong ? "Thu gọn" : "Xem thêm"}
            </button>
          )}
        </div>
      )}

      {/* Hình ảnh bài viết (nếu có) — hỗ trợ nhấp đúp thả tim */}
      {baiViet.hinhAnh && (
        <div
          className="ig-media-box"
          onDoubleClick={xuLyNhanDupAnh}
          title="Nhấp đúp vào ảnh để thích (tối đa 1 lần)"
        >
          <img
            src={baiViet.hinhAnh}
            alt={baiViet.noiDung || "Ảnh bài viết"}
            className="ig-post-img"
          />
          {hieuUngTim && <span className="double-click-heart">❤️</span>}
        </div>
      )}

      {/* Hiển thị vị trí đính kèm từ Mapbox — bấm vào để mở & bay bản đồ tới đúng vị trí bài viết */}
      {baiViet.location && (
        <button
          type="button"
          className="post-location-badge"
          onClick={() => khiXemViTriTrenBanDo?.(baiViet.location)}
          title="Nhấn để xem vị trí này trên bản đồ"
        >
          📍 Có vị trí đính kèm
          {baiViet.location.placeName ? ` · ${baiViet.location.placeName}` : ""}{" "}
          ({baiViet.location.lat.toFixed(5)}, {baiViet.location.lng.toFixed(5)})
        </button>
      )}

      {/* Thống kê lượt thích & số bình luận */}
      <div className="fb-stats-row">
        <span className="fb-react-summary">
          <span>❤️ {baiViet.luotThich} lượt thích</span>
        </span>
        <span className="comment-count">
          {baiViet.binhLuan.length} bình luận
        </span>
      </div>

      {/* Hàng nút tương tác: Thích (tối đa 1 lần), Sửa, Xóa, Lưu */}
      <div className="ig-actions-row">
        <div className="ig-left-actions">
          {/* Nút Thích: bấm để thích (+1) hoặc bấm lại để bỏ thích (-1) */}
          <button
            type="button"
            className={`action-btn ${baiViet.daThich ? "reacted" : ""}`}
            style={
              baiViet.daThich
                ? {
                    color: "#e11d48",
                    borderColor: "#e11d4855",
                    background: "#e11d4816",
                  }
                : undefined
            }
            onClick={() => khiThichBai(baiViet.ma)}
            title={
              baiViet.daThich
                ? "Bấm lại để bỏ thích (tối đa 1 lượt/bài)"
                : "Bấm để thích bài viết này"
            }
          >
            {baiViet.daThich ? "♥ Đã thích" : "♡ Thích"} ({baiViet.luotThich})
          </button>

          {/* Nút Sửa: chỉ hiện với bài viết do chính bạn đăng */}
          {laBaiCuaToi && (
            <button
              type="button"
              className="action-btn"
              onClick={() => khiSuaBai(baiViet)}
              title="Chỉnh sửa bài viết này"
            >
              ✏️ Sửa
            </button>
          )}

          {/* Nút Xóa bài viết */}
          <button
            type="button"
            className="action-btn post-delete-btn"
            onClick={() => khiXoaBai(baiViet.ma)}
            title="Xóa bài viết này"
          >
            🗑️ Xóa
          </button>
        </div>

        {/* Nút Lưu bài viết vào mục Bài viết đã lưu ở Trang cá nhân */}
        <button
          type="button"
          className={`action-btn ${baiViet.daLuu ? "saved" : ""}`}
          onClick={() => khiLuuBai(baiViet.ma)}
          title="Lưu bài viết vào Trang cá nhân"
        >
          {baiViet.daLuu ? "🔖 Đã lưu" : "🔖 Lưu"}
        </button>
      </div>

      {/* Danh sách bình luận đơn giản */}
      {baiViet.binhLuan.length > 0 && (
        <div className="fb-comment-tree">
          {baiViet.binhLuan.map((mucBinhLuan) => (
            <div key={mucBinhLuan.ma} className="fb-comment-node">
              <div className="fb-comment-row">
                <div className="fb-cmt-avatar">
                  {mucBinhLuan.tacGia.slice(0, 1).toUpperCase()}
                </div>
                <div className="fb-cmt-body">
                  <div className="fb-cmt-bubble">
                    <strong>{mucBinhLuan.tacGia}</strong>
                    <p>{mucBinhLuan.noiDung}</p>
                  </div>
                  {mucBinhLuan.gioDang && (
                    <div className="fb-cmt-meta">
                      <span>{mucBinhLuan.gioDang}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Ô nhập bình luận mới */}
      <form className="ig-comment-form" onSubmit={xuLyGuiBinhLuan}>
        <input
          type="text"
          placeholder="Viết bình luận..."
          value={noiDungBinhLuan}
          onChange={(suKien) => setNoiDungBinhLuan(suKien.target.value)}
        />
        <button type="submit" className="btn-mini">
          Gửi
        </button>
      </form>
    </article>
  );
}

// Danh sách bài viết (Bài 1: dùng nhánh if trước return khi bảng tin trống)
function DanhSachBaiViet({
  hoSo,
  danhSachBaiViet,
  tongSoBai,
  dangCoBoLoc,
  khiMoTrangCaNhan,
  khiThichBai,
  khiNhanDupThich,
  khiLuuBai,
  khiThemBinhLuan,
  khiSuaBai,
  khiXoaBai,
  khiKhoiPhucBai,
  khiXemViTriTrenBanDo,
}) {
  if (danhSachBaiViet.length === 0) {
    return (
      <div className="panel-card empty-feed">
        <p>Chưa có bài viết nào. Hãy đăng bài đầu tiên!</p>
        {!dangCoBoLoc && tongSoBai === 0 && (
          <button
            type="button"
            className="btn-primary"
            onClick={khiKhoiPhucBai}
          >
            ↺ Khôi phục lại danh sách bài viết mẫu
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="post-list">
      {danhSachBaiViet.map((bai) => (
        <TheBaiViet
          key={bai.ma}
          baiViet={bai}
          laBaiCuaToi={
            !bai.maTacGia || bai.maTacGia === "chau" || bai.tacGia === hoSo.ten
          }
          khiMoTrangCaNhan={khiMoTrangCaNhan}
          khiThichBai={khiThichBai}
          khiNhanDupThich={khiNhanDupThich}
          khiLuuBai={khiLuuBai}
          khiThemBinhLuan={khiThemBinhLuan}
          khiSuaBai={khiSuaBai}
          khiXoaBai={khiXoaBai}
          khiXemViTriTrenBanDo={khiXemViTriTrenBanDo}
        />
      ))}
    </div>
  );
}

function BangTinTrangChu({
  hoSo,
  tacGiaDangChon,
  danhSachNguoiDung = [],
  maNguoiDangBai = "chau",
  khiChonNguoiDang,
  tatCaBaiViet,
  danhSachBaiViet,
  tongSoBai,
  soBaiApi = 0,
  soBaiCucBo = 0,
  moHopDangBai,
  hienBangTin = true,
  showMap = false,
  selectedLocation = null,
  khiBatTatBanDo,
  khiChonViTri,
  khiDungViTriChoBaiDang,
  khiXemViTriTrenBanDo,
  dangTaiApi = false,
  loiTaiApi = "",
  dangTaiLaiApi = false,
  chuDeChon,
  chiXemDaThich,
  dangCoBoLoc,
  nhanBoLoc,
  khiDoiChuDe,
  khiDoiChiXemDaThich,
  khiBatTatBangTin,
  khiTaiLaiApi,
  khiXoaBoLoc,
  khiMoDangBai,
  khiMoTrangCaNhan,
  khiThichBai,
  khiNhanDupThich,
  khiLuuBai,
  khiThemBinhLuan,
  khiSuaBai,
  khiXoaBai,
  khiKhoiPhucBai,
}) {
  const [noiDungGopY, setNoiDungGopY] = useState("");
  const [loiGopY, setLoiGopY] = useState("");
  const [thongBaoGopY, setThongBaoGopY] = useState("");

  function xuLyGuiGopY(suKien) {
    suKien.preventDefault();
    if (!noiDungGopY.trim()) {
      setLoiGopY("Vui lòng nhập nội dung góp ý trước khi gửi!");
      setThongBaoGopY("");
      return;
    }
    setLoiGopY("");
    setThongBaoGopY(`Cảm ơn ${hoSo.ten} đã gửi góp ý: "${noiDungGopY.trim()}"`);
    setNoiDungGopY("");
  }

  const nguonThongKe = tatCaBaiViet || danhSachBaiViet;
  const topBaiNhieuLike = [...nguonThongKe]
    .sort((a, b) => (b.luotThich || 0) - (a.luotThich || 0))
    .slice(0, 4);

  const thongKeChuDe = Object.entries(
    nguonThongKe.reduce((acc, bai) => {
      const tenChuDe = bai.chuDe || "Chia sẻ";
      acc[tenChuDe] = (acc[tenChuDe] || 0) + 1;
      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1]);

  const danhSachChonUser = [
    {
      ma: "chau",
      ten: hoSo.ten,
      taiKhoan: hoSo.taiKhoan || "@chau",
      chuDaiDien: hoSo.bieuTuong || hoSo.chuDaiDien,
      anhDaiDien: hoSo.anhDaiDien || "",
      mauNen: hoSo.mauNen,
    },
    ...danhSachNguoiDung,
  ];

  const userDangChon = tacGiaDangChon || hoSo;

  function cuonToiBaiViet(maBai) {
    const el = document.getElementById(`bai-viet-${maBai}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <div className="home-3col-layout">
      {/* CỘT TRÁI: Top bài viết nhiều like & Chủ đề nhiều người đăng */}
      <aside className="home-side-col home-side-left">
        <div className="panel-card side-card">
          <h3 className="side-card-title">🔥 Top bài nhiều like</h3>
          <ul className="side-top-list">
            {topBaiNhieuLike.map((bai, idx) => (
              <li key={bai.ma}>
                <button
                  type="button"
                  className="side-top-item"
                  onClick={() => cuonToiBaiViet(bai.ma)}
                >
                  <span className="side-rank">{idx + 1}</span>
                  <div className="side-top-info">
                    <strong>{bai.tacGia}</strong>
                    <span>
                      {(bai.noiDung || "Bài viết hình ảnh").slice(0, 38)}
                      {(bai.noiDung || "").length > 38 ? "..." : ""}
                    </span>
                  </div>
                  <span className="side-like-pill">♥ {bai.luotThich || 0}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel-card side-card">
          <h3 className="side-card-title">🏷️ Chủ đề nổi bật</h3>
          <div className="side-topic-list">
            {thongKeChuDe.map(([tenChuDe, soLuong]) => (
              <button
                key={tenChuDe}
                type="button"
                className={`side-topic-item ${chuDeChon === tenChuDe ? "active" : ""}`}
                onClick={() =>
                  khiDoiChuDe(chuDeChon === tenChuDe ? "Tất cả" : tenChuDe)
                }
              >
                <span>{tenChuDe}</span>
                <span className="side-topic-count">{soLuong} bài</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* CỘT GIỮA: Bảng tin chính */}
      <section className="feed-container">
      {/* 1. Thanh mở / đóng biểu mẫu đăng bài (Bài 2: toán tử ? : và &&) */}
      <div className="panel-card compact-composer-bar">
        <button
          type="button"
          className="fb-chat-avatar-wrap avatar-link-btn"
          onClick={() => khiMoTrangCaNhan?.(userDangChon.ma || "chau")}
          title={`Xem trang cá nhân của ${userDangChon.ten}`}
        >
          {userDangChon.anhDaiDien ? (
            <img
              src={userDangChon.anhDaiDien}
              alt={userDangChon.ten}
              className="avatar-circle avatar-img"
            />
          ) : (
            <div
              className="avatar-circle"
              style={{ background: userDangChon.mauNen }}
            >
              {userDangChon.chuDaiDien}
            </div>
          )}
        </button>

        <button
          type="button"
          className="compact-composer-trigger"
          onClick={khiMoDangBai}
        >
          {userDangChon.ten} ơi, viết bài mới hoặc chia sẻ hình ảnh...
        </button>

        <button
          type="button"
          className="btn-primary compact-post-btn"
          onClick={khiMoDangBai}
        >
          {moHopDangBai ? "Đóng biểu mẫu" : "Tạo bài viết"}
        </button>
      </div>

      {/* 2. Thanh lọc chủ đề, lọc bài đã thích, bộ đếm & nút Xóa bộ lọc (Bài 4, 5C & Mục 10) */}
      <div className="panel-card feed-filter-bar">
        <div className="feed-filter-controls">
          <div className="topic-filter-group">
            <label htmlFor="topic-filter">Chủ đề:</label>
            <select
              id="topic-filter"
              className="topic-select"
              value={chuDeChon}
              onChange={(suKien) => khiDoiChuDe(suKien.target.value)}
            >
              <option value="Tất cả">Tất cả</option>
              <option value="Học tập">Học tập</option>
              <option value="Công nghệ">Công nghệ</option>
              <option value="Chia sẻ">Chia sẻ</option>
            </select>
          </div>

          <label className="liked-filter-label">
            <input
              type="checkbox"
              checked={chiXemDaThich}
              onChange={(suKien) => khiDoiChiXemDaThich(suKien.target.checked)}
            />
            <span>Chỉ xem bài đã thích</span>
          </label>
        </div>

        <div className="feed-filter-meta">
          <span className="filter-count">
            Đang hiển thị {danhSachBaiViet.length}/{tongSoBai} bài viết
          </span>
          {soBaiApi > 0 && (
            <span className="count-pill api-pill">API: {soBaiApi}</span>
          )}
          {soBaiCucBo > 0 && (
            <span className="count-pill local-pill">Cục bộ: {soBaiCucBo}</span>
          )}
          {dangCoBoLoc && (
            <button type="button" className="btn-mini" onClick={khiXoaBoLoc}>
              ✕ Xóa bộ lọc
            </button>
          )}
        </div>

        {/* Hàng nút điều khiển Buổi 8 & 9: Ẩn/Hiện bảng tin, Tải lại từ API, Hiện/Ẩn bản đồ */}
        <div className="api-toolbar-row">
          <button
            type="button"
            className="btn-mini"
            onClick={khiBatTatBangTin}
          >
            {hienBangTin ? "Ẩn bảng tin" : "Hiện bảng tin"}
          </button>
          <button
            type="button"
            className="btn-mini"
            onClick={khiTaiLaiApi}
            disabled={dangTaiLaiApi}
          >
            {dangTaiLaiApi ? "Đang tải lại..." : "🔄 Tải lại từ API"}
          </button>
          <button
            type="button"
            className="btn-mini"
            onClick={khiBatTatBanDo}
          >
            {showMap ? "Ẩn bản đồ" : "Hiện bản đồ"}
          </button>
        </div>
      </div>

      {/* Vùng hiển thị bản đồ Mapbox (Buổi 9: chỉ mount khi showMap = true) */}
      {showMap && (
        <section id="map-panel-section" className="panel-card map-panel">
          <h2>Bản đồ cộng đồng Letters Social Mini</h2>
          <Suspense
            fallback={<p className="api-status-msg">Đang tải bản đồ...</p>}
          >
            <MapView
              onLocationChange={khiChonViTri}
              focusLocation={selectedLocation}
            />
          </Suspense>
          {selectedLocation ? (
            <div className="map-selected-info">
              <p>
                Đã chọn:{" "}
                {selectedLocation.placeName
                  ? `${selectedLocation.placeName} · `
                  : ""}
                {selectedLocation.lat.toFixed(5)},{" "}
                {selectedLocation.lng.toFixed(5)}
              </p>
              <button
                type="button"
                className="btn-mini"
                onClick={khiDungViTriChoBaiDang}
              >
                📍 Sử dụng vị trí này cho bài đăng
              </button>
            </div>
          ) : (
            <p>Nhấn vào bản đồ để chọn vị trí.</p>
          )}
        </section>
      )}

      {/* Trạng thái Loading / Error khi gọi GET REST API (Buổi 8) */}
      {dangTaiApi && (
        <p className="panel-card api-status-msg" role="status">
          Đang tải bài viết từ API...
        </p>
      )}
      {loiTaiApi && (
        <p className="panel-card composer-error" role="alert">
          {loiTaiApi}. Đang dùng dữ liệu mẫu.
        </p>
      )}

      {/* Thanh báo từ khóa tìm kiếm đang bật (nếu tìm từ Thanh tiêu đề) */}
      {nhanBoLoc && (
        <div className="panel-card filter-banner">
          <span>{nhanBoLoc}</span>
        </div>
      )}

      {/* 3. Danh sách bài viết (hoặc thông báo bảng tin trống từ Bài 1) */}
      {hienBangTin && (
        <DanhSachBaiViet
          hoSo={hoSo}
          danhSachBaiViet={danhSachBaiViet}
          tongSoBai={tongSoBai}
          dangCoBoLoc={dangCoBoLoc}
          khiMoTrangCaNhan={khiMoTrangCaNhan}
          khiThichBai={khiThichBai}
          khiNhanDupThich={khiNhanDupThich}
          khiLuuBai={khiLuuBai}
          khiThemBinhLuan={khiThemBinhLuan}
          khiSuaBai={khiSuaBai}
          khiXoaBai={khiXoaBai}
          khiKhoiPhucBai={khiKhoiPhucBai}
          khiXemViTriTrenBanDo={khiXemViTriTrenBanDo}
        />
      )}

      {/* 4. Góp ý Footer (giữ đủ bảng tự kiểm tra Buổi 6 → Buổi 7) */}
      <footer className="panel-card feedback-footer">
        <div className="feedback-footer-head">
          <strong>💬 Góp ý</strong>
          <span>MINI SPACE · Ứng dụng Web</span>
        </div>
        <form className="feedback-footer-form" onSubmit={xuLyGuiGopY}>
          <input
            type="text"
            placeholder="Nhập góp ý của bạn cho MINI SPACE..."
            value={noiDungGopY}
            onChange={(suKien) => {
              setNoiDungGopY(suKien.target.value);
              if (loiGopY) setLoiGopY("");
            }}
          />
          <button type="submit" className="btn-primary feedback-submit-btn">
            Gửi góp ý
          </button>
        </form>
        {loiGopY && <p className="composer-error">{loiGopY}</p>}
        {thongBaoGopY && <p className="feedback-success">{thongBaoGopY}</p>}
      </footer>
      </section>

      {/* CỘT PHẢI: Chọn user để đăng bài */}
      <aside className="home-side-col home-side-right">
        <div className="panel-card side-card">
          <h3 className="side-card-title">👤 Chọn user để đăng</h3>
          <p className="side-card-desc">
            Đang đăng với tư cách: <strong>{userDangChon.ten}</strong>
          </p>
          <ul className="side-user-list">
            {danhSachChonUser.map((user) => {
              const dangChon = user.ma === maNguoiDangBai;
              return (
                <li key={user.ma}>
                  <button
                    type="button"
                    className={`side-user-item ${dangChon ? "active" : ""}`}
                    onClick={() => {
                      khiChonNguoiDang?.(user.ma);
                      khiMoTrangCaNhan?.(user.ma);
                    }}
                    title={`Mở trang cá nhân của ${user.ten}`}
                  >
                    {user.anhDaiDien ? (
                      <img
                        src={user.anhDaiDien}
                        alt={user.ten}
                        className="side-user-avatar"
                      />
                    ) : (
                      <span
                        className="side-user-avatar"
                        style={{ background: user.mauNen }}
                      >
                        {user.chuDaiDien}
                      </span>
                    )}
                    <div className="side-user-meta">
                      <strong>{user.ten}</strong>
                      <span>{user.taiKhoan}</span>
                    </div>
                    {dangChon && <span className="side-user-check">✓</span>}
                  </button>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            className="btn-primary side-post-btn"
            onClick={khiMoDangBai}
          >
            Đăng với tên {userDangChon.tenNgan || userDangChon.ten}
          </button>
        </div>
      </aside>
    </div>
  );
}

export default BangTinTrangChu;
