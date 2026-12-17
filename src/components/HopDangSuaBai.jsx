/* ============================================================================
   TỆP: src/components/HopDangSuaBai.jsx — HỘP ĐĂNG & CHỈNH SỬA BÀI VIẾT
   Tính năng gồm:
   - Đăng bài mới hoặc chỉnh sửa bài viết đã đăng
   - Chọn ảnh / video từ thiết bị + 5 bộ lọc màu ảnh
   - Nút ghi âm giọng nói (ghi thật qua micro hoặc ghi mẫu mô phỏng)
   - Gắn thẻ # (nhập tay, chọn gợi ý hoặc tự nhận diện #thẻ trong nội dung)
   ============================================================================ */
import { useEffect, useRef, useState } from "react";

const THE_GOI_Y = [
  "#React",
  "#MiniSpace",
  "#LapTrinhWeb",
  "#CafeHocBai",
  "#HocTap",
  "#GhiAm",
  "#ThuGian",
];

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
  const [danhSachThe, setDanhSachThe] = useState(editingPost?.hashtags || []);
  const [oNhapThe, setONhapThe] = useState("");
  const [duongDanTep, setDuongDanTep] = useState(
    editingPost?.videoUrl || editingPost?.image || ""
  );
  const [loaiTep, setLoaiTep] = useState(
    editingPost?.videoUrl ? "video" : editingPost?.image ? "image" : ""
  );
  const [boLocAnh, setBoLocAnh] = useState(editingPost?.photoFilter || "none");

  // Trạng thái ghi âm giọng nói
  const [ghiAm, setGhiAm] = useState(editingPost?.voiceNote || null);
  const [dangGhiAm, setDangGhiAm] = useState(false);
  const [soGiayGhi, setSoGiayGhi] = useState(0);
  const [thongBaoGhiAm, setThongBaoGhiAm] = useState("");
  const boGhiAmRef = useRef(null);
  const doanAmThanhRef = useRef([]);

  useEffect(() => {
    if (!dangGhiAm) return;
    const boDem = setInterval(() => {
      setSoGiayGhi((s) => s + 1);
    }, 1000);
    return () => clearInterval(boDem);
  }, [dangGhiAm]);

  function dinhDangThoiLuong(giay) {
    const phut = Math.floor(giay / 60);
    const conLai = giay % 60;
    return `${phut}:${String(conLai).padStart(2, "0")}`;
  }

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

  // Thêm thẻ # từ ô nhập hoặc gợi ý
  function xuLyThemThe(theTho) {
    const sach = theTho.trim().replace(/\s+/g, "");
    if (!sach) return;
    const dinhDang = sach.startsWith("#") ? sach : `#${sach}`;
    if (!danhSachThe.includes(dinhDang)) {
      setDanhSachThe((truoc) => [...truoc, dinhDang]);
    }
    setONhapThe("");
  }

  function xuLyXoaThe(the) {
    setDanhSachThe((truoc) => truoc.filter((t) => t !== the));
  }

  // Bắt đầu ghi âm giọng nói (có chế độ mô phỏng nếu thiết bị không có micro)
  async function xuLyBatDauGhiAm() {
    setThongBaoGhiAm("");
    setSoGiayGhi(0);
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const luong = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        const boGhi = new MediaRecorder(luong);
        doanAmThanhRef.current = [];
        boGhi.ondataavailable = (ev) => {
          if (ev.data.size > 0) doanAmThanhRef.current.push(ev.data);
        };
        boGhi.onstop = () => {
          luong.getTracks().forEach((t) => t.stop());
          const tepAmThanh = new Blob(doanAmThanhRef.current, {
            type: "audio/webm",
          });
          const boDoc = new FileReader();
          boDoc.onload = () => {
            setGhiAm({
              duration: dinhDangThoiLuong(Math.max(1, soGiayGhi)),
              label: "Ghi âm giọng nói",
              audioUrl: boDoc.result,
            });
          };
          boDoc.readAsDataURL(tepAmThanh);
        };
        boGhiAmRef.current = boGhi;
        boGhi.start();
        setDangGhiAm(true);
        return;
      } catch {
        setThongBaoGhiAm(
          "Không tìm thấy micro — đang dùng chế độ ghi âm mô phỏng!"
        );
      }
    }
    setDangGhiAm(true);
  }

  function xuLyDungGhiAm() {
    setDangGhiAm(false);
    if (boGhiAmRef.current && boGhiAmRef.current.state === "recording") {
      boGhiAmRef.current.stop();
      boGhiAmRef.current = null;
      return;
    }
    setGhiAm({
      duration: dinhDangThoiLuong(Math.max(3, soGiayGhi)),
      label: "Ghi âm giọng nói · Bản mô phỏng",
      audioUrl: "",
    });
  }

  function xuLyGuiBai(e) {
    e.preventDefault();
    if (!noiDung.trim() && !duongDanTep && !ghiAm) return;

    // Tự nhận diện thêm #thẻ người dùng gõ trực tiếp trong nội dung
    const theTrongNoiDung = noiDung.match(/#[\p{L}\p{N}_]+/gu) || [];
    const gopThe = Array.from(new Set([...danhSachThe, ...theTrongNoiDung]));

    onSavePost({
      id: editingPost?.id || null,
      content: noiDung.trim(),
      hashtags: gopThe,
      image: loaiTep === "image" ? duongDanTep : "",
      videoUrl: loaiTep === "video" ? duongDanTep : "",
      photoFilter: loaiTep === "image" ? boLocAnh : "none",
      voiceNote: ghiAm,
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
            placeholder="Viết chú thích, chia sẻ cảm nghĩ hoặc gắn #thẻ..."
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

          {/* Xem trước bản ghi âm giọng nói */}
          {(dangGhiAm || ghiAm) && (
            <div className="threads-voice-box composer-voice">
              {dangGhiAm ? (
                <div className="voice-recording-row">
                  <span className="rec-dot" />
                  <strong>
                    Đang ghi âm... {dinhDangThoiLuong(soGiayGhi)}
                  </strong>
                  <div className="voice-bars playing">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={xuLyDungGhiAm}
                  >
                    Dừng
                  </button>
                </div>
              ) : (
                <div className="voice-preview-row">
                  <span className="voice-mic-icon">🎙️</span>
                  <div className="voice-meta">
                    <strong>{ghiAm.label}</strong>
                    <span>Thời lượng: {ghiAm.duration}</span>
                    {ghiAm.audioUrl && (
                      <audio
                        controls
                        src={ghiAm.audioUrl}
                        className="voice-audio-el"
                      />
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn-mini"
                    onClick={() => setGhiAm(null)}
                  >
                    ✕ Xóa
                  </button>
                </div>
              )}
              {thongBaoGhiAm && (
                <small className="voice-hint">{thongBaoGhiAm}</small>
              )}
            </div>
          )}

          {/* Thanh công cụ gắn Ảnh/Video & nút Ghi âm */}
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

            <button
              type="button"
              className={`btn-ghost ${dangGhiAm ? "recording-btn" : ""}`}
              onClick={dangGhiAm ? xuLyDungGhiAm : xuLyBatDauGhiAm}
            >
              {dangGhiAm ? "⏹ Dừng ghi âm" : "🎙️ Ghi âm giọng nói"}
            </button>
          </div>

          {/* Khu vực gắn #thẻ */}
          <div className="composer-hashtag-box">
            <div className="hashtag-input-row">
              <input
                type="text"
                placeholder="Thêm #thẻ (ví dụ: #LapTrinhWeb)..."
                value={oNhapThe}
                onChange={(e) => setONhapThe(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    xuLyThemThe(oNhapThe);
                  }
                }}
              />
              <button
                type="button"
                className="btn-mini"
                onClick={() => xuLyThemThe(oNhapThe)}
              >
                + Gắn #
              </button>
            </div>

            {danhSachThe.length > 0 && (
              <div className="picked-tags-row">
                {danhSachThe.map((the) => (
                  <span key={the} className="picked-tag-chip">
                    {the}
                    <button type="button" onClick={() => xuLyXoaThe(the)}>
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="suggested-tags-row">
              {THE_GOI_Y.map((the) => (
                <button
                  key={the}
                  type="button"
                  className="suggest-tag-btn"
                  onClick={() => xuLyThemThe(the)}
                >
                  {the}
                </button>
              ))}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default HopDangSuaBai;
