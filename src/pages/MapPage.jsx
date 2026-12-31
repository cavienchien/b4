/* ============================================================================
   TỆP: src/pages/MapPage.jsx — TRANG BẢN ĐỒ CỘNG ĐỒNG "/map" (BUỔI 10)
   - Hiển thị bản đồ Mapbox + tìm kiếm địa điểm (Geocoder)
   - Chọn vị trí và chuyển thẳng sang "/create" để đính kèm vào bài đăng mới
   ============================================================================ */
import { lazy, Suspense } from "react";

const MapView = lazy(() => import("../components/MapView"));

function MapPage({ selectedLocation, onChooseLocation, onUseForPost }) {
  return (
    <section className="panel-card map-panel router-page-card">
      <div className="router-page-header">
        <div>
          <h2>🗺️ Bản đồ cộng đồng</h2>
          <p className="router-page-sub">
            Nhấn lên bản đồ hoặc dùng ô tìm kiếm để chọn địa điểm.
          </p>
        </div>
      </div>

      <Suspense
        fallback={<p className="api-status-msg">Đang tải bản đồ...</p>}
      >
        <MapView onLocationChange={onChooseLocation} />
      </Suspense>

      {selectedLocation ? (
        <div className="map-selected-info">
          <p>
            Đã chọn: {selectedLocation.lat.toFixed(5)},{" "}
            {selectedLocation.lng.toFixed(5)}
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={onUseForPost}
          >
            📍 Sử dụng vị trí này cho bài đăng
          </button>
        </div>
      ) : (
        <p className="map-hint-text">
          Nhấn bản đồ hoặc tìm địa điểm để chọn vị trí.
        </p>
      )}
    </section>
  );
}

export default MapPage;
