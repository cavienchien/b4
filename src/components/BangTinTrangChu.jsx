/* ============================================================================
   TỆP: src/components/BangTinTrangChu.jsx — TRANG CHỦ BẢNG TIN MINI SPACE
   Gồm 2 thành phần rõ ràng:
   - TheBaiViet     : Hiển thị 1 bài viết (chữ + ảnh, 1 nút Thích rào cứng tối đa 1 lần,
                      nút Sửa, Xóa, Lưu và danh sách bình luận đơn giản)
   - BangTinTrangChu: Thanh mở hộp đăng bài + thanh bộ lọc tìm kiếm + danh sách TheBaiViet
   ============================================================================ */
import { useState } from "react";

// Thẻ hiển thị 1 bài viết (chỉ gồm chữ + ảnh, thích 1 lần, bình luận 1 cấp)
function TheBaiViet({
  baiViet,
  laBaiCuaToi,
  khiThichBai,
  khiNhanDupThich,
  khiLuuBai,
  khiThemBinhLuan,
  khiSuaBai,
  khiXoaBai,
}) {
  const [hieuUngTim, setHieuUngTim] = useState(false);
  const [noiDungBinhLuan, setNoiDungBinhLuan] = useState("");

  // Khi nhấp đúp vào ảnh: thích bài (tối đa 1 lần) và bật hiệu ứng tim bay
  function xuLyNhanDupAnh() {
    khiNhanDupThich(baiViet.ma);
    setHieuUngTim(true);
    setTimeout(() => setHieuUngTim(false), 650);
  }

  // Gửi bình luận mới lên App.jsx rồi làm trống ô nhập
  function xuLyGuiBinhLuan(suKien) {
    suKien.preventDefault();
    if (!noiDungBinhLuan.trim()) return;
    khiThemBinhLuan(baiViet.ma, noiDungBinhLuan.trim());
    setNoiDungBinhLuan("");
  }

  return (
    <article
      className="panel-card ig-post-card"
      id={`bai-viet-${baiViet.ma}`}
    >
      {/* Đầu bài viết: Ảnh đại diện + tên tác giả + giờ đăng */}
      <div className="ig-post-header">
        <div className="ig-author">
          <div className="fb-chat-avatar-wrap">
            {baiViet.anhDaiDien ? (
              <img
                src={baiViet.anhDaiDien}
                alt={baiViet.tacGia}
                className="avatar-circle avatar-img"
              />
            ) : (
              <div
                className="avatar-circle"
                style={{ background: baiViet.mauNen }}
              >
                {baiViet.chuDaiDien}
              </div>
            )}
          </div>
          <div>
            <strong>{baiViet.tacGia}</strong>
            <span className="ig-time">
              {baiViet.gioDang}
              {baiViet.chuDe ? ` · ${baiViet.chuDe}` : ""}
              {baiViet.daSua ? " · Đã chỉnh sửa" : ""}
            </span>
          </div>
        </div>
      </div>

      {/* Nội dung chữ của bài viết */}
      {baiViet.noiDung && <p className="post-body-text">{baiViet.noiDung}</p>}

      {/* Hình ảnh bài viết (nếu có) — hỗ trợ nhấp đúp thả tim */}
      {baiViet.hinhAnh && (
        <div
          className="ig-media-box"
          onDoubleClick={xuLyNhanDupAnh}
          title="Nhấp đúp vào ảnh để thích (tối đa 1 lần)"
        >
          <img
            src={baiViet.hinhAnh}
            alt={baiViet.noiDung || "Ảnh bài viết"}
            className="ig-post-img"
          />
          {hieuUngTim && <span className="double-click-heart">❤️</span>}
        </div>
      )}

      {/* Thống kê lượt thích & số bình luận */}
      <div className="fb-stats-row">
        <span className="fb-react-summary">
          <span>❤️ {baiViet.luotThich} lượt thích</span>
        </span>
        <span className="comment-count">
          {baiViet.binhLuan.length} bình luận
        </span>
      </div>

      {/* Hàng nút tương tác: Thích (tối đa 1 lần), Sửa, Xóa, Lưu */}
      <div className="ig-actions-row">
        <div className="ig-left-actions">
          {/* Nút Thích: bấm để thích (+1) hoặc bấm lại để bỏ thích (-1) */}
          <button
            type="button"
            className={`action-btn ${baiViet.daThich ? "reacted" : ""}`}
            style={
              baiViet.daThich
                ? {
                    color: "#e11d48",
                    borderColor: "#e11d4855",
                    background: "#e11d4816",
                  }
                : undefined
            }
            onClick={() => khiThichBai(baiViet.ma)}
            title={
              baiViet.daThich
                ? "Bấm lại để bỏ thích (tối đa 1 lượt/bài)"
                : "Bấm để thích bài viết này"
            }
          >
            {baiViet.daThich ? "❤️ Đã thích" : "🤍 Thích"}
          </button>

          {/* Nút Sửa: chỉ hiện với bài viết do chính bạn đăng */}
          {laBaiCuaToi && (
            <button
              type="button"
              className="action-btn"
              onClick={() => khiSuaBai(baiViet)}
              title="Chỉnh sửa bài viết này"
            >
              ✏️ Sửa
            </button>
          )}

          {/* Nút Xóa bài viết */}
          <button
            type="button"
            className="action-btn post-delete-btn"
            onClick={() => khiXoaBai(baiViet.ma)}
            title="Xóa bài viết này"
          >
            🗑️ Xóa
          </button>
        </div>

        {/* Nút Lưu bài viết vào mục Bài viết đã lưu ở Trang cá nhân */}
        <button
          type="button"
          className={`action-btn ${baiViet.daLuu ? "saved" : ""}`}
          onClick={() => khiLuuBai(baiViet.ma)}
          title="Lưu bài viết vào Trang cá nhân"
        >
          {baiViet.daLuu ? "🔖 Đã lưu" : "🔖 Lưu"}
        </button>
      </div>

      {/* Danh sách bình luận đơn giản */}
      {baiViet.binhLuan.length > 0 && (
        <div className="fb-comment-tree">
          {baiViet.binhLuan.map((mucBinhLuan) => (
            <div key={mucBinhLuan.ma} className="fb-comment-node">
              <div className="fb-comment-row">
                <div className="fb-cmt-avatar">
                  {mucBinhLuan.tacGia.slice(0, 1).toUpperCase()}
                </div>
                <div className="fb-cmt-body">
                  <div className="fb-cmt-bubble">
                    <strong>{mucBinhLuan.tacGia}</strong>
                    <p>{mucBinhLuan.noiDung}</p>
                  </div>
                  {mucBinhLuan.gioDang && (
                    <div className="fb-cmt-meta">
                      <span>{mucBinhLuan.gioDang}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Ô nhập bình luận mới */}
      <form className="ig-comment-form" onSubmit={xuLyGuiBinhLuan}>
        <input
          type="text"
          placeholder="Viết bình luận..."
          value={noiDungBinhLuan}
          onChange={(suKien) => setNoiDungBinhLuan(suKien.target.value)}
        />
        <button type="submit" className="btn-mini">
          Gửi
        </button>
      </form>
    </article>
  );
}

function BangTinTrangChu({
  hoSo,
  danhSachBaiViet,
  tongSoBai,
  nhanBoLoc,
  khiXoaBoLoc,
  khiMoDangBai,
  khiThichBai,
  khiNhanDupThich,
  khiLuuBai,
  khiThemBinhLuan,
  khiSuaBai,
  khiXoaBai,
  khiKhoiPhucBai,
}) {
  return (
    <section className="feed-container">
      {/* 1. Thanh mở hộp đăng bài */}
      <div className="panel-card compact-composer-bar">
        <div className="fb-chat-avatar-wrap">
          {hoSo.anhDaiDien ? (
            <img
              src={hoSo.anhDaiDien}
              alt={hoSo.ten}
              className="avatar-circle avatar-img"
            />
          ) : (
            <div
              className="avatar-circle"
              style={{ background: hoSo.mauNen }}
            >
              {hoSo.chuDaiDien}
            </div>
          )}
        </div>

        <button
          type="button"
          className="compact-composer-trigger"
          onClick={khiMoDangBai}
        >
          {hoSo.ten} ơi, viết bài mới hoặc chia sẻ hình ảnh...
        </button>

        <button
          type="button"
          className="btn-primary compact-post-btn"
          onClick={khiMoDangBai}
        >
          + Đăng
        </button>
      </div>

      {/* Thanh báo bộ lọc đang bật (khi tìm kiếm từ Thanh tiêu đề) */}
      {nhanBoLoc && (
        <div className="panel-card filter-banner">
          <span>{nhanBoLoc}</span>
          <button type="button" className="btn-mini" onClick={khiXoaBoLoc}>
            ✕ Xóa bộ lọc
          </button>
        </div>
      )}

      {/* 2. Danh sách bài viết (hoặc thông báo trống + nút khôi phục mẫu) */}
      {danhSachBaiViet.length > 0 ? (
        <div className="post-list">
          {danhSachBaiViet.map((bai) => (
            <TheBaiViet
              key={bai.ma}
              baiViet={bai}
              laBaiCuaToi={
                !bai.maTacGia ||
                bai.maTacGia === "chau" ||
                bai.tacGia === hoSo.ten
              }
              khiThichBai={khiThichBai}
              khiNhanDupThich={khiNhanDupThich}
              khiLuuBai={khiLuuBai}
              khiThemBinhLuan={khiThemBinhLuan}
              khiSuaBai={khiSuaBai}
              khiXoaBai={khiXoaBai}
            />
          ))}
        </div>
      ) : (
        /* Trạng thái khi danh sách bài viết đang rỗng */
        <div className="panel-card empty-box">
          <p>
            {nhanBoLoc
              ? "Không tìm thấy bài viết nào khớp với bộ lọc hiện tại."
              : `Hiện chưa có bài viết nào (${tongSoBai} bài).`}
          </p>
          {!nhanBoLoc && (
            <button
              type="button"
              className="btn-primary"
              onClick={khiKhoiPhucBai}
            >
              ↺ Khôi phục lại danh sách bài viết mẫu
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default BangTinTrangChu;
