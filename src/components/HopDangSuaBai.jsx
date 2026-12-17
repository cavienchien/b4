/* ============================================================================
   TỆP: src/components/HopDangSuaBai.jsx — HỘP ĐĂNG & CHỈNH SỬA BÀI VIẾT
   Chức năng chính (tối giản):
   - Viết chữ và/hoặc chọn 1 hình ảnh từ máy tính
   - Dùng chung cho cả Đăng bài mới và Chỉnh sửa bài đã đăng
   ============================================================================ */
import { useState } from "react";

function HopDangSuaBai({ profile, editingPost, onClose, onSavePost }) {
  const [noiDung, setNoiDung] = useState(editingPost?.content || "");
  const [hinhAnh, setHinhAnh] = useState(editingPost?.image || "");

  // Đọc hình ảnh người dùng chọn từ máy tính thành chuỗi Base64 để hiển thị & lưu
  function xuLyChonAnh(e) {
    const tep = e.target.files?.[0];
    if (!tep) return;
    const boDoc = new FileReader();
    boDoc.onload = () => setHinhAnh(boDoc.result);
    boDoc.readAsDataURL(tep);
    e.target.value = "";
  }

  // Gửi dữ liệu bài viết (chữ / ảnh) lên App.jsx qua callback onSavePost
  function xuLyGuiBai(e) {
    e.preventDefault();
    if (!noiDung.trim() && !hinhAnh) return;

    onSavePost({
      id: editingPost?.id || null,
      content: noiDung.trim(),
      image: hinhAnh,
    });
    onClose();
  }

  return (
    /* Lớp nền tối phủ màn hình — bấm ra ngoài để đóng hộp */
    <div className="composer-backdrop" onClick={onClose}>
      {/* Khung biểu mẫu đăng / chỉnh sửa (chặn nổi bọt để bấm bên trong không bị đóng) */}
      <form
        className="composer-modal"
        onClick={(e) => e.stopPropagation()}
        onSubmit={xuLyGuiBai}
      >
        {/* Thanh đầu hộp: nút Hủy, tiêu đề và nút Đăng / Lưu */}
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
            {editingPost ? "Lưu" : "Đăng"}
          </button>
        </div>

        <div className="composer-body">
          {/* Thông tin người đang đăng bài */}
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

          {/* Ô nhập nội dung chữ của bài viết */}
          <textarea
            rows={4}
            placeholder="Bạn đang nghĩ gì? Nhập chữ hoặc chọn thêm hình ảnh..."
            value={noiDung}
            onChange={(e) => setNoiDung(e.target.value)}
            autoFocus
          />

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
