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
  post,
  isOwnPost,
  onToggleLike,
  onDoubleLike,
  onToggleSave,
  onAddComment,
  onEditPost,
  onDeletePost,
}) {
  const [hieuUngTim, setHieuUngTim] = useState(false);
  const [noiDungBinhLuan, setNoiDungBinhLuan] = useState("");

  function xuLyNhanDupAnh() {
    onDoubleLike(post.id);
    setHieuUngTim(true);
    setTimeout(() => setHieuUngTim(false), 650);
  }

  function xuLyGuiBinhLuan(e) {
    e.preventDefault();
    if (!noiDungBinhLuan.trim()) return;
    onAddComment(post.id, noiDungBinhLuan.trim());
    setNoiDungBinhLuan("");
  }

  return (
    <article className="panel-card ig-post-card" id={`post-${post.id}`}>
      {/* Đầu bài viết: Ảnh đại diện + tên tác giả + giờ đăng */}
      <div className="ig-post-header">
        <div className="ig-author">
          <div className="fb-chat-avatar-wrap">
            {post.avatarImage ? (
              <img
                src={post.avatarImage}
                alt={post.author}
                className="avatar-circle avatar-img"
              />
            ) : (
              <div
                className="avatar-circle"
                style={{ background: post.avatarBg }}
              >
                {post.avatarText}
              </div>
            )}
          </div>
          <div>
            <strong>{post.author}</strong>
            <span className="ig-time">
              {post.time}
              {post.topic ? ` · ${post.topic}` : ""}
              {post.edited ? " · Đã chỉnh sửa" : ""}
            </span>
          </div>
        </div>
      </div>

      {/* Nội dung chữ */}
      {post.content && <p className="post-body-text">{post.content}</p>}

      {/* Hình ảnh bài viết (nếu có) */}
      {post.image && (
        <div
          className="ig-media-box"
          onDoubleClick={xuLyNhanDupAnh}
          title="Nhấp đúp vào ảnh để thích (tối đa 1 lần)"
        >
          <img
            src={post.image}
            alt={post.content || "Ảnh bài viết"}
            className="ig-post-img"
          />
          {hieuUngTim && <span className="double-click-heart">❤️</span>}
        </div>
      )}

      {/* Thống kê lượt thích & số bình luận */}
      <div className="fb-stats-row">
        <span className="fb-react-summary">
          <span>❤️ {post.likes} lượt thích</span>
        </span>
        <span className="comment-count">{post.comments.length} bình luận</span>
      </div>

      {/* Hàng nút tương tác: Thích (tối đa 1 lần), Sửa, Xóa, Lưu */}
      <div className="ig-actions-row">
        <div className="ig-left-actions">
          {/* Nút Thích: bấm để thích (+1) hoặc bấm lại để bỏ thích (-1) */}
          <button
            type="button"
            className={`action-btn ${post.liked ? "reacted" : ""}`}
            style={
              post.liked
                ? {
                    color: "#e11d48",
                    borderColor: "#e11d4855",
                    background: "#e11d4816",
                  }
                : undefined
            }
            onClick={() => onToggleLike(post.id)}
            title={
              post.liked
                ? "Bấm lại để bỏ thích (tối đa 1 lượt/bài)"
                : "Bấm để thích bài viết này"
            }
          >
            {post.liked ? "❤️ Đã thích" : "🤍 Thích"}
          </button>

          {/* Nút Sửa: chỉ hiện với bài viết do chính bạn đăng */}
          {isOwnPost && (
            <button
              type="button"
              className="action-btn"
              onClick={() => onEditPost(post)}
              title="Chỉnh sửa bài viết này"
            >
              ✏️ Sửa
            </button>
          )}

          {/* Nút Xóa bài viết */}
          <button
            type="button"
            className="action-btn post-delete-btn"
            onClick={() => onDeletePost(post.id)}
            title="Xóa bài viết này"
          >
            🗑️ Xóa
          </button>
        </div>

        {/* Nút Lưu bài viết vào mục Bài viết đã lưu ở Trang cá nhân */}
        <button
          type="button"
          className={`action-btn ${post.saved ? "saved" : ""}`}
          onClick={() => onToggleSave(post.id)}
          title="Lưu bài viết vào Trang cá nhân"
        >
          {post.saved ? "🔖 Đã lưu" : "🔖 Lưu"}
        </button>
      </div>

      {/* Danh sách bình luận đơn giản */}
      {post.comments.length > 0 && (
        <div className="fb-comment-tree">
          {post.comments.map((cmt) => (
            <div key={cmt.id} className="fb-comment-node">
              <div className="fb-comment-row">
                <div className="fb-cmt-avatar">
                  {cmt.author.slice(0, 1).toUpperCase()}
                </div>
                <div className="fb-cmt-body">
                  <div className="fb-cmt-bubble">
                    <strong>{cmt.author}</strong>
                    <p>{cmt.text}</p>
                  </div>
                  {cmt.time && (
                    <div className="fb-cmt-meta">
                      <span>{cmt.time}</span>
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
          onChange={(e) => setNoiDungBinhLuan(e.target.value)}
        />
        <button type="submit" className="btn-mini">
          Gửi
        </button>
      </form>
    </article>
  );
}

function BangTinTrangChu({
  profile,
  posts,
  totalCount,
  activeFilterLabel,
  onClearFilter,
  onOpenComposer,
  onToggleLike,
  onDoubleLike,
  onToggleSave,
  onAddComment,
  onEditPost,
  onDeletePost,
  onRestorePosts,
}) {
  return (
    <section className="feed-container">
      {/* 1. Thanh mở hộp đăng bài */}
      <div className="panel-card compact-composer-bar">
        <div className="fb-chat-avatar-wrap">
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
        </div>

        <button
          type="button"
          className="compact-composer-trigger"
          onClick={onOpenComposer}
        >
          {profile.name} ơi, viết bài mới hoặc chia sẻ hình ảnh...
        </button>

        <button
          type="button"
          className="btn-primary compact-post-btn"
          onClick={onOpenComposer}
        >
          + Đăng
        </button>
      </div>

      {/* Thanh báo bộ lọc đang bật (khi tìm kiếm từ Thanh tiêu đề) */}
      {activeFilterLabel && (
        <div className="panel-card filter-banner">
          <span>{activeFilterLabel}</span>
          <button type="button" className="btn-mini" onClick={onClearFilter}>
            ✕ Xóa bộ lọc
          </button>
        </div>
      )}

      {/* 2. Danh sách bài viết (hoặc thông báo trống + nút khôi phục mẫu) */}
      {posts.length > 0 ? (
        <div className="post-list">
          {posts.map((post) => (
            <TheBaiViet
              key={post.id}
              post={post}
              isOwnPost={
                !post.authorId ||
                post.authorId === "chau" ||
                post.author === profile.name
              }
              onToggleLike={onToggleLike}
              onDoubleLike={onDoubleLike}
              onToggleSave={onToggleSave}
              onAddComment={onAddComment}
              onEditPost={onEditPost}
              onDeletePost={onDeletePost}
            />
          ))}
        </div>
      ) : (
        /* Trạng thái khi danh sách bài viết đang rỗng */
        <div className="panel-card empty-box">
          <p>
            {activeFilterLabel
              ? "Không tìm thấy bài viết nào khớp với bộ lọc hiện tại."
              : `Hiện chưa có bài viết nào (${totalCount} bài).`}
          </p>
          {!activeFilterLabel && (
            <button
              type="button"
              className="btn-primary"
              onClick={onRestorePosts}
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
