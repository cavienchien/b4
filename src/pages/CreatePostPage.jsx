/* ============================================================================
   TỆP: src/pages/CreatePostPage.jsx — TRANG ĐĂNG BÀI MỚI "/create" (BUỔI 10)
   - Tận dụng state viTriDinhKem nếu người dùng vừa chọn vị trí từ trang /map
   - Đăng bài thành công tự động điều hướng về Trang chủ "/" bằng useNavigate()
   ============================================================================ */
import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";

const MapView = lazy(() => import("../components/MapView"));

function CreatePostPage({
  hoSo,
  tacGiaDangChon,
  viTriDinhKem = null,
  khiBoViTriDinhKem,
  dangGuiBai = false,
  loiGuiBai = "",
  khiLuuBai,
}) {
  const [noiDung, setNoiDung] = useState("");
  const [chuDe, setChuDe] = useState("Chia sẻ");
  const [hinhAnh, setHinhAnh] = useState("");
  const [viTriChon, setViTriChon] = useState(viTriDinhKem || null);
  const [moBanDo, setMoBanDo] = useState(false);
  const [dangLayGps, setDangLayGps] = useState(false);
  const [loi, setLoi] = useState("");

  // Đồng bộ nếu người dùng vừa chọn vị trí từ trang /map rồi chuyển sang /create
  useEffect(() => {
    if (viTriDinhKem) {
      setViTriChon(viTriDinhKem);
    }
  }, [viTriDinhKem]);

  const nguoiDang = tacGiaDangChon || hoSo;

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
        setLoi(
          "Không lấy được vị trí GPS (hãy cấp quyền vị trí hoặc chọn trên bản đồ)."
        );
        setDangLayGps(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function xuLyChonAnh(suKien) {
    const tep = suKien.target.files?.[0];
    if (!tep) return;
    const boDoc = new FileReader();
    boDoc.onload = () => setHinhAnh(boDoc.result);
    boDoc.readAsDataURL(tep);
    suKien.target.value = "";
  }

  async function xuLyGuiBai(suKien) {
    suKien.preventDefault();
    if (dangGuiBai) return;
    if (!noiDung.trim() && !hinhAnh) {
      setLoi("Vui lòng nhập nội dung hoặc chọn hình ảnh trước khi đăng!");
      return;
    }

    setLoi("");
    const thanhCong = await khiLuuBai({
      ma: null,
      noiDung: noiDung.trim(),
      chuDe,
      hinhAnh,
      location: viTriChon || null,
    });
    if (thanhCong !== false) {
      setNoiDung("");
      setHinhAnh("");
      setViTriChon(null);
      setMoBanDo(false);
    }
  }

  return (
    <section className="panel-card router-page-card">
      <div className="router-page-header">
        <div>
          <h2>✍️ Đăng bài mới</h2>
          <p className="router-page-sub">
            Chia sẻ bài viết, hình ảnh hoặc đính kèm vị trí từ bản đồ cộng đồng.
          </p>
        </div>
        <Link to="/" className="btn-mini router-back-link">
          ← Về Trang chủ
        </Link>
      </div>

      <form className="create-page-form" onSubmit={xuLyGuiBai}>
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

        <div className="composer-topic-row">
          <label htmlFor="create-page-topic">Chủ đề:</label>
          <select
            id="create-page-topic"
            className="topic-select"
            value={chuDe}
            onChange={(suKien) => setChuDe(suKien.target.value)}
          >
            <option value="Học tập">Học tập</option>
            <option value="Công nghệ">Công nghệ</option>
            <option value="Chia sẻ">Chia sẻ</option>
          </select>
        </div>

        <textarea
          rows={5}
          placeholder="Bạn đang nghĩ gì? Nhập nội dung hoặc chọn thêm hình ảnh..."
          value={noiDung}
          onChange={(suKien) => {
            setNoiDung(suKien.target.value);
            if (loi) setLoi("");
          }}
        />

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

        {viTriChon && (
          <div className="composer-location-preview">
            <span>
              📍{" "}
              {viTriChon.placeName
                ? `${viTriChon.placeName} · `
                : "Đang đính kèm vị trí: "}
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

        {moBanDo && (
          <div className="composer-map-picker">
            <Suspense
              fallback={<p className="api-status-msg">Đang tải bản đồ...</p>}
            >
              <MapView onLocationChange={setViTriChon} />
            </Suspense>
            <p className="composer-map-hint">
              Nhấn lên bản đồ hoặc tìm địa điểm để gắn vị trí vào bài viết.
            </p>
          </div>
        )}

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
            onClick={() => setMoBanDo((v) => !v)}
          >
            {moBanDo ? "🗺️ Ẩn bản đồ" : "📍 Chọn trên bản đồ"}
          </button>
        </div>

        <div className="create-page-actions">
          <button
            type="submit"
            className="btn-primary"
            disabled={dangGuiBai}
          >
            {dangGuiBai ? "Đang gửi bài..." : "🚀 Đăng bài viết"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default CreatePostPage;
