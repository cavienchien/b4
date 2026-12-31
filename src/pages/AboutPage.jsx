/* ============================================================================
   TỆP: src/pages/AboutPage.jsx — TRANG GIỚI THIỆU "/about" (BUỔI 10)
   - Giới thiệu dự án MINI SPACE · Letters Social Mini 5.0
   - Có sẵn link demo dẫn tới Gmail để bạn dễ dàng thay bằng đường dẫn khác sau
   ============================================================================ */
import { Link } from "react-router-dom";

// Thay đường dẫn bên dưới khi bạn có link chính thức
const DEMO_EXTERNAL_LINK = "https://www.google.com";

const KIEN_THUC_DA_HOC = [
  "Component & Props",
  "State & cập nhật bất biến",
  "Form (Controlled, Validation)",
  "Conditional Rendering",
  "useEffect & Lifecycle",
  "REST API (GET, POST, AbortController)",
  "Bản đồ Mapbox & Geocoder",
  "React Router & SPA",
];

function AboutPage() {
  return (
    <section className="panel-card router-page-card about-page">
      <div className="router-page-header">
        <div>
          <h2>✨ Giới thiệu ứng dụng</h2>
          <p className="router-page-sub">
            MINI SPACE · Letters Social Mini 5.0 — Dự án thực hành môn Ứng dụng Web
          </p>
        </div>
        <Link to="/" className="btn-mini router-back-link">
          ← Về Trang chủ
        </Link>
      </div>

      <div className="about-intro-box">
        <p>
          <strong>MINI SPACE (Letters Social Mini 5.0)</strong> là ứng dụng mạng xã
          hội thu nhỏ được xây dựng bằng <strong>React + Vite</strong>, nâng cấp
          xuyên suốt từ Buổi 5 đến Buổi 10 với kiến trúc Single Page Application
          (SPA) sử dụng <code>react-router-dom</code>.
        </p>
      </div>

      {/* Khối liên kết demo (hiện trỏ tới Google — bạn có thể thay URL ở DEMO_EXTERNAL_LINK) */}
      <div className="about-demo-card">
        <div className="about-demo-text">
          <strong>🌐 Liên kết trang web / Demo</strong>
          <p>
            Mở liên kết demo trực tiếp trong tab mới (hiện đang trỏ sẵn tới
            Google, có thể thay thế đường dẫn bất cứ lúc nào).
          </p>
        </div>
        <a
          href={DEMO_EXTERNAL_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary about-demo-btn"
        >
          🌐 Mở Google (Demo) ↗
        </a>
      </div>

      <div className="about-section">
        <h3>📚 Các kỹ thuật React đã áp dụng</h3>
        <ul className="about-tags-grid">
          {KIEN_THUC_DA_HOC.map((muc) => (
            <li key={muc} className="about-tag-pill">
              ✓ {muc}
            </li>
          ))}
        </ul>
      </div>

      <div className="about-meta-footer">
        <span>👩‍💻 Nhà phát triển: Châu Ngọc Minh Thư · MSSV: 501250493</span>
        <span>🚀 Phiên bản: Letters Social Mini 5.0</span>
      </div>
    </section>
  );
}

export default AboutPage;
