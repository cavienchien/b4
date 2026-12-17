/* ============================================================================
   TỆP: src/components/BangTinTrangChu.jsx — TRANG CHỦ BẢNG TIN MINI SPACE
   Mục lục nhanh:
   - TrinhPhatGhiAm : Khung phát ghi âm giọng nói trên bài viết
   - KhungVideoAi   : Khung phát video ngắn chuyển cảnh trực tiếp trên bảng tin
   - TheBaiViet     : Thẻ hiển thị 1 bài viết (nội dung, thẻ #, ảnh/video, 5 cảm xúc
                      ràng buộc 1 lần, nút Sửa + Xóa ở góc trái dưới, Lưu ở góc phải,
                      và cây bình luận trả lời nhiều cấp)
   - BangTinTrangChu: Gồm (1) Thanh tin nổi bật 24h, (2) Thanh đăng bài nhỏ gọn,
                      (3) Danh sách bài viết
   ============================================================================ */
import { useEffect, useRef, useState } from "react";

const DANH_SACH_CAM_XUC = [
  { id: "like", emoji: "👍", nhan: "Thích", mau: "#2563eb" },
  { id: "love", emoji: "❤️", nhan: "Yêu thích", mau: "#e11d48" },
  { id: "haha", emoji: "😆", nhan: "Cười lớn", mau: "#d97706" },
  { id: "wow", emoji: "😮", nhan: "Ngạc nhiên", mau: "#ea580c" },
  { id: "sad", emoji: "😢", nhan: "Buồn", mau: "#0284c7" },
];

const BO_LOC_ANH = {
  none: "none",
  warm: "sepia(0.25) saturate(1.25) contrast(1.05)",
  pastel: "brightness(1.08) saturate(0.92) contrast(0.95)",
  bw: "grayscale(1) contrast(1.12)",
  vivid: "saturate(1.45) contrast(1.08)",
};

// Tạo âm báo nhẹ khi phát ghi âm mẫu
function phatAmThanhNhe() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const tanSo = [523.25, 659.25, 783.99];
    tanSo.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.06, ctx.currentTime + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        ctx.currentTime + idx * 0.14 + 0.35
      );
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.14);
      osc.stop(ctx.currentTime + idx * 0.14 + 0.36);
    });
  } catch {
    // Bỏ qua nếu trình duyệt chặn phát âm thanh
  }
}

// Khung phát ghi âm giọng nói trên bài viết
function TrinhPhatGhiAm({ voiceNote }) {
  const [dangPhat, setDangPhat] = useState(false);
  const theAmThanhRef = useRef(null);

  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function xuLyBatTatPhat() {
    if (voiceNote.audioUrl && theAmThanhRef.current) {
      if (dangPhat) {
        theAmThanhRef.current.pause();
        setDangPhat(false);
      } else {
        theAmThanhRef.current.play().catch(() => {});
        setDangPhat(true);
      }
      return;
    }

    if (dangPhat) {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      setDangPhat(false);
      return;
    }

    const loiDoc =
      voiceNote.script ||
      voiceNote.label ||
      "Xin chào các bạn trên MINI SPACE!";

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const cauDoc = new SpeechSynthesisUtterance(loiDoc);
      cauDoc.lang = "vi-VN";
      cauDoc.rate = 1.02;

      const danhSachGiong = window.speechSynthesis.getVoices();
      const giongViet = danhSachGiong.find((v) =>
        v.lang.toLowerCase().startsWith("vi")
      );
      if (giongViet) cauDoc.voice = giongViet;

      cauDoc.onend = () => setDangPhat(false);
      cauDoc.onerror = () => setDangPhat(false);

      setDangPhat(true);
      phatAmThanhNhe();
      window.speechSynthesis.speak(cauDoc);
    } else {
      phatAmThanhNhe();
      setDangPhat(true);
      setTimeout(() => setDangPhat(false), 4000);
    }
  }

  return (
    <div className="threads-voice-wrap">
      <div className="threads-voice-player">
        <button
          type="button"
          className="voice-play-circle"
          onClick={xuLyBatTatPhat}
          title={dangPhat ? "Dừng phát" : "Bấm để nghe âm thanh"}
        >
          {dangPhat ? "❚❚" : "▶"}
        </button>
        <div className="voice-player-mid">
          <strong>🎙️ {voiceNote.label || "Ghi âm giọng nói"}</strong>
          <div className={`voice-bars ${dangPhat ? "playing" : ""}`}>
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
        <span className="voice-duration-pill">
          {dangPhat ? "🔊 Đang phát" : voiceNote.duration}
        </span>
        {voiceNote.audioUrl && (
          <audio
            ref={theAmThanhRef}
            src={voiceNote.audioUrl}
            onEnded={() => setDangPhat(false)}
          />
        )}
      </div>

      {dangPhat && voiceNote.script && (
        <p className="voice-live-subtitle">🔊 "{voiceNote.script}"</p>
      )}
    </div>
  );
}

// Khung phát video ngắn chuyển cảnh trực tiếp trên Bảng tin
function KhungVideoAi({ post, onDoubleClick }) {
  const [dangPhat, setDangPhat] = useState(false);
  const [canhThuHai, setCanhThuHai] = useState(false);

  useEffect(() => {
    if (!dangPhat) return;
    const boDem = setInterval(() => {
      setCanhThuHai((truoc) => !truoc);
    }, 3500);
    return () => clearInterval(boDem);
  }, [dangPhat]);

  return (
    <div
      className={`inline-ai-video ${dangPhat ? "playing" : ""} effect-${
        post.videoEffect || "sparkle"
      }`}
      onClick={() => setDangPhat((p) => !p)}
      onDoubleClick={onDoubleClick}
      title="Bấm để phát / tạm dừng video ngắn"
    >
      <img
        src={post.videoFrameA}
        alt={post.content}
        className={`reel-poster-img scene-a ${!canhThuHai ? "visible" : ""}`}
      />
      {post.videoFrameB && (
        <img
          src={post.videoFrameB}
          alt={post.content}
          className={`reel-poster-img scene-b ${canhThuHai ? "visible" : ""}`}
        />
      )}
      <div className="reel-ambient-fx" aria-hidden="true" />
      <div className="reel-overlay-gradient" />
      <span className="inline-video-badge">
        {dangPhat ? "● Đang phát video" : "▶ Video ngắn"} ·{" "}
        {post.videoDuration || "0:12"}
      </span>
      {!dangPhat && <div className="reel-play-btn">▶</div>}
    </div>
  );
}

// Thẻ hiển thị 1 bài viết
function TheBaiViet({
  post,
  friends,
  isOwnPost,
  showActivityStatus,
  onReactPost,
  onDoubleLike,
  onToggleSave,
  onAddComment,
  onAddReply,
  onEditPost,
  onDeletePost,
  onClickHashtag,
}) {
  const [hieuUngTim, setHieuUngTim] = useState(false);
  const [moBangCamXuc, setMoBangCamXuc] = useState(false);
  const [noiDungBinhLuan, setNoiDungBinhLuan] = useState("");
  const [idBinhLuanDangTraLoi, setIdBinhLuanDangTraLoi] = useState(null);
  const [noiDungTraLoi, setNoiDungTraLoi] = useState("");

  const camXucHienTai = DANH_SACH_CAM_XUC.find((r) => r.id === post.myReaction);
  const bieuTuongTomTat =
    post.reactionSummary && post.reactionSummary.length > 0
      ? post.reactionSummary
      : ["👍", "❤️"];

  const tongBinhLuan = post.comments.reduce(
    (tong, cmt) => tong + 1 + (cmt.replies ? cmt.replies.length : 0),
    0
  );

  const tacGiaObj = friends.find((f) => f.id === post.authorId);
  const tacGiaDangHoatDong =
    showActivityStatus && (isOwnPost ? true : Boolean(tacGiaObj?.online));

  function xuLyNhanDupAnh() {
    onDoubleLike(post.id);
    setHieuUngTim(true);
    setTimeout(() => setHieuUngTim(false), 650);
  }

  function xuLyChonCamXuc(maCamXuc) {
    onReactPost(post.id, maCamXuc);
    setMoBangCamXuc(false);
  }

  function xuLyGuiBinhLuan(e) {
    e.preventDefault();
    if (!noiDungBinhLuan.trim()) return;
    onAddComment(post.id, noiDungBinhLuan.trim());
    setNoiDungBinhLuan("");
  }

  function xuLyGuiTraLoi(e, maBinhLuan) {
    e.preventDefault();
    if (!noiDungTraLoi.trim()) return;
    onAddReply(post.id, maBinhLuan, noiDungTraLoi.trim());
    setNoiDungTraLoi("");
    setIdBinhLuanDangTraLoi(null);
  }

  return (
    <article className="panel-card ig-post-card" id={`post-${post.id}`}>
      {/* Phần đầu bài viết: Tác giả + chấm xanh hoạt động + chủ đề */}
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
            {tacGiaDangHoatDong && <span className="fb-online-dot" />}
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

      {/* Nội dung bài viết */}
      {post.content && <p className="post-body-text">{post.content}</p>}

      {/* Danh sách thẻ # bấm để lọc trực tiếp */}
      {post.hashtags && post.hashtags.length > 0 && (
        <div className="post-hashtags-row">
          {post.hashtags.map((the) => (
            <button
              key={the}
              type="button"
              className="post-hashtag-btn"
              onClick={() => onClickHashtag(the)}
              title={`Lọc bài viết theo ${the}`}
            >
              {the}
            </button>
          ))}
        </div>
      )}

      {/* Ghi âm giọng nói */}
      {post.voiceNote && <TrinhPhatGhiAm voiceNote={post.voiceNote} />}

      {/* Video tải từ máy / Video ngắn chuyển cảnh / Ảnh bài viết */}
      {post.videoUrl ? (
        <div className="ig-media-box">
          <video src={post.videoUrl} controls className="ig-post-video" />
        </div>
      ) : post.mediaType === "ai-video" && post.videoFrameA ? (
        <div className="ig-media-box">
          <KhungVideoAi post={post} onDoubleClick={xuLyNhanDupAnh} />
          {hieuUngTim && <span className="double-click-heart">❤️</span>}
        </div>
      ) : (
        post.image && (
          <div
            className="ig-media-box"
            onDoubleClick={xuLyNhanDupAnh}
            title="Nhấp đúp chuột vào ảnh để thả tim (tối đa 1 lần)"
          >
            <img
              src={post.image}
              alt={post.content || "Ảnh bài viết"}
              className="ig-post-img"
              style={{
                filter: BO_LOC_ANH[post.photoFilter || "none"] || "none",
              }}
            />
            {hieuUngTim && <span className="double-click-heart">❤️</span>}
          </div>
        )
      )}

      {/* Thống kê lượt tương tác & bình luận */}
      <div className="fb-stats-row">
        <span className="fb-react-summary">
          <span className="fb-emoji-stack">
            {bieuTuongTomTat.slice(0, 3).map((em, idx) => (
              <span key={idx}>{em}</span>
            ))}
          </span>
          <span>{post.likes} lượt tương tác</span>
        </span>
        <span className="comment-count">{tongBinhLuan} bình luận</span>
      </div>

      {/* Hàng nút tương tác: Góc trái [Thích · ✏️ Sửa · 🗑️ Xóa], góc phải [🔖 Lưu] */}
      <div className="ig-actions-row">
        <div className="ig-left-actions">
          <div
            className={`fb-react-wrapper ${moBangCamXuc ? "open" : ""}`}
            onMouseEnter={() => setMoBangCamXuc(true)}
            onMouseLeave={() => setMoBangCamXuc(false)}
          >
            <div className="fb-reaction-dock">
              {DANH_SACH_CAM_XUC.map((muc) => (
                <button
                  key={muc.id}
                  type="button"
                  className={`fb-react-option ${
                    post.myReaction === muc.id ? "picked" : ""
                  }`}
                  title={muc.nhan}
                  onClick={() => xuLyChonCamXuc(muc.id)}
                >
                  <span>{muc.emoji}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`action-btn ${camXucHienTai ? "reacted" : ""}`}
              style={
                camXucHienTai
                  ? {
                      color: camXucHienTai.mau,
                      borderColor: `${camXucHienTai.mau}55`,
                      background: `${camXucHienTai.mau}16`,
                    }
                  : undefined
              }
              onClick={() =>
                xuLyChonCamXuc(camXucHienTai ? camXucHienTai.id : "love")
              }
              title={
                camXucHienTai
                  ? "Bấm lại để bỏ tương tác (mỗi người tối đa 1 lần)"
                  : "Rê chuột chọn cảm xúc hoặc bấm để thả tim"
              }
            >
              {camXucHienTai
                ? `${camXucHienTai.emoji} ${camXucHienTai.nhan}`
                : "🤍 Thích"}
            </button>
          </div>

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

          <button
            type="button"
            className="action-btn post-delete-btn"
            onClick={() => onDeletePost(post.id)}
            title="Xóa bản tin này"
          >
            🗑️ Xóa
          </button>
        </div>

        <button
          type="button"
          className={`action-btn ${post.saved ? "saved" : ""}`}
          onClick={() => onToggleSave(post.id)}
          title="Lưu bài viết vào Trang cá nhân"
        >
          {post.saved ? "🔖 Đã lưu" : "🔖 Lưu"}
        </button>
      </div>

      {/* Cây bình luận trả lời */}
      {post.comments.length > 0 && (
        <div className="fb-comment-tree">
          {post.comments.map((cmt) => {
            const danhSachTraLoi = cmt.replies || [];
            const dangTraLoiTaiDay = idBinhLuanDangTraLoi === cmt.id;

            return (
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
                    <div className="fb-cmt-meta">
                      {cmt.time && <span>{cmt.time}</span>}
                      <button
                        type="button"
                        className="fb-reply-trigger"
                        onClick={() => {
                          setIdBinhLuanDangTraLoi(
                            dangTraLoiTaiDay ? null : cmt.id
                          );
                          setNoiDungTraLoi("");
                        }}
                      >
                        {dangTraLoiTaiDay ? "Hủy" : "Trả lời"}
                      </button>
                    </div>
                  </div>
                </div>

                {(danhSachTraLoi.length > 0 || dangTraLoiTaiDay) && (
                  <div className="fb-replies-branch">
                    {danhSachTraLoi.map((rep) => (
                      <div key={rep.id} className="fb-reply-item">
                        <div className="fb-cmt-avatar sm">
                          {rep.author.slice(0, 1).toUpperCase()}
                        </div>
                        <div className="fb-cmt-body">
                          <div className="fb-cmt-bubble">
                            <strong>{rep.author}</strong>
                            <p>{rep.text}</p>
                          </div>
                          {rep.time && (
                            <div className="fb-cmt-meta">
                              <span>{rep.time}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}

                    {dangTraLoiTaiDay && (
                      <form
                        className="fb-reply-form"
                        onSubmit={(e) => xuLyGuiTraLoi(e, cmt.id)}
                      >
                        <input
                          type="text"
                          autoFocus
                          placeholder={`Trả lời ${cmt.author}...`}
                          value={noiDungTraLoi}
                          onChange={(e) => setNoiDungTraLoi(e.target.value)}
                        />
                        <button type="submit" className="btn-mini">
                          Gửi
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Ô nhập bình luận trực tiếp */}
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
  friends,
  stories,
  viewedStoryIds,
  showActivityStatus,
  totalCount,
  activeFilterLabel,
  onClearFilter,
  onOpenComposer,
  onOpenStory,
  onReactPost,
  onDoubleLike,
  onToggleSave,
  onAddComment,
  onAddReply,
  onEditPost,
  onDeletePost,
  onRestorePosts,
  onClickHashtag,
}) {
  return (
    <section className="feed-container">
      {/* 1. Thanh tin nổi bật 24h */}
      <div className="panel-card ig-stories-strip">
        {stories.map((tin, idx) => {
          const daXem = viewedStoryIds.includes(tin.id);
          const banBeObj = friends.find((f) => f.id === tin.authorId);
          const hienChamXanh =
            showActivityStatus &&
            (tin.authorId === "chau" || Boolean(banBeObj?.online));

          return (
            <button
              key={tin.id}
              type="button"
              className={`ig-story-btn ${daXem ? "viewed" : ""}`}
              onClick={() => onOpenStory(idx)}
              title={`Xem tin của ${tin.fullName}`}
            >
              <div className="ig-story-ring">
                <div className="ig-story-avatar-inner">
                  {tin.avatarImage ? (
                    <img
                      src={tin.avatarImage}
                      alt={tin.author}
                      className="avatar-circle avatar-lg avatar-img"
                    />
                  ) : (
                    <div
                      className="avatar-circle avatar-lg"
                      style={{ background: tin.avatarBg }}
                    >
                      {tin.avatarText}
                    </div>
                  )}
                </div>
                {hienChamXanh && <span className="story-online-dot" />}
              </div>
              <span className="ig-story-label">{tin.author}</span>
            </button>
          );
        })}
      </div>

      {/* 2. Thanh đăng bài nhỏ gọn */}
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
          {showActivityStatus && <span className="fb-online-dot" />}
        </div>

        <button
          type="button"
          className="compact-composer-trigger"
          onClick={onOpenComposer}
        >
          {profile.name} ơi, tạo bài viết, ảnh/video, 🎙️ ghi âm hoặc #thẻ...
        </button>

        <button
          type="button"
          className="btn-primary compact-post-btn"
          onClick={onOpenComposer}
        >
          + Đăng
        </button>
      </div>

      {/* Thanh báo trạng thái đang lọc khi bấm vào thẻ # */}
      {activeFilterLabel && (
        <div className="panel-card filter-banner">
          <span>{activeFilterLabel}</span>
          <button type="button" className="btn-mini" onClick={onClearFilter}>
            ✕ Xóa bộ lọc
          </button>
        </div>
      )}

      {/* 3. Danh sách bài viết đa chủ đề */}
      {posts.length > 0 ? (
        <div className="post-list">
          {posts.map((post) => (
            <TheBaiViet
              key={post.id}
              post={post}
              friends={friends}
              isOwnPost={!post.authorId || post.author === profile.name}
              showActivityStatus={showActivityStatus}
              onReactPost={onReactPost}
              onDoubleLike={onDoubleLike}
              onToggleSave={onToggleSave}
              onAddComment={onAddComment}
              onAddReply={onAddReply}
              onEditPost={onEditPost}
              onDeletePost={onDeletePost}
              onClickHashtag={onClickHashtag}
            />
          ))}
        </div>
      ) : (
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
              ↺ Khôi phục lại 12 bài viết mẫu
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default BangTinTrangChu;
