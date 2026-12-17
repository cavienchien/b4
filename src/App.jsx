/* ============================================================================
   TỆP: src/App.jsx — TRUNG TÂM ĐIỀU PHỐI ỨNG DỤNG MINI SPACE (b4)
   Gồm 5 khối rõ ràng, dễ tra cứu:
   - [KHỐI 1] Khóa lưu localStorage & hàm hỗ trợ
   - [KHỐI 2] Khai báo State (Trang đang mở, Nền Sáng/Tối, Tìm kiếm, Bài viết, Hồ sơ)
   - [KHỐI 3] Xử lý Bài viết (Đăng/Sửa chữ+ảnh, Rào cứng 1 lượt Thích, Lưu, Bình luận, Xóa)
   - [KHỐI 4] Xử lý Hồ sơ & Tường kỷ niệm (Đồng bộ ảnh đại diện, Tìm kiếm, Khôi phục dữ liệu)
   - [KHỐI 5] Khối return: Ảnh nền Sáng/Tối + Thanh tiêu đề + 3 trang + Thanh đáy + Hộp đăng bài
   ============================================================================ */
import { useEffect, useState } from "react";
import "./App.css";
import ThanhTieuDe from "./components/ThanhTieuDe";
import ThanhDieuHuongDay from "./components/ThanhDieuHuongDay";
import BangTinTrangChu from "./components/BangTinTrangChu";
import TrangCaNhan from "./components/TrangCaNhan";
import TrangCaiDat from "./components/TrangCaiDat";
import HopDangSuaBai from "./components/HopDangSuaBai";
import {
  CLASS_FRIENDS,
  INITIAL_POSTS,
  INITIAL_PROFILE,
} from "./data/duLieuMau";
import bgGardenDay from "./assets/images/bg-garden-day.jpg";
import bgGardenNight from "./assets/images/bg-garden-night.jpg";

// [KHỐI 1] KHÓA LƯU TRÌNH DUYỆT & HÀM HỖ TRỢ
const STORAGE_KEYS = {
  POSTS: "mini_space_b4_posts_v4",
  PROFILE: "mini_space_b4_profile_v4",
  THEME: "mini_space_b4_theme_v4",
};

// Đọc dữ liệu đã lưu trong trình duyệt (localStorage)
function loadFromStorage(key, fallbackValue) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallbackValue;
  } catch {
    return fallbackValue;
  }
}

// Lưu dữ liệu xuống trình duyệt (localStorage)
function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    alert(
      "Bộ nhớ trình duyệt đã đầy (ảnh quá nặng). Hãy thử chọn ảnh nhẹ hơn nhé!"
    );
  }
}

// Lấy giờ:phút hiện tại để gắn lên bài viết / bình luận mới
function getCurrentTime() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

// Bỏ dấu tiếng Việt để hỗ trợ tìm kiếm không phân biệt dấu
function boDauTiengViet(chuoi = "") {
  return chuoi
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function App() {
  // [KHỐI 2] CÁC STATE CHÍNH
  const [activeTab, setActiveTab] = useState("home"); // "home" | "profile" | "settings"
  const [viewingFriendId, setViewingFriendId] = useState(null);
  const [profileSubTab, setProfileSubTab] = useState("wall"); // "wall" | "saved"

  const [theme, setTheme] = useState(() =>
    loadFromStorage(STORAGE_KEYS.THEME, "light")
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearchFilter, setActiveSearchFilter] = useState("");

  const [composerOpen, setComposerOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  const [posts, setPosts] = useState(() =>
    loadFromStorage(STORAGE_KEYS.POSTS, INITIAL_POSTS)
  );
  const [profile, setProfile] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PROFILE, INITIAL_PROFILE)
  );

  // Đồng bộ nền Sáng / Tối lên thẻ <html> và lưu trình duyệt
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    saveToStorage(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  // Tự động lưu dữ liệu vào localStorage riêng của b4
  useEffect(() => saveToStorage(STORAGE_KEYS.POSTS, posts), [posts]);
  useEffect(() => saveToStorage(STORAGE_KEYS.PROFILE, profile), [profile]);

  // Cập nhật tiêu đề tab trình duyệt theo số bài viết
  useEffect(() => {
    document.title = `MINI SPACE - ${posts.length} bài viết`;
  }, [posts.length]);

  // [KHỐI 3] XỬ LÝ BÀI VIẾT (ĐĂNG / SỬA CHỮ+ẢNH, RÀO CỨNG 1 LƯỢT THÍCH, LƯU, BÌNH LUẬN, XÓA)
  function handleSaveComposerPost(payload) {
    if (payload.id) {
      setPosts((prev) =>
        prev.map((post) =>
          post.id === payload.id
            ? {
                ...post,
                content: payload.content,
                image: payload.image,
                edited: true,
              }
            : post
        )
      );
      return;
    }

    const newPost = {
      id: Date.now(),
      authorId: "chau",
      author: profile.name,
      avatarText: profile.avatarEmoji || profile.avatarText,
      avatarImage: profile.avatarImage || "",
      avatarBg: profile.avatarBg,
      time: getCurrentTime(),
      topic: "Bài mới",
      content: payload.content,
      baseLikes: 0,
      likes: 0,
      liked: false,
      saved: false,
      image: payload.image || "",
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
  }

  // Rào cứng tối đa 1 lượt thích / bài viết (luôn tính từ baseLikes + 0 hoặc +1)
  function handleToggleLike(postId) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const baseLikes =
          typeof post.baseLikes === "number"
            ? Math.max(0, post.baseLikes)
            : Math.max(0, (Number(post.likes) || 0) - (post.liked ? 1 : 0));
        const nextLiked = !post.liked;
        return {
          ...post,
          baseLikes,
          liked: nextLiked,
          likes: baseLikes + (nextLiked ? 1 : 0),
        };
      })
    );
  }

  // Nhấp đúp ảnh: chỉ thích tối đa 1 lần (nếu đã thích rồi thì giữ nguyên)
  function handleDoubleLike(postId) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId || post.liked) return post;
        const baseLikes =
          typeof post.baseLikes === "number"
            ? Math.max(0, post.baseLikes)
            : Math.max(0, Number(post.likes) || 0);
        return {
          ...post,
          baseLikes,
          liked: true,
          likes: baseLikes + 1,
        };
      })
    );
  }

  // Bật / tắt trạng thái Lưu của 1 bài viết
  function handleToggleSavePost(postId) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, saved: !post.saved } : post
      )
    );
  }

  // Thêm 1 bình luận mới vào cuối danh sách bình luận của bài viết
  function handleAddComment(postId, text) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: Date.now(),
                  author: profile.name,
                  time: getCurrentTime(),
                  text,
                },
              ],
            }
          : post
      )
    );
  }

  // Xóa 1 bài viết khỏi mảng posts bằng .filter() (Immutable)
  function handleDeletePost(id) {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  }

  // [KHỐI 4] XỬ LÝ HỒ SƠ, TƯỜNG KỶ NIỆM & TÌM KIẾM
  // Khi đổi ảnh đại diện / tên / thêm hoặc xóa ảnh tường -> cập nhật ngay profile & bài viết của CHÂU
  function handleUpdateProfile(nextProfile) {
    setProfile(nextProfile);
    setPosts((prev) =>
      prev.map((post) =>
        !post.authorId || post.authorId === "chau"
          ? {
              ...post,
              author: nextProfile.name,
              avatarImage: nextProfile.avatarImage || "",
              avatarText: nextProfile.avatarEmoji || nextProfile.avatarText,
              avatarBg: nextProfile.avatarBg,
            }
          : post
      )
    );
  }

  // Mở trang cá nhân của mình ("chau") hoặc của 1 người dùng khác
  function handleOpenUserProfile(authorId) {
    setViewingFriendId(!authorId || authorId === "chau" ? null : authorId);
    setActiveTab("profile");
  }

  // Chạy lối tắt chức năng khi chọn trong thanh tìm kiếm
  function handleRunFeature(featureId) {
    setSearchQuery("");
    if (featureId === "go-home") {
      setActiveSearchFilter("");
      setActiveTab("home");
    } else if (featureId === "open-composer") {
      setEditingPost(null);
      setComposerOpen(true);
    } else if (featureId === "go-profile" || featureId === "go-wall") {
      setViewingFriendId(null);
      setProfileSubTab("wall");
      setActiveTab("profile");
    } else if (featureId === "go-saved") {
      setViewingFriendId(null);
      setProfileSubTab("saved");
      setActiveTab("profile");
    } else if (featureId === "go-settings") {
      setViewingFriendId(null);
      setActiveTab("settings");
    } else if (featureId === "toggle-theme") {
      setTheme((prev) => (prev === "light" ? "dark" : "light"));
    }
  }

  // Chuyển về Trang chủ và cuộn tới đúng bài viết vừa chọn trong tìm kiếm
  function handleJumpToPost(postId) {
    setActiveSearchFilter("");
    setSearchQuery("");
    setActiveTab("home");
    setTimeout(() => {
      const el = document.getElementById(`post-${postId}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  }

  // Lọc bảng tin Trang chủ theo từ khóa tìm kiếm
  function handleSubmitSearch(term) {
    setActiveSearchFilter(term.trim());
    setActiveTab("home");
  }

  // Đổi tab ở thanh điều hướng đáy (Trang chủ <-> Cá nhân)
  function handleChangeTab(nextTab) {
    if (nextTab === "profile") setViewingFriendId(null);
    setActiveTab(nextTab);
  }

  // Xóa dữ liệu lưu cục bộ và khôi phục toàn bộ dữ liệu mẫu ban đầu
  function handleResetData() {
    if (!window.confirm("Bạn có muốn khôi phục lại toàn bộ dữ liệu mẫu không?")) {
      return;
    }
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    setPosts(INITIAL_POSTS);
    setProfile(INITIAL_PROFILE);
    setTheme("light");
    setSearchQuery("");
    setActiveSearchFilter("");
    setViewingFriendId(null);
    setActiveTab("home");
  }

  const filteredPosts = activeSearchFilter
    ? posts.filter((post) => {
        const q = boDauTiengViet(activeSearchFilter);
        return (
          boDauTiengViet(post.content || "").includes(q) ||
          boDauTiengViet(post.author || "").includes(q) ||
          boDauTiengViet(post.topic || "").includes(q)
        );
      })
    : posts;

  const activeFilterLabel = activeSearchFilter
    ? `Đang lọc theo từ khóa: "${activeSearchFilter}"`
    : "";

  const viewingFriend = viewingFriendId
    ? CLASS_FRIENDS.find((f) => f.id === viewingFriendId) || null
    : null;

  // [KHỐI 5] GIAO DIỆN CHÍNH (5 tầng từ trên xuống dưới)
  return (
    <div className="ig-app-shell">
      {/* Tầng 1: Ảnh nền cố định phía sau (chuyển mượt giữa vườn hoa ban ngày & ngôi nhà lên đèn ban đêm) */}
      <div className="ambient-scene-bg" aria-hidden="true">
        <div
          className="ambient-scene-layer layer-day"
          style={{ backgroundImage: `url(${bgGardenDay})` }}
        />
        <div
          className="ambient-scene-layer layer-night"
          style={{ backgroundImage: `url(${bgGardenNight})` }}
        />
        {/* Lớp sương mờ ở giữa giúp bài viết luôn dễ đọc */}
        <div className="ambient-scene-veil" />
      </div>

      {/* Tầng 2: Thanh tiêu đề cố định phía trên (Logo MINI SPACE + Thanh tìm kiếm nhanh) */}
      <ThanhTieuDe
        profile={profile}
        friends={CLASS_FRIENDS}
        posts={posts}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSubmitSearch={handleSubmitSearch}
        onRunFeature={handleRunFeature}
        onOpenUserProfile={handleOpenUserProfile}
        onJumpToPost={handleJumpToPost}
        onGoHome={() => {
          setSearchQuery("");
          setActiveSearchFilter("");
          setActiveTab("home");
        }}
      />

      {/* Tầng 3: Khu vực nội dung chính — chỉ vẽ 1 trong 3 trang tùy theo activeTab */}
      <main className={`ig-main-container tab-${activeTab}`}>
        {/* Trang 3A: Trang chủ bảng tin (khi activeTab === "home") */}
        {activeTab === "home" && (
          <BangTinTrangChu
            profile={profile}
            posts={filteredPosts}
            totalCount={posts.length}
            activeFilterLabel={activeFilterLabel}
            onClearFilter={() => {
              setSearchQuery("");
              setActiveSearchFilter("");
            }}
            onOpenComposer={() => {
              setEditingPost(null);
              setComposerOpen(true);
            }}
            onToggleLike={handleToggleLike}
            onDoubleLike={handleDoubleLike}
            onToggleSave={handleToggleSavePost}
            onAddComment={handleAddComment}
            onEditPost={(post) => {
              setEditingPost(post);
              setComposerOpen(true);
            }}
            onDeletePost={handleDeletePost}
            onRestorePosts={() => setPosts(INITIAL_POSTS)}
          />
        )}

        {/* Trang 3B: Trang cá nhân & Tường kỷ niệm (khi activeTab === "profile") */}
        {activeTab === "profile" && (
          <TrangCaNhan
            profile={profile}
            savedPosts={posts.filter((p) => p.saved)}
            viewingFriend={viewingFriend}
            friendPosts={
              viewingFriend
                ? posts.filter((p) => p.authorId === viewingFriend.id)
                : []
            }
            profileSubTab={profileSubTab}
            onChangeProfileSubTab={setProfileSubTab}
            onBackToMyProfile={() => setViewingFriendId(null)}
            onOpenSettings={() => setActiveTab("settings")}
            onUpdateProfile={handleUpdateProfile}
            onToggleSavePost={handleToggleSavePost}
          />
        )}

        {/* Trang 3C: Trang Cài đặt đổi nền & khôi phục dữ liệu (khi activeTab === "settings") */}
        {activeTab === "settings" && (
          <TrangCaiDat
            profile={profile}
            theme={theme}
            onChangeTheme={setTheme}
            onResetData={handleResetData}
            onBack={() => setActiveTab("profile")}
          />
        )}
      </main>

      {/* Tầng 4: Thanh điều hướng cố định ở đáy màn hình (Trang chủ & Cá nhân) */}
      <ThanhDieuHuongDay
        activeTab={activeTab === "settings" ? "profile" : activeTab}
        onChangeTab={handleChangeTab}
      />

      {/* Tầng 5: Hộp nổi Đăng / Sửa bài viết (chỉ gắn vào DOM khi composerOpen = true) */}
      {composerOpen && (
        <HopDangSuaBai
          profile={profile}
          editingPost={editingPost}
          onClose={() => {
            setComposerOpen(false);
            setEditingPost(null);
          }}
          onSavePost={handleSaveComposerPost}
        />
      )}
    </div>
  );
}

export default App;
