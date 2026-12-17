/* ============================================================================
   TỆP: src/App.jsx — TRUNG TÂM ĐIỀU PHỐI ỨNG DỤNG MINI SPACE (b4)
   Quản lý: Trang chủ, Trang cá nhân, Trang Cài đặt, Tìm kiếm, Tin 24h & Đồng bộ ảnh đại diện
   ============================================================================ */
import { useCallback, useEffect, useState } from "react";
import "./App.css";
import ThanhTieuDe from "./components/ThanhTieuDe";
import ThanhDieuHuongDay from "./components/ThanhDieuHuongDay";
import BangTinTrangChu from "./components/BangTinTrangChu";
import TrangCaNhan from "./components/TrangCaNhan";
import TrangCaiDat from "./components/TrangCaiDat";
import HopDangSuaBai from "./components/HopDangSuaBai";
import TrinhXemStory from "./components/TrinhXemStory";
import {
  CLASS_FRIENDS,
  INITIAL_FOLLOWING_IDS,
  INITIAL_POSTS,
  INITIAL_PROFILE,
  INITIAL_STORIES,
} from "./data/duLieuMau";
import bgGardenDay from "./assets/images/bg-garden-day.jpg";
import bgGardenNight from "./assets/images/bg-garden-night.jpg";

const REACTION_EMOJI_MAP = {
  like: "👍",
  love: "❤️",
  haha: "😆",
  wow: "😮",
  sad: "😢",
};

const STORAGE_KEYS = {
  POSTS: "mini_social_b4_posts_v2",
  PROFILE: "mini_social_b4_profile_v2",
  FOLLOWING: "mini_social_b4_following_v2",
  LIKED_STORIES: "mini_social_b4_liked_stories_v2",
  SETTINGS: "mini_social_b4_settings_v2",
  THEME: "mini_social_b4_theme_v2",
};

const INITIAL_SETTINGS = {
  showActivityStatus: true,
  privateAccount: false,
};

function loadFromStorage(key, fallbackValue) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallbackValue;
  } catch {
    return fallbackValue;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    alert(
      "Bộ nhớ trình duyệt đã đầy (ảnh/video quá nặng). Hãy thử tệp nhẹ hơn nhé!"
    );
  }
}

function getCurrentTime() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

function boDauTiengViet(chuoi = "") {
  return chuoi
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function App() {
  // Các trang trong b4: "home" | "profile" | "settings"
  const [activeTab, setActiveTab] = useState("home");
  const [viewingFriendId, setViewingFriendId] = useState(null);
  const [profileSubTab, setProfileSubTab] = useState("wall");

  // Chế độ nền Sáng / Tối & Cài đặt cá nhân
  const [theme, setTheme] = useState(() =>
    loadFromStorage(STORAGE_KEYS.THEME, "light")
  );
  const [settings, setSettings] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS)
  );

  // Tìm kiếm & lọc nhanh trên Trang chủ
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearchFilter, setActiveSearchFilter] = useState("");

  // Theo dõi & Bạn bè
  const [followingIds, setFollowingIds] = useState(() =>
    loadFromStorage(STORAGE_KEYS.FOLLOWING, INITIAL_FOLLOWING_IDS)
  );

  // Tin nổi bật 24h (lưu trạng thái đã thả tim Story để ràng buộc tối đa 1 lượt/tin kể cả khi tải lại trang)
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);
  const [viewedStoryIds, setViewedStoryIds] = useState([]);
  const [likedStoryIds, setLikedStoryIds] = useState(() => {
    const saved = loadFromStorage(STORAGE_KEYS.LIKED_STORIES, []);
    return Array.isArray(saved) ? Array.from(new Set(saved)) : [];
  });

  // Hộp đăng & chỉnh sửa bài viết
  const [composerOpen, setComposerOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  // Dữ liệu bài viết & hồ sơ cá nhân
  const [posts, setPosts] = useState(() =>
    loadFromStorage(STORAGE_KEYS.POSTS, INITIAL_POSTS)
  );
  const [profile, setProfile] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PROFILE, INITIAL_PROFILE)
  );

  // Áp dụng giao diện Nền trắng / Nền đen
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    saveToStorage(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  // Đồng bộ đường dẫn ảnh gốc từ Vite (giữ nguyên ảnh Base64 người dùng upload)
  useEffect(() => {
    setPosts((prev) => {
      let changed = false;
      const updated = prev.map((post) => {
        const sample = INITIAL_POSTS.find((p) => p.id === post.id);
        if (!sample) return post;
        const isUserImg = post.image && post.image.startsWith("data:");
        const nextImg = isUserImg ? post.image : sample.image;
        const nextA = sample.videoFrameA || post.videoFrameA;
        const nextB = sample.videoFrameB || post.videoFrameB;
        const nextVoice =
          sample.voiceNote && post.voiceNote && !post.voiceNote.script
            ? { ...post.voiceNote, script: sample.voiceNote.script }
            : post.voiceNote;
        if (
          nextImg !== post.image ||
          nextA !== post.videoFrameA ||
          nextB !== post.videoFrameB ||
          nextVoice !== post.voiceNote
        ) {
          changed = true;
          return {
            ...post,
            image: nextImg,
            videoFrameA: nextA,
            videoFrameB: nextB,
            voiceNote: nextVoice,
          };
        }
        return post;
      });
      return changed ? updated : prev;
    });

    setProfile((prev) => {
      const isUserAvatar =
        prev.avatarImage && prev.avatarImage.startsWith("data:");
      const nextAvatar = isUserAvatar
        ? prev.avatarImage
        : INITIAL_PROFILE.avatarImage;
      const needAvatar = nextAvatar !== prev.avatarImage;

      const updatedWall = (prev.wallPhotos || []).map((photo) => {
        const sample = INITIAL_PROFILE.wallPhotos.find((w) => w.id === photo.id);
        if (!sample) return photo;
        const isUserPhoto = photo.image && photo.image.startsWith("data:");
        const nextImage = isUserPhoto ? photo.image : sample.image;
        if (nextImage !== photo.image) {
          return { ...photo, image: nextImage };
        }
        return photo;
      });

      const wallChanged = updatedWall.some(
        (w, i) => w !== (prev.wallPhotos || [])[i]
      );
      if (!needAvatar && !wallChanged) return prev;
      return {
        ...prev,
        avatarImage: nextAvatar,
        wallPhotos: updatedWall,
      };
    });
  }, []);

  // Tự động lưu vào localStorage riêng của b4
  useEffect(() => saveToStorage(STORAGE_KEYS.POSTS, posts), [posts]);
  useEffect(() => saveToStorage(STORAGE_KEYS.PROFILE, profile), [profile]);
  useEffect(
    () => saveToStorage(STORAGE_KEYS.FOLLOWING, followingIds),
    [followingIds]
  );
  useEffect(
    () => saveToStorage(STORAGE_KEYS.LIKED_STORIES, likedStoryIds),
    [likedStoryIds]
  );
  useEffect(
    () => saveToStorage(STORAGE_KEYS.SETTINGS, settings),
    [settings]
  );

  useEffect(() => {
    document.title = `MINI SPACE - ${posts.length} bài viết`;
  }, [posts.length]);

  // Đồng bộ ảnh đại diện & tên mới NGAY LẬP TỨC sang Tin 24h và các bài viết của chính người dùng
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

  // Danh sách tin 24h luôn tự động đồng bộ ảnh đại diện & tên hiện tại của người dùng
  const syncedStories = INITIAL_STORIES.map((tin) =>
    tin.authorId === "chau"
      ? {
          ...tin,
          fullName: profile.name,
          avatarImage: profile.avatarImage || "",
          avatarText: profile.avatarText,
          avatarBg: profile.avatarBg,
        }
      : tin
  );

  // Lưu bài viết mới hoặc lưu sau khi chỉnh sửa
  function handleSaveComposerPost(payload) {
    if (payload.id) {
      setPosts((prev) =>
        prev.map((post) =>
          post.id === payload.id
            ? {
                ...post,
                content: payload.content,
                hashtags: payload.hashtags,
                image: payload.image,
                videoUrl: payload.videoUrl,
                photoFilter: payload.photoFilter,
                voiceNote: payload.voiceNote,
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
      topic: payload.voiceNote
        ? "Ghi âm"
        : payload.videoUrl
        ? "Video"
        : "Bài mới",
      content: payload.content,
      hashtags: payload.hashtags || [],
      baseLikes: 0,
      likes: 0,
      myReaction: "",
      reactionSummary: ["❤️"],
      saved: false,
      image: payload.image || "",
      videoUrl: payload.videoUrl || "",
      photoFilter: payload.photoFilter || "none",
      voiceNote: payload.voiceNote || null,
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
  }

  // RÀO CỨNG SỐ LẦN LIKE: Mỗi người tối đa 1 lượt tương tác / bài viết (luôn tính từ baseLikes + 0 hoặc +1)
  function handleReactPost(postId, reactionId) {
    if (!Object.prototype.hasOwnProperty.call(REACTION_EMOJI_MAP, reactionId)) {
      return;
    }

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;

        const prevReaction =
          post.myReaction &&
          Object.prototype.hasOwnProperty.call(
            REACTION_EMOJI_MAP,
            post.myReaction
          )
            ? post.myReaction
            : "";

        // Neo chặt số lượt tương tác gốc (không bao gồm lượt của người dùng hiện tại)
        const baseLikes =
          typeof post.baseLikes === "number"
            ? Math.max(0, post.baseLikes)
            : Math.max(0, (Number(post.likes) || 0) - (prevReaction ? 1 : 0));

        const isRemoving = prevReaction === reactionId;
        const nextReaction = isRemoving ? "" : reactionId;

        // Tuyệt đối chỉ có thể là baseLikes (chưa thích) hoặc baseLikes + 1 (đã thích)
        const nextLikes = baseLikes + (nextReaction ? 1 : 0);

        const emoji = REACTION_EMOJI_MAP[nextReaction];
        const baseSummary = post.reactionSummary || ["👍", "❤️"];
        const nextSummary = emoji
          ? [emoji, ...baseSummary.filter((e) => e !== emoji)].slice(0, 3)
          : baseSummary;

        return {
          ...post,
          baseLikes,
          likes: nextLikes,
          myReaction: nextReaction,
          reactionSummary: nextSummary,
        };
      })
    );
  }

  // Nhấp đúp ảnh: xử lý nguyên tử trong setPosts, chỉ thả tim tối đa 1 lần duy nhất (không cộng dồn, không tự hủy khi nhấp đúp liên tiếp)
  function handleDoubleLike(postId) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        if (post.myReaction) return post;

        const baseLikes =
          typeof post.baseLikes === "number"
            ? Math.max(0, post.baseLikes)
            : Math.max(0, Number(post.likes) || 0);

        const baseSummary = post.reactionSummary || ["👍", "❤️"];
        const nextSummary = [
          "❤️",
          ...baseSummary.filter((e) => e !== "❤️"),
        ].slice(0, 3);

        return {
          ...post,
          baseLikes,
          likes: baseLikes + 1,
          myReaction: "love",
          reactionSummary: nextSummary,
        };
      })
    );
  }

  function handleToggleSavePost(postId) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, saved: !post.saved } : post
      )
    );
  }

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
                  replies: [],
                },
              ],
            }
          : post
      )
    );
  }

  function handleAddReply(postId, commentId, text) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          comments: post.comments.map((cmt) => {
            if (cmt.id !== commentId) return cmt;
            return {
              ...cmt,
              replies: [
                ...(cmt.replies || []),
                {
                  id: Date.now(),
                  author: profile.name,
                  time: getCurrentTime(),
                  text,
                },
              ],
            };
          }),
        };
      })
    );
  }

  function handleDeletePost(id) {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  }

  function handleToggleFollow(userId) {
    const alreadyFollowing = followingIds.includes(userId);
    setFollowingIds((prev) =>
      alreadyFollowing ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  }

  const handleMarkStoryViewed = useCallback((storyId) => {
    setViewedStoryIds((prev) =>
      prev.includes(storyId) ? prev : [...prev, storyId]
    );
  }, []);

  function handleToggleLikeStory(storyId) {
    setLikedStoryIds((prev) =>
      prev.includes(storyId)
        ? prev.filter((id) => id !== storyId)
        : Array.from(new Set([...prev, storyId]))
    );
  }

  // Mở Trang cá nhân từ Tin 24h hoặc từ Thanh tìm kiếm
  function handleOpenUserProfile(authorId) {
    setActiveStoryIndex(null);
    if (!authorId || authorId === "chau") {
      setViewingFriendId(null);
    } else {
      setViewingFriendId(authorId);
    }
    setActiveTab("profile");
  }

  // Chạy lối tắt chức năng cơ bản từ Thanh tìm kiếm trên đỉnh
  function handleRunFeature(featureId) {
    setSearchQuery("");
    if (featureId === "go-home") {
      setActiveSearchFilter("");
      setActiveTab("home");
    } else if (featureId === "open-composer") {
      setEditingPost(null);
      setComposerOpen(true);
    } else if (featureId === "open-story") {
      setActiveTab("home");
      setActiveStoryIndex(0);
    } else if (featureId === "go-profile") {
      setViewingFriendId(null);
      setProfileSubTab("wall");
      setActiveTab("profile");
    } else if (featureId === "go-wall") {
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

  function handleJumpToPost(postId) {
    setActiveSearchFilter("");
    setSearchQuery("");
    setActiveTab("home");
    setTimeout(() => {
      const el = document.getElementById(`post-${postId}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  }

  function handleSubmitSearch(term) {
    setActiveSearchFilter(term.trim());
    setActiveTab("home");
  }

  function handleClickHashtag(tag) {
    setSearchQuery(tag);
    setActiveSearchFilter(tag);
    setActiveTab("home");
  }

  function handleChangeTab(nextTab) {
    if (nextTab === "profile") {
      setViewingFriendId(null);
    }
    setActiveTab(nextTab);
  }

  function handleResetData() {
    if (!window.confirm("Bạn có muốn khôi phục lại toàn bộ dữ liệu mẫu không?")) {
      return;
    }
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    setPosts(INITIAL_POSTS);
    setProfile(INITIAL_PROFILE);
    setFollowingIds(INITIAL_FOLLOWING_IDS);
    setLikedStoryIds([]);
    setSettings(INITIAL_SETTINGS);
    setTheme("light");
    setSearchQuery("");
    setActiveSearchFilter("");
    setViewingFriendId(null);
    setActiveTab("home");
  }

  const filteredPosts = activeSearchFilter
    ? posts.filter((post) => {
        const q = boDauTiengViet(activeSearchFilter);
        const tagMatch = (post.hashtags || []).some((t) =>
          boDauTiengViet(t).includes(q)
        );
        return (
          tagMatch ||
          boDauTiengViet(post.content || "").includes(q) ||
          boDauTiengViet(post.author || "").includes(q) ||
          boDauTiengViet(post.topic || "").includes(q)
        );
      })
    : posts;

  const activeFilterLabel = activeSearchFilter
    ? activeSearchFilter.startsWith("#")
      ? `Đang lọc theo thẻ: ${activeSearchFilter}`
      : `Đang lọc theo từ khóa: "${activeSearchFilter}"`
    : "";

  const viewingFriend = viewingFriendId
    ? CLASS_FRIENDS.find((f) => f.id === viewingFriendId) || null
    : null;

  return (
    <div className="ig-app-shell">
      {/* Lớp ảnh nền vườn hoa tím & ngôi nhà đồng bộ Sáng / Tối */}
      <div className="ambient-scene-bg" aria-hidden="true">
        <div
          className="ambient-scene-layer layer-day"
          style={{ backgroundImage: `url(${bgGardenDay})` }}
        />
        <div
          className="ambient-scene-layer layer-night"
          style={{ backgroundImage: `url(${bgGardenNight})` }}
        />
        <div className="ambient-scene-veil" />
      </div>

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

      <main className={`ig-main-container tab-${activeTab}`}>
        {activeTab === "home" && (
          <BangTinTrangChu
            profile={profile}
            posts={filteredPosts}
            friends={CLASS_FRIENDS}
            stories={syncedStories}
            viewedStoryIds={viewedStoryIds}
            showActivityStatus={settings.showActivityStatus}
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
            onOpenStory={(idx) => setActiveStoryIndex(idx)}
            onReactPost={handleReactPost}
            onDoubleLike={handleDoubleLike}
            onToggleSave={handleToggleSavePost}
            onAddComment={handleAddComment}
            onAddReply={handleAddReply}
            onEditPost={(post) => {
              setEditingPost(post);
              setComposerOpen(true);
            }}
            onDeletePost={handleDeletePost}
            onRestorePosts={() => setPosts(INITIAL_POSTS)}
            onClickHashtag={handleClickHashtag}
          />
        )}

        {activeTab === "profile" && (
          <TrangCaNhan
            profile={profile}
            friends={CLASS_FRIENDS}
            followingIds={followingIds}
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
            showActivityStatus={settings.showActivityStatus}
            onToggleFollow={handleToggleFollow}
            onOpenSettings={() => setActiveTab("settings")}
            onUpdateProfile={handleUpdateProfile}
            onToggleSavePost={handleToggleSavePost}
          />
        )}

        {activeTab === "settings" && (
          <TrangCaiDat
            profile={profile}
            theme={theme}
            settings={settings}
            onChangeTheme={setTheme}
            onUpdateSettings={setSettings}
            onResetData={handleResetData}
            onBack={() => setActiveTab("profile")}
          />
        )}
      </main>

      {/* Thanh điều hướng cố định 2 mục: Trang chủ & Cá nhân */}
      <ThanhDieuHuongDay
        activeTab={activeTab === "settings" ? "profile" : activeTab}
        onChangeTab={handleChangeTab}
      />

      {/* Hộp đăng & chỉnh sửa bài viết */}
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

      {/* Trình xem tin nổi bật 24h toàn màn hình */}
      {activeStoryIndex !== null && (
        <TrinhXemStory
          stories={syncedStories}
          startIndex={activeStoryIndex}
          likedStoryIds={likedStoryIds}
          onToggleLikeStory={handleToggleLikeStory}
          onOpenProfile={handleOpenUserProfile}
          onMarkViewed={handleMarkStoryViewed}
          onClose={() => setActiveStoryIndex(null)}
        />
      )}
    </div>
  );
}

export default App;
