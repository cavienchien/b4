/* ============================================================================
   TỆP: src/components/TrangCaNhan.jsx — TRANG CÁ NHÂN & TƯỜNG KỶ NIỆM
   Gồm 2 phần gọn gàng:
   - [PHẦN 1] Khung đầu hồ sơ: Đổi ảnh đại diện, Sửa hồ sơ (tên + trạng thái), nút ⚙️ Cài đặt
   - [PHẦN 2] 2 mục chuyển đổi: Tường kỷ niệm (tải ảnh, phóng to, xóa) & Bài viết đã lưu
   ============================================================================ */
import { useEffect, useState } from "react";

function TrangCaNhan({
  hoSo,
  baiVietDaLuu,
  nguoiDangXem = null,
  baiVietCuaNguoiXem = [],
  mucConHoSo = "tuong",
  khiDoiMucCon,
  khiQuayLaiTrangTruoc,
  khiQuayLaiHoSoCuaToi,
  khiMoCaiDat,
  khiCapNhatHoSo,
  khiBoLuuBai,
}) {
  // State cục bộ phục vụ sửa hồ sơ, tải ảnh tường và phóng to ảnh
  const [dangSuaHoSo, setDangSuaHoSo] = useState(false);
  const [oTenHienThi, setOTenHienThi] = useState(hoSo.ten);
  const [oTrangThai, setOTrangThai] = useState(hoSo.trangThai);

  const [mucNoiBo, setMucNoiBo] = useState("tuong");
  const mucDangXem = khiDoiMucCon ? mucConHoSo : mucNoiBo;
  const datMucDangXem = khiDoiMucCon || setMucNoiBo;

  const [chuThichAnhTuong, setChuThichAnhTuong] = useState("");
  const [anhPhongTo, setAnhPhongTo] = useState(null);

  // Nhấn phím Esc khi đang xem trang cá nhân của người khác để thoát nhanh về trang trước (như Facebook)
  useEffect(() => {
    if (!nguoiDangXem) return;
    function xuLyEsc(suKien) {
      if (suKien.key === "Escape") {
        (khiQuayLaiTrangTruoc || khiQuayLaiHoSoCuaToi)?.();
      }
    }
    window.addEventListener("keydown", xuLyEsc);
    return () => window.removeEventListener("keydown", xuLyEsc);
  }, [nguoiDangXem, khiQuayLaiTrangTruoc, khiQuayLaiHoSoCuaToi]);

  // Mở biểu mẫu sửa hồ sơ và nạp sẵn dữ liệu hiện tại
  function xuLyBatDauSua() {
    setOTenHienThi(hoSo.ten);
    setOTrangThai(hoSo.trangThai);
    setDangSuaHoSo(true);
  }

  // Lưu tên hiển thị & bong bóng trạng thái lên App.jsx
  function xuLyLuuHoSo(suKien) {
    suKien.preventDefault();
    khiCapNhatHoSo({
      ...hoSo,
      ten: oTenHienThi.trim() || hoSo.ten,
      trangThai: oTrangThai.trim() || "Xin chào, mình ở đây nè!",
    });
    setDangSuaHoSo(false);
  }

  // Đổi ảnh đại diện từ máy -> đồng bộ tức thì toàn ứng dụng qua khiCapNhatHoSo
  function xuLyDoiAnhDaiDien(suKien) {
    const tep = suKien.target.files?.[0];
    if (!tep) return;
    const boDoc = new FileReader();
    boDoc.onload = () => {
      khiCapNhatHoSo({
        ...hoSo,
        anhDaiDien: boDoc.result,
      });
    };
    boDoc.readAsDataURL(tep);
    suKien.target.value = "";
  }

  // Tải ảnh mới lên Tường kỷ niệm (Immutable: tạo mảng mới [anhMoi, ...cũ])
  function xuLyTaiAnhLenTuong(suKien) {
    const tep = suKien.target.files?.[0];
    if (!tep) return;

    const boDoc = new FileReader();
    boDoc.onload = () => {
      const soLuong = hoSo.anhTuong.length;
      const gocXoay = [-4, 3, -2, 4, -3, 2];
      const homNay = new Date();
      const ngayThang = `${String(homNay.getDate()).padStart(2, "0")}/${String(
        homNay.getMonth() + 1
      ).padStart(2, "0")}`;

      const anhMoi = {
        ma: `tuong-${Date.now()}`,
        chuThich: chuThichAnhTuong.trim() || "Khoảnh khắc mới",
        ngay: ngayThang,
        gocXoay: gocXoay[soLuong % gocXoay.length],
        kieuVien: soLuong % 2 === 0 ? "neon" : "trang",
        mauNen: "linear-gradient(135deg, #312e81, #ec4899)",
        bieuTuong: "📸",
        hinhAnh: boDoc.result,
      };

      khiCapNhatHoSo({
        ...hoSo,
        anhTuong: [anhMoi, ...hoSo.anhTuong],
      });
      setChuThichAnhTuong("");
    };
    boDoc.readAsDataURL(tep);
    suKien.target.value = "";
  }

  // Xóa 1 ảnh khỏi Tường kỷ niệm bằng .filter() (Immutable)
  function xuLyXoaAnhTuong(maAnh) {
    const danhSachCapNhat = hoSo.anhTuong.filter((anh) => anh.ma !== maAnh);
    khiCapNhatHoSo({ ...hoSo, anhTuong: danhSachCapNhat });
  }

  // Chế độ xem trang cá nhân của một người dùng khác (luồng quay lại tự nhiên như Facebook)
  if (nguoiDangXem) {
    return (
      <section className="yope-space profile-view-animate">
        {/* Khung thông tin người dùng đang xem */}
        <div className="cosmic-hero">
          <div className="cosmic-planet planet-one" />
          <div className="cosmic-planet planet-two" />

          {/* Thanh điều hướng trên cùng: Quay lại trang trước (như Facebook) + Hồ sơ của tôi / Đóng */}
          <div className="hero-top-actions profile-fb-bar">
            <button
              type="button"
              className="btn-ghost hero-edit-btn"
              onClick={() => (khiQuayLaiTrangTruoc || khiQuayLaiHoSoCuaToi)?.()}
              title="Quay lại trang bạn vừa xem (Esc)"
            >
              ← Quay lại
            </button>
            <div className="profile-fb-right-actions">
              <button
                type="button"
                className="btn-ghost hero-edit-btn"
                onClick={khiQuayLaiHoSoCuaToi}
                title="Mở trang cá nhân của bạn"
              >
                👤 Hồ sơ của tôi
              </button>
              <button
                type="button"
                className="btn-ghost hero-close-btn"
                onClick={() => (khiQuayLaiTrangTruoc || khiQuayLaiHoSoCuaToi)?.()}
                title="Đóng (Esc)"
                aria-label="Đóng trang cá nhân"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Ảnh đại diện và dòng trạng thái của người này */}
          <div className="hero-avatar-wrap">
            <div
              className="yope-main-avatar"
              style={{ background: nguoiDangXem.mauNen }}
            >
              <span>{nguoiDangXem.chuDaiDien}</span>
            </div>
            <div className="status-speech-bubble">{nguoiDangXem.trangThai}</div>
          </div>

          {/* Tên hiển thị và tên tài khoản */}
          <div className="neon-name-tag">{nguoiDangXem.ten}</div>
          <p className="yope-handle">{nguoiDangXem.taiKhoan}</p>
        </div>

        {/* Danh sách các bài viết của người này */}
        <div className="panel-card saved-posts-box">
          <h3 className="sub-heading">
            📝 Bài viết của {nguoiDangXem.ten} ({baiVietCuaNguoiXem.length})
          </h3>
          {baiVietCuaNguoiXem.length === 0 ? (
            <p className="empty-saved-text">
              {nguoiDangXem.ten} chưa đăng bài viết nào.
            </p>
          ) : (
            <div className="saved-posts-list">
              {baiVietCuaNguoiXem.map((bai) => (
                <div key={bai.ma} className="saved-post-item">
                  {bai.hinhAnh && (
                    <img
                      src={bai.hinhAnh}
                      alt={bai.noiDung}
                      className="saved-post-thumb"
                    />
                  )}
                  <div className="saved-post-info">
                    <strong>
                      {bai.tacGia} <span>· {bai.gioDang}</span>
                    </strong>
                    <p>{bai.noiDung}</p>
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
              onClick={khiMoCaiDat}
            >
              ⚙️ Cài đặt
            </button>
          </div>
        </div>

        {/* Ảnh đại diện chính + nút máy ảnh đổi ảnh đại diện + bong bóng trạng thái */}
        <div className="hero-avatar-wrap">
          <div
            className="yope-main-avatar"
            style={{ background: hoSo.mauNen }}
          >
            {hoSo.anhDaiDien ? (
              <img src={hoSo.anhDaiDien} alt={hoSo.ten} />
            ) : (
              <span>{hoSo.bieuTuong || hoSo.chuDaiDien}</span>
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
          <div className="status-speech-bubble">{hoSo.trangThai}</div>
        </div>

        {/* Tên hiển thị và tên tài khoản */}
        <div className="neon-name-tag">{hoSo.ten}</div>
        <p className="yope-handle">{hoSo.taiKhoan}</p>

        {/* Biểu mẫu sửa Tên & Bong bóng trạng thái (chỉ hiện khi dangSuaHoSo = true) */}
        {dangSuaHoSo && (
          <form className="yope-edit-form" onSubmit={xuLyLuuHoSo}>
            <div className="edit-field">
              <label>Tên hiển thị</label>
              <input
                type="text"
                value={oTenHienThi}
                onChange={(suKien) => setOTenHienThi(suKien.target.value)}
              />
            </div>
            <div className="edit-field">
              <label>Bong bóng trạng thái</label>
              <input
                type="text"
                value={oTrangThai}
                onChange={(suKien) => setOTrangThai(suKien.target.value)}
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
          className={`sub-tab-btn ${mucDangXem === "tuong" ? "active" : ""}`}
          onClick={() => datMucDangXem("tuong")}
        >
          🖼️ Tường kỷ niệm của tôi
        </button>
        <button
          type="button"
          className={`sub-tab-btn ${mucDangXem === "daLuu" ? "active" : ""}`}
          onClick={() => datMucDangXem("daLuu")}
        >
          🔖 Bài viết đã lưu ({baiVietDaLuu.length})
        </button>
      </div>

      {/* 3. HIỂN THỊ NỘI DUNG THEO MỤC ĐANG CHỌN (tuong hoặc daLuu) */}
      {mucDangXem === "tuong" ? (
        /* 3A. TƯỜNG HỒ SƠ (TƯỜNG KỶ NIỆM) */
        <div className="my-wall-section">
          {/* Tiêu đề & số lượng ảnh kỷ niệm */}
          <div className="wall-header-row">
            <h2 className="wall-art-title">TƯỜNG KỶ NIỆM</h2>
            <span className="wall-count-pill">
              {hoSo.anhTuong.length} kỷ niệm
            </span>
          </div>

          {/* Thanh nhập chú thích + nút chọn ảnh từ máy tải lên tường */}
          <div className="wall-upload-bar">
            <input
              type="text"
              placeholder="Nhập chú thích ngắn trước khi tải ảnh..."
              value={chuThichAnhTuong}
              onChange={(suKien) => setChuThichAnhTuong(suKien.target.value)}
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

          {/* Lưới ảnh kỷ niệm: duyệt từng ảnh trong hoSo.anhTuong */}
          <div className="scrapbook-grid">
            {hoSo.anhTuong.map((anh) => (
              <div
                key={anh.ma}
                className={`scrapbook-card ${
                  anh.kieuVien === "neon" ? "border-neon" : "border-white"
                }`}
                style={{ transform: `rotate(${anh.gocXoay}deg)` }}
              >
                {/* Bấm vào khung ảnh để mở chế độ phóng to */}
                <div
                  className="scrapbook-media"
                  onClick={() => setAnhPhongTo(anh)}
                  title="Bấm để phóng to ảnh"
                >
                  {anh.hinhAnh ? (
                    <img src={anh.hinhAnh} alt={anh.chuThich} />
                  ) : (
                    <div
                      className="scrapbook-placeholder"
                      style={{ background: anh.mauNen }}
                    >
                      <span>{anh.bieuTuong || "✨"}</span>
                    </div>
                  )}
                </div>

                {/* Chú thích, ngày đăng và nút xóa ảnh */}
                <div className="scrapbook-meta">
                  <div>
                    <strong>{anh.chuThich}</strong>
                    <span className="wall-date"> · {anh.ngay}</span>
                  </div>
                  <div className="wall-card-tools">
                    <button
                      type="button"
                      className="wall-tool-btn"
                      title="Xóa ảnh này"
                      onClick={() => xuLyXoaAnhTuong(anh.ma)}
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
          {baiVietDaLuu.length === 0 ? (
            <p className="empty-saved-text">
              Chưa có bài viết nào được lưu. Hãy bấm nút <strong>🔖 Lưu</strong>{" "}
              ở Trang chủ để lưu lại những bài hay nhé!
            </p>
          ) : (
            /* Duyệt từng bài viết đã lưu và cung cấp nút Bỏ lưu */
            <div className="saved-posts-list">
              {baiVietDaLuu.map((bai) => (
                <div key={bai.ma} className="saved-post-item">
                  {bai.hinhAnh && (
                    <img
                      src={bai.hinhAnh}
                      alt={bai.noiDung}
                      className="saved-post-thumb"
                    />
                  )}
                  <div className="saved-post-info">
                    <strong>
                      {bai.tacGia} <span>· {bai.gioDang}</span>
                    </strong>
                    <p>{bai.noiDung}</p>
                  </div>
                  <button
                    type="button"
                    className="btn-mini"
                    onClick={() => khiBoLuuBai(bai.ma)}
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
            onClick={(suKien) => suKien.stopPropagation()}
          >
            {/* Nút đóng ảnh phóng to */}
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setAnhPhongTo(null)}
            >
              ✕
            </button>
            {anhPhongTo.hinhAnh ? (
              <img src={anhPhongTo.hinhAnh} alt={anhPhongTo.chuThich} />
            ) : (
              <div
                className="lightbox-fallback"
                style={{ background: anhPhongTo.mauNen }}
              >
                {anhPhongTo.bieuTuong}
              </div>
            )}
            {/* Chú thích và ngày chụp bên dưới ảnh phóng to */}
            <div className="lightbox-caption">
              <strong>{anhPhongTo.chuThich}</strong>
              <span>{anhPhongTo.ngay}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default TrangCaNhan;
