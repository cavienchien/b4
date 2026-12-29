/* ============================================================================
   TỆP: src/components/HopDangSuaBai.jsx — HỘP ĐĂNG & CHỈNH SỬA BÀI VIẾT
   Chức năng chính (tối giản):
   - Viết chữ và/hoặc chọn 1 hình ảnh từ máy tính
   - Dùng chung cho cả Đăng bài mới và Chỉnh sửa bài đã đăng
   ============================================================================ */
import { lazy, Suspense, useState } from "react";

const MapView = lazy(() => import("./MapView"));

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
  const [viTriChon, setViTriChon] = useState(
    baiDangSua ? baiDangSua.location || null : viTriDinhKem || null
  );
  const [moBanDoChonViTri, setMoBanDoChonViTri] = useState(false);
  const [dangLayGps, setDangLayGps] = useState(false);
  const [loi, setLoi] = useState("");

  // Lấy nhanh tọa độ GPS hiện tại của trình duyệt (1 click)
  function xuLyLayViTriHienTai() {
    if (!navigator.geolocation) {
      setLoi("Trình duyệt không hỗ trợ định vị GPS.");
      return;
    }
    setDangLayGps(true);
    setLoi("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setViTriChon({
          lng: pos.coords.longitude,
          lat: pos.coords.latitude,
          placeName: "Vị trí hiện tại của bạn",
        });
        setDangLayGps(false);
      },
      () => {
        setLoi("Không lấy được vị trí GPS (hãy cấp quyền vị trí hoặc chọn trên bản đồ).");
        setDangLayGps(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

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
      location: viTriChon || null,
    });
    if (thanhCong !== false) {
      setNoiDung("");
      setHinhAnh("");
      setViTriChon(null);
      setMoBanDoChonViTri(false);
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

          {/* Vị trí đính kèm từ Mapbox (chọn từ bản đồ trang chủ hoặc ngay trong hộp đăng bài) */}
          {viTriChon && (
            <div className="composer-location-preview">
              <span>
                📍{" "}
                {viTriChon.placeName
                  ? `${viTriChon.placeName} · `
                  : "Đã đính kèm vị trí: "}
                {viTriChon.lat.toFixed(5)}, {viTriChon.lng.toFixed(5)}
              </span>
              <button
                type="button"
                className="btn-mini"
                onClick={() => {
                  setViTriChon(null);
                  khiBoViTriDinhKem?.();
                }}
              >
                Bỏ vị trí
              </button>
            </div>
          )}

          {/* Bản đồ mini ngay trong hộp đăng bài để chọn vị trí trực tiếp */}
          {moBanDoChonViTri && (
            <div className="composer-map-picker">
              <Suspense
                fallback={
                  <p className="api-status-msg">Đang tải bản đồ chọn vị trí...</p>
                }
              >
                <MapView
                  onLocationChange={setViTriChon}
                  focusLocation={viTriChon}
                />
              </Suspense>
              <p className="composer-map-hint">
                Nhấn lên bản đồ hoặc tìm địa điểm để gắn vị trí vào bài viết.
              </p>
            </div>
          )}

          {/* Thanh công cụ: Chọn hình ảnh, Vị trí hiện tại & Chọn trên bản đồ */}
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
            <button
              type="button"
              className="btn-ghost"
              onClick={xuLyLayViTriHienTai}
              disabled={dangLayGps}
            >
              {dangLayGps ? "⏳ Đang định vị..." : "🎯 Vị trí hiện tại"}
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setMoBanDoChonViTri((v) => !v)}
            >
              {moBanDoChonViTri ? "🗺️ Ẩn bản đồ" : "📍 Chọn trên bản đồ"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default HopDangSuaBai;
