/* ============================================================================
   TỆP: src/components/HopDangSuaBai.jsx — HỘP ĐĂNG & CHỈNH SỬA BÀI VIẾT
   Chức năng chính (tối giản):
   - Viết chữ và/hoặc chọn 1 hình ảnh từ máy tính
   - Dùng chung cho cả Đăng bài mới và Chỉnh sửa bài đã đăng
   ============================================================================ */
import { useState } from "react";

function HopDangSuaBai({
  hoSo,
  tacGiaDangChon,
  baiDangSua,
  viTriDinhKem = null,
  khiBoViTriDinhKem,
  dangGuiBai = false,
  loiGuiBai = "",
  khiDong,
  khiLuuBai,
}) {
  const [noiDung, setNoiDung] = useState(baiDangSua?.noiDung || "");
  const [chuDe, setChuDe] = useState(baiDangSua?.chuDe || "Chia sẻ");
  const [hinhAnh, setHinhAnh] = useState(baiDangSua?.hinhAnh || "");
  const [loi, setLoi] = useState("");

  // Đọc hình ảnh người dùng chọn từ máy tính thành chuỗi Base64 để hiển thị & lưu
  function xuLyChonAnh(suKien) {
    const tep = suKien.target.files?.[0];
    if (!tep) return;
    const boDoc = new FileReader();
    boDoc.onload = () => setHinhAnh(boDoc.result);
    boDoc.readAsDataURL(tep);
    suKien.target.value = "";
  }

  // Gửi dữ liệu bài viết (chữ / ảnh) lên App.jsx qua callback async khiLuuBai
  // Chỉ đóng & reset Form khi gửi thành công (giữ nguyên nội dung nếu POST lỗi để thử lại)
  async function xuLyGuiBai(suKien) {
    suKien.preventDefault();
    if (dangGuiBai) return;
    if (!noiDung.trim() && !hinhAnh) {
      setLoi("Vui lòng nhập nội dung hoặc chọn hình ảnh trước khi đăng!");
      return;
    }

    setLoi("");
    const thanhCong = await khiLuuBai({
      ma: baiDangSua?.ma || null,
      noiDung: noiDung.trim(),
      chuDe,
      hinhAnh,
      location: baiDangSua ? baiDangSua.location || null : viTriDinhKem || null,
    });
    if (thanhCong !== false) {
      setNoiDung("");
      setHinhAnh("");
      khiDong();
    }
  }

  return (
    /* Lớp nền tối phủ màn hình — bấm ra ngoài để đóng hộp */
    <div className="composer-backdrop" onClick={khiDong}>
      {/* Khung biểu mẫu đăng / chỉnh sửa (chặn nổi bọt để bấm bên trong không bị đóng) */}
      <form
        className="composer-modal"
        onClick={(suKien) => suKien.stopPropagation()}
        onSubmit={xuLyGuiBai}
      >
        {/* Thanh đầu hộp: nút Hủy, tiêu đề và nút Đăng / Lưu */}
        <div className="composer-head">
          <button
            type="button"
            className="btn-link composer-cancel"
            onClick={khiDong}
          >
            Hủy
          </button>
          <strong>
            {baiDangSua ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}
          </strong>
          <button
            type="submit"
            className="btn-link composer-submit"
            disabled={dangGuiBai}
          >
            {dangGuiBai ? "Đang gửi..." : baiDangSua ? "Lưu" : "Đăng"}
          </button>
        </div>

        <div className="composer-body">
          {/* Thông tin người đang đăng bài */}
          {(() => {
            const nguoiDang = baiDangSua ? hoSo : tacGiaDangChon || hoSo;
            return (
              <div className="composer-author">
                {nguoiDang.anhDaiDien ? (
                  <img
                    src={nguoiDang.anhDaiDien}
                    alt={nguoiDang.ten}
                    className="avatar-circle avatar-img"
                  />
                ) : (
                  <div
                    className="avatar-circle"
                    style={{ background: nguoiDang.mauNen }}
                  >
                    {nguoiDang.chuDaiDien}
                  </div>
                )}
                <div>
                  <strong>{nguoiDang.ten}</strong>
                  <span>{nguoiDang.taiKhoan}</span>
                </div>
              </div>
            );
          })()}

          {/* Chọn chủ đề bài viết */}
          <div className="composer-topic-row">
            <label htmlFor="composer-topic">Chủ đề:</label>
            <select
              id="composer-topic"
              className="topic-select"
              value={chuDe}
              onChange={(suKien) => setChuDe(suKien.target.value)}
            >
              <option value="Học tập">Học tập</option>
              <option value="Công nghệ">Công nghệ</option>
              <option value="Chia sẻ">Chia sẻ</option>
            </select>
          </div>

          {/* Ô nhập nội dung chữ của bài viết */}
          <textarea
            rows={4}
            placeholder="Bạn đang nghĩ gì? Nhập chữ hoặc chọn thêm hình ảnh..."
            value={noiDung}
            onChange={(suKien) => {
              setNoiDung(suKien.target.value);
              if (loi) setLoi("");
            }}
            autoFocus
          />

          {/* Trạng thái đang gửi POST và thông báo lỗi validation / API */}
          {dangGuiBai && (
            <p className="api-status-msg" role="status">
              Đang gửi bài viết...
            </p>
          )}
          {loi && (
            <p className="composer-error" role="alert">
              {loi}
            </p>
          )}
          {loiGuiBai && (
            <p className="composer-error" role="alert">
              {loiGuiBai}
            </p>
          )}

          {/* Khung xem trước ảnh đã chọn + nút Gỡ ảnh */}
          {hinhAnh && (
            <div className="composer-media-preview">
              <img src={hinhAnh} alt="Xem trước ảnh bài viết" />
              <button
                type="button"
                className="remove-img-btn"
                onClick={() => setHinhAnh("")}
              >
                ✕ Gỡ ảnh
              </button>
            </div>
          )}

          {/* Vị trí đính kèm từ Mapbox (nếu người dùng bấm "Sử dụng vị trí này cho bài đăng") */}
          {!baiDangSua && viTriDinhKem && (
            <div className="composer-location-preview">
              <span>
                📍 Đã đính kèm vị trí: {viTriDinhKem.lat.toFixed(5)},{" "}
                {viTriDinhKem.lng.toFixed(5)}
              </span>
              <button
                type="button"
                className="btn-mini"
                onClick={khiBoViTriDinhKem}
              >
                Bỏ vị trí
              </button>
            </div>
          )}

          {/* Nút chọn tệp hình ảnh từ máy tính */}
          <div className="composer-tools-bar">
            <label className="btn-ghost file-label">
              🖼️ Chọn hình ảnh
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={xuLyChonAnh}
              />
            </label>
          </div>
        </div>
      </form>
    </div>
  );
}

export default HopDangSuaBai;
