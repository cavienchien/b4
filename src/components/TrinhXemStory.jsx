/* ============================================================================
   TỆP: src/components/TrinhXemStory.jsx — TRÌNH XEM TIN NỔI BẬT TOÀN MÀN HÌNH
   - Phát tin mượt mà với thanh thời gian phân đoạn 6 giây
   - Nút tạm dừng/tiếp tục, chuyển tin trái/phải, thả tim ràng buộc 1 lần
   ============================================================================ */
import { useEffect, useState } from "react";

function TrinhXemStory({
  stories,
  startIndex,
  likedStoryIds,
  onToggleLikeStory,
  onOpenProfile,
  onClose,
  onMarkViewed,
}) {
  const [chiSo, setChiSo] = useState(startIndex);
  const [tienTrinh, setTienTrinh] = useState(0);
  const [tamDung, setTamDung] = useState(false);

  const tinHienTai = stories[chiSo];
  const daThaTim = likedStoryIds.includes(tinHienTai.id);
  const hienCanhHai = tienTrinh >= 50 && Boolean(tinHienTai.frameB);

  useEffect(() => {
    onMarkViewed(tinHienTai.id);
  }, [tinHienTai.id, onMarkViewed]);

  // Thanh thời gian chạy tự động 6 giây / tin
  useEffect(() => {
    if (tamDung) return;
    const boDem = setInterval(() => {
      setTienTrinh((truoc) => {
        if (truoc >= 100) {
          if (chiSo < stories.length - 1) {
            setChiSo((i) => i + 1);
            return 0;
          }
          onClose();
          return 100;
        }
        return truoc + 2;
      });
    }, 120);
    return () => clearInterval(boDem);
  }, [tamDung, chiSo, stories.length, onClose]);

  function xuLyTinTruoc() {
    setTienTrinh(0);
    setChiSo((i) => (i > 0 ? i - 1 : 0));
  }

  function xuLyTinTiep() {
    setTienTrinh(0);
    if (chiSo < stories.length - 1) {
      setChiSo((i) => i + 1);
    } else {
      onClose();
    }
  }

  return (
    <div className="story-viewer-backdrop" onClick={onClose}>
      <div
        className="story-viewer-stage"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Thanh tiến trình phân đoạn ở đầu màn hình */}
        <div className="story-progress-bars">
          {stories.map((tin, idx) => (
            <div key={tin.id} className="story-bar-track">
              <div
                className="story-bar-fill"
                style={{
                  width:
                    idx < chiSo
                      ? "100%"
                      : idx === chiSo
                      ? `${tienTrinh}%`
                      : "0%",
                }}
              />
            </div>
          ))}
        </div>

        {/* Thông tin người đăng tin — bấm vào ảnh đại diện/tên để mở Trang cá nhân */}
        <div className="story-viewer-head">
          <button
            type="button"
            className="story-viewer-user story-viewer-user-btn"
            onClick={() => onOpenProfile && onOpenProfile(tinHienTai.authorId)}
            title={`Mở trang cá nhân của ${tinHienTai.fullName}`}
          >
            {tinHienTai.avatarImage ? (
              <img
                src={tinHienTai.avatarImage}
                alt={tinHienTai.fullName}
                className="avatar-circle avatar-sm avatar-img"
              />
            ) : (
              <div
                className="avatar-circle avatar-sm"
                style={{ background: tinHienTai.avatarBg }}
              >
                {tinHienTai.avatarText}
              </div>
            )}
            <div>
              <strong>{tinHienTai.fullName}</strong>
              <span>
                {tinHienTai.time} · 🎵 {tinHienTai.music}
              </span>
            </div>
          </button>

          <div className="story-head-btns">
            <button
              type="button"
              className="story-ctrl-btn"
              onClick={() => setTamDung((p) => !p)}
              title={tamDung ? "Tiếp tục" : "Tạm dừng"}
            >
              {tamDung ? "▶" : "❚❚"}
            </button>
            <button
              type="button"
              className="story-ctrl-btn"
              onClick={onClose}
              title="Đóng tin"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Nội dung ảnh / video ngắn của tin */}
        <div
          className={`story-media-canvas ${!tamDung ? "playing" : ""} effect-${
            tinHienTai.effect || "sparkle"
          }`}
        >
          <img
            src={tinHienTai.frameA}
            alt={tinHienTai.caption}
            className={`reel-poster-img scene-a ${
              !hienCanhHai ? "visible" : ""
            }`}
          />
          {tinHienTai.frameB && (
            <img
              src={tinHienTai.frameB}
              alt={`${tinHienTai.caption} cảnh 2`}
              className={`reel-poster-img scene-b ${
                hienCanhHai ? "visible" : ""
              }`}
            />
          )}
          <div className="reel-ambient-fx" aria-hidden="true" />
          <div className="reel-overlay-gradient" />

          {/* Vùng bấm chuyển tin trước / sau */}
          <button
            type="button"
            className="story-nav-zone prev"
            onClick={xuLyTinTruoc}
            aria-label="Tin trước"
          >
            ‹
          </button>
          <button
            type="button"
            className="story-nav-zone next"
            onClick={xuLyTinTiep}
            aria-label="Tin tiếp theo"
          >
            ›
          </button>

          <p className="story-caption-text">{tinHienTai.caption}</p>
        </div>

        {/* Chân trang tin: thông tin & nút thả tim */}
        <div className="story-viewer-footer">
          <span className="story-owner-note">
            {tinHienTai.authorId === "chau"
              ? "👀 Đang hiển thị tin của bạn"
              : `👀 Đang xem tin của ${tinHienTai.fullName}`}
          </span>

          <button
            type="button"
            className={`story-heart-btn ${daThaTim ? "liked" : ""}`}
            onClick={() => onToggleLikeStory(tinHienTai.id)}
            title={daThaTim ? "Bỏ tim tin này" : "Thả tim tin này"}
          >
            {daThaTim ? "❤️" : "🤍"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TrinhXemStory;
