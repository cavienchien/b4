/* ============================================================================
   TỆP: src/components/MapView.jsx — BẢN ĐỒ MAPBOX & TÌM KIẾM ĐỊA ĐIỂM (BUỔI 9)
   Tóm tắt nhanh để dễ nhớ khi trả lời giảng viên:
   - useRef giữ thẻ div chứa bản đồ (containerRef) và các đối tượng của Mapbox
     (mapRef, markerRef) mà KHÔNG làm component re-render lại.
   - useEffect 1: luôn cập nhật callback mới nhất vào callbackRef.
   - useEffect 2: khởi tạo bản đồ Mapbox 1 lần, thêm nút zoom, ghim Marker,
     thêm ô tìm kiếm địa điểm (Geocoder), bắt sự kiện click & dọn dẹp (cleanup)
     khi ẩn bản đồ bằng map.remove() để tránh 2 bản đồ chồng lên nhau.
   - Lưu ý: Tọa độ trong Mapbox luôn theo thứ tự [lng, lat] (kinh độ, vĩ độ).
   ============================================================================ */
import { memo, useEffect, useRef } from "react";
import * as mapboxgl from "mapbox-gl/esm";
import "mapbox-gl/dist/mapbox-gl.css";
import MapboxGeocoder from "@mapbox/mapbox-gl-geocoder";
import "@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css";

// Tọa độ copy từ Google Maps: 10.762622, 106.660172
// Sau khi đảo lại thành [kinh độ, vĩ độ]:
const HCM = [106.660172, 10.762622];

function MapView({ onLocationChange, focusLocation = null }) {
  // Ref trỏ tới thẻ <div> thật trong DOM để Mapbox vẽ bản đồ vào đây
  const containerRef = useRef(null);
  // Ref giữ instance của bản đồ và ghim (Marker)
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  // Ref giữ hàm callback mới nhất từ App để tránh closure cũ khi click
  const callbackRef = useRef(onLocationChange);

  // Đọc Public Token từ file .env.local (biến bắt đầu bằng VITE_ mới dùng được ở front-end)
  // Token thật của Mapbox luôn có dạng JWT gồm 3 phần: pk.eyJ...
  const token = (import.meta.env.VITE_MAPBOX_TOKEN || "").trim();
  const isTokenValid =
    token.startsWith("pk.") &&
    token !== "pk.DAN_TOKEN_PUBLIC_CUA_BAN" &&
    token.split(".").length >= 3;

  // Luôn đồng bộ hàm onLocationChange mới nhất vào callbackRef
  useEffect(() => {
    callbackRef.current = onLocationChange;
  }, [onLocationChange]);

  // Khởi tạo bản đồ Mapbox và dọn dẹp khi component bị ẩn (unmount)
  useEffect(() => {
    // Nếu thiếu token hoặc đang dùng token mẫu thì dừng lại, tránh crash cả app
    if (!isTokenValid || !containerRef.current) return;

    // 1. Tạo bản đồ Mapbox (tối ưu hiệu năng: tắt fade/antialias để giảm lag GPU)
    const map = new mapboxgl.Map({
      accessToken: token,
      container: containerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: HCM,
      zoom: 11,
      fadeDuration: 0,
      antialias: false,
    });
    mapRef.current = map;

    // 2. Thêm nút điều khiển phóng to / thu nhỏ / xoay bản đồ & định vị GPS
    map.addControl(new mapboxgl.NavigationControl());
    const geolocate = new mapboxgl.GeolocateControl({
      positionOptions: { enableHighAccuracy: true },
      trackUserLocation: false,
      showUserLocation: true,
    });
    map.addControl(geolocate);

    function handleGeolocate(event) {
      const { longitude: lng, latitude: lat } = event.coords;
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat, placeName: "Vị trí hiện tại của bạn" });
    }
    geolocate.on("geolocate", handleGeolocate);

    // 3. Tạo ghim (Marker) màu đỏ mặc định tại trung tâm TP.HCM
    const startCoords = focusLocation
      ? [focusLocation.lng, focusLocation.lat]
      : HCM;
    const marker = new mapboxgl.Marker({ color: "#e63946" })
      .setLngLat(startCoords)
      .addTo(map);
    markerRef.current = marker;
    if (focusLocation) {
      map.setCenter(startCoords);
      map.setZoom(14);
    }

    // 4. Thêm ô tìm kiếm địa điểm (Bài 4 — đặt SAU khi đã tạo marker)
    let geocoder = null;
    function handleGeocodeResult(event) {
      const [lng, lat] = event.result.center;
      const placeName = event.result.place_name || "";
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat, placeName });
    }
    try {
      geocoder = new MapboxGeocoder({
        accessToken: token,
        mapboxgl,
        marker: false, // Tắt marker mặc định của geocoder để dùng chung marker màu đỏ ở trên
        placeholder: "Tìm địa điểm tại Việt Nam...",
      });
      map.addControl(geocoder, "top-left");
      geocoder.on("result", handleGeocodeResult);
    } catch (err) {
      console.warn("Không khởi tạo được Geocoder:", err);
    }

    // 5. Khi người dùng nhấn (click) lên bản đồ -> dời ghim và báo tọa độ về App
    function selectPoint(event) {
      const { lng, lat } = event.lngLat;
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat });
    }
    map.on("click", selectPoint);

    // 6. Cleanup: chạy khi ẩn bản đồ (unmount) để gỡ sự kiện và giải phóng bộ nhớ
    return () => {
      geolocate.off("geolocate", handleGeolocate);
      geocoder?.off("result", handleGeocodeResult);
      map.off("click", selectPoint);
      marker.remove();
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [isTokenValid, token]);

  // Khi bấm xem vị trí từ 1 bài viết -> bay mượt tới tọa độ đó và dời ghim
  useEffect(() => {
    if (!focusLocation || !mapRef.current || !markerRef.current) return;
    const coords = [focusLocation.lng, focusLocation.lat];
    markerRef.current.setLngLat(coords);
    mapRef.current.flyTo({ center: coords, zoom: 14, duration: 700 });
  }, [focusLocation]);

  // Nếu chưa cấu hình token hợp lệ thì hiện thông báo rõ ràng, phần còn lại của app vẫn chạy bình thường
  if (!isTokenValid) {
    return (
      <p className="composer-error" role="alert">
        Chưa cấu hình VITE_MAPBOX_TOKEN hợp lệ trong file .env.local (hiện đang là token mẫu hoặc trống).
      </p>
    );
  }

  return (
    <div
      ref={containerRef}
      className="map-container"
      aria-label="Bản đồ chọn vị trí"
    />
  );
}

export default memo(MapView);
