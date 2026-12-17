/* ============================================================================
   TỆP: src/components/HopDangSuaBai.jsx — HỘP ĐĂNG & CHỈNH SỬA BÀI VIẾT
   Tính năng gồm:
   - Đăng bài mới hoặc chỉnh sửa bài viết đã đăng
   - Chọn ảnh / video từ thiết bị + 5 bộ lọc màu ảnh
   ============================================================================ */
import { useState } from "react";

const DANH_SACH_BO_LOC = [
  { id: "none", nhan: "Gốc", css: "none" },
  {
    id: "warm",
    nhan: "Ấm áp",
    css: "sepia(0.25) saturate(1.25) contrast(1.05)",
  },
  {
    id: "pastel",
    nhan: "Dịu nhẹ",
    css: "brightness(1.08) saturate(0.92) contrast(0.95)",
  },
  { id: "bw", nhan: "Đen trắng", css: "grayscale(1) contrast(1.12)" },
  { id: "vivid", nhan: "Rực rỡ", css: "saturate(1.45) contrast(1.08)" },
];

// Hộp đăng bài & chỉnh sửa bài viết
function HopDangSuaBai({ profile, editingPost, onClose, onSavePost }) {
  const [noiDung, setNoiDung] = useState(editingPost?.content || "");
  const [duongDanTep, setDuongDanTep] = useState(
    editingPost?.videoUrl || editingPost?.image || ""
  );
  const [loaiTep, setLoaiTep] = useState(
    editingPost?.videoUrl ? "video" : editingPost?.image ? "image" : ""
  );
  const [boLocAnh, setBoLocAnh] = useState(editingPost?.photoFilter || "none");

  // Chọn ảnh hoặc video từ thiết bị
  function xuLyChonTep(e) {
    const tep = e.target.files?.[0];
    if (!tep) return;
    const laVideo = tep.type.startsWith("video/");
    const boDoc = new FileReader();
    boDoc.onload = () => {
      setDuongDanTep(boDoc.result);
      setLoaiTep(laVideo ? "video" : "image");
    };
    boDoc.readAsDataURL(tep);
    e.target.value = "";
  }

  function xuLyGuiBai(e) {
    e.preventDefault();
    if (!noiDung.trim() && !duongDanTep) return;

    onSavePost({
      id: editingPost?.id || null,
      content: noiDung.trim(),
      image: loaiTep === "image" ? duongDanTep : "",
      videoUrl: loaiTep === "video" ? duongDanTep : "",
      photoFilter: loaiTep === "image" ? boLocAnh : "none",
    });
    onClose();
  }

  const boLocDangChon =
    DANH_SACH_BO_LOC.find((f) => f.id === boLocAnh) || DANH_SACH_BO_LOC[0];

  return (
    <div className="composer-backdrop" onClick={onClose}>
      <form
        className="composer-modal"
        onClick={(e) => e.stopPropagation()}
        onSubmit={xuLyGuiBai}
      >
        {/* Thanh đầu hộp đăng / chỉnh sửa */}
        <div className="composer-head">
          <button
            type="button"
            className="btn-link composer-cancel"
            onClick={onClose}
          >
            Hủy
          </button>
          <strong>
            {editingPost ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}
          </strong>
          <button type="submit" className="btn-link composer-submit">
            {editingPost ? "Lưu" : "Chia sẻ"}
          </button>
        </div>

        <div className="composer-body">
          {/* Thông tin tác giả */}
          <div className="composer-author">
            {profile.avatarImage ? (
              <img
                src={profile.avatarImage}
                alt={profile.name}
                className="avatar-circle avatar-img"
              />
            ) : (
              <div
                className="avatar-circle"
                style={{ background: profile.avatarBg }}
              >
                {profile.avatarText}
              </div>
            )}
            <div>
              <strong>{profile.name}</strong>
              <span>{profile.handle}</span>
            </div>
          </div>

          {/* Ô nhập nội dung */}
          <textarea
            rows={4}
            placeholder="Viết chú thích hoặc chia sẻ cảm nghĩ của bạn..."
            value={noiDung}
            onChange={(e) => setNoiDung(e.target.value)}
            autoFocus
          />

          {/* Xem trước ảnh / video & bộ lọc màu */}
          {duongDanTep && (
            <div className="composer-media-preview">
              {loaiTep === "video" ? (
                <video src={duongDanTep} controls className="composer-video" />
              ) : (
                <img
                  src={duongDanTep}
                  alt="Xem trước"
                  style={{ filter: boLocDangChon.css }}
                />
              )}
              <button
                type="button"
                className="remove-img-btn"
                onClick={() => {
                  setDuongDanTep("");
                  setLoaiTep("");
                  setBoLocAnh("none");
                }}
              >
                ✕ Gỡ tệp
              </button>

              {loaiTep === "image" && (
                <div className="composer-filters-row">
                  {DANH_SACH_BO_LOC.map((boLoc) => (
                    <button
                      key={boLoc.id}
                      type="button"
                      className={`sort-pill ${
                        boLocAnh === boLoc.id ? "active" : ""
                      }`}
                      onClick={() => setBoLocAnh(boLoc.id)}
                    >
                      {boLoc.nhan}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Thanh công cụ gắn Ảnh / Video */}
          <div className="composer-tools-bar">
            <label className="btn-ghost file-label">
              🖼️ Ảnh / Video
              <input
                type="file"
                accept="image/*,video/*"
                hidden
                onChange={xuLyChonTep}
              />
            </label>
          </div>
        </div>
      </form>
    </div>
  );
}

export default HopDangSuaBai;
