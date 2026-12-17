# MINI SPACE (`b4`) — Ghi chú kiến trúc & luồng hoạt động

Ứng dụng mạng xã hội tối giản xây dựng bằng **ReactJS + Vite**, tách biệt hoàn toàn với `b3` (dùng khóa `localStorage` riêng `mini_space_b4_*_v4`).  
Sinh viên thực hiện: **Châu Ngọc Minh Thư · 501250493**

---

## 1. Cách chạy dự án

```powershell
cd b4
npm install
npm run dev
```

Kiểm tra đóng gói & lỗi mã nguồn:
```powershell
npm run build
npm run lint
```

---

## 2. Cấu trúc thư mục & vai trò từng tệp

```text
b4/
├── index.html                        # Trang HTML gốc chứa thẻ <div id="root">
└── src/
    ├── main.jsx                      # Điểm khởi chạy: gắn <App /> vào #root
    ├── index.css                     # Biến màu Sáng / Tối (data-theme="light" | "dark")
    ├── App.css                       # Toàn bộ kiểu dáng giao diện + hiệu ứng nền mờ Sáng/Tối
    ├── App.jsx                       # Component CHA (Stateful): giữ State, xử lý logic, lưu localStorage
    ├── data/
    │   └── duLieuMau.js              # Dữ liệu mẫu: bạn bè, 8 bài viết (chữ + ảnh), hồ sơ & 4 ảnh tường
    ├── assets/images/                # Ảnh bài viết, ảnh đại diện, ảnh tường, nền vườn hoa Sáng/Tối
    └── components/
        ├── ThanhTieuDe.jsx           # Logo MINI SPACE + thanh tìm kiếm (chức năng, bạn bè, bài viết)
        ├── ThanhDieuHuongDay.jsx     # Thanh điều hướng cố định ở đáy gồm 2 mục: Trang chủ & Cá nhân
        ├── BangTinTrangChu.jsx       # Trang chủ: thanh mở đăng bài + bộ lọc + danh sách TheBaiViet
        ├── HopDangSuaBai.jsx         # Hộp nổi đăng bài mới / chỉnh sửa bài viết (chỉ chữ và/hoặc ảnh)
        ├── TrangCaNhan.jsx           # Trang cá nhân: hồ sơ, Tường kỷ niệm, Bài viết đã lưu
        └── TrangCaiDat.jsx           # Trang cài đặt: đổi Nền trắng/đen & Khôi phục dữ liệu mẫu
```

---

## 3. Bản đồ toàn bộ các luồng chức năng

Mọi chức năng đều chạy theo **One-way Data Flow (Luồng dữ liệu một chiều)**:
> `App.jsx` truyền dữ liệu xuống qua **Props** → Người dùng thao tác ở Component con → Con gọi **Callback** báo lên `App.jsx` → `App.jsx` cập nhật **State** theo kiểu **Immutable** → Tự lưu `localStorage` → React tự **Re-render** giao diện.

| # | Luồng chức năng | Tệp giao diện (Con) | Hàm xử lý tại Cha (`src/App.jsx`) |
| :-: | :--- | :--- | :--- |
| 1 | **Chuyển trang** (Trang chủ / Cá nhân / Cài đặt) | `ThanhDieuHuongDay.jsx` (`onChangeTab`) | `activeTab`, `handleChangeTab` |
| 2 | **Đăng & Sửa bài viết** (chỉ chữ và/hoặc ảnh) | `HopDangSuaBai.jsx` (`xuLyChonAnh`, `xuLyGuiBai`) | `handleSaveComposerPost` |
| 3 | **Thích bài viết** (rào cứng tối đa 1 lượt/bài) | `BangTinTrangChu.jsx` (`TheBaiViet`) | `handleToggleLike`, `handleDoubleLike` |
| 4 | **Lưu, Bình luận, Xóa bài viết** | `BangTinTrangChu.jsx` (`TheBaiViet`) | `handleToggleSavePost`, `handleAddComment`, `handleDeletePost` |
| 5 | **Tìm kiếm nhanh** (chức năng, bạn bè, bài viết) | `ThanhTieuDe.jsx` (`boDauTiengViet`, `xuLyGuiTimKiem`) | `handleRunFeature`, `handleOpenUserProfile`, `handleJumpToPost`, `handleSubmitSearch` |
| 6 | **Hồ sơ, Đổi avatar, Tường kỷ niệm** | `TrangCaNhan.jsx` (`xuLyLuuHoSo`, `xuLyDoiAnhDaiDien`, `xuLyTaiAnhLenTuong`, `xuLyXoaAnhTuong`) | `handleUpdateProfile` |
| 7 | **Đổi nền Sáng / Tối & Khôi phục dữ liệu** | `TrangCaiDat.jsx` (`onChangeTheme`, `onResetData`) | `theme` + `useEffect(data-theme)`, `handleResetData` |

---

## 4. Giải thích chi tiết 5 tầng trong `return (...)` của `src/App.jsx`

Toàn bộ giao diện nằm trong `<div className="ig-app-shell">` gồm 5 tầng từ trên xuống:

1. **Lớp ảnh nền Sáng / Tối (`.ambient-scene-bg`)**:
   - Cố định phía sau toàn màn hình (`position: fixed`), chồng sẵn 2 lớp ảnh `bgGardenDay` (vườn hoa tím ban ngày) và `bgGardenNight` (ngôi nhà lên đèn ban đêm) kèm lớp sương mờ `.ambient-scene-veil`.
   - Khi đổi `theme` (`light` ↔ `dark`), CSS tự chuyển mượt `opacity` trong `0.65s`.
2. **Thanh tiêu đề (`<ThanhTieuDe />`)**:
   - Cố định ở trên cùng, nhận `profile`, `friends`, `posts`, `searchQuery` và các callback điều hướng/tìm kiếm.
   - Bấm logo **MINI SPACE** sẽ xóa bộ lọc và quay về `"home"`.
3. **Khu vực nội dung chính (`<main>`) — Conditional Rendering (`&&`)**:
   - `activeTab === "home"` → hiển thị `<BangTinTrangChu />` với danh sách bài đã lọc (`filteredPosts`).
   - `activeTab === "profile"` → hiển thị `<TrangCaNhan />` cùng `savedPosts` (`posts.filter(p => p.saved)` — Derived State) và `viewingFriend` (khi xem trang của bạn bè từ ô tìm kiếm).
   - `activeTab === "settings"` → hiển thị `<TrangCaiDat />`.
4. **Thanh điều hướng đáy (`<ThanhDieuHuongDay />`)**:
   - Gồm 2 nút **Trang chủ** và **Cá nhân**. Biểu thức `activeTab === "settings" ? "profile" : activeTab` giúp nút **Cá nhân** vẫn được tô đậm khi đang mở trang Cài đặt.
5. **Hộp nổi Đăng / Sửa bài viết (`{composerOpen && <HopDangSuaBai />}`)**:
   - Chỉ gắn vào DOM (**Mount**) khi `composerOpen === true` và gỡ bỏ (**Unmount**) khi đóng.
   - Nếu `editingPost === null` → tạo bài mới; nếu có `editingPost` → nạp sẵn nội dung/ảnh cũ để chỉnh sửa.

---

## 5. Luồng Hồ sơ & Tường hồ sơ (Tường kỷ niệm) hoạt động như thế nào?

Luồng Hồ sơ vận hành qua 3 tệp: `src/data/duLieuMau.js` → `src/App.jsx` → `src/components/TrangCaNhan.jsx`.

### A. Khung đầu hồ sơ
- **Đổi ảnh đại diện (`xuLyDoiAnhDaiDien`):** Chọn ảnh từ máy → `FileReader` chuyển thành chuỗi Base64 → gọi `onUpdateProfile` lên `App.jsx` → `handleUpdateProfile` cập nhật **ngay lập tức** ảnh mới cho `profile` lẫn tất cả bài viết do bạn đăng và lưu xuống `localStorage`.
- **Sửa hồ sơ (`xuLyLuuHoSo`):** Đổi **Tên hiển thị** và **Bong bóng trạng thái** → gọi `onUpdateProfile` lên `App.jsx`.
- **⚙️ Cài đặt:** Gọi `onOpenSettings()` chuyển `activeTab` sang `"settings"`.

### B. Tường kỷ niệm (Tường hồ sơ)
1. **Hiển thị:** Duyệt mảng `profile.wallPhotos` bằng `.map()` để vẽ lưới khung ảnh kèm chú thích và ngày đăng.
2. **Tải ảnh lên tường (`xuLyTaiAnhLenTuong`):**
   - Nhập chú thích (`chuThichAnhTuong`) → chọn tệp ảnh → `FileReader` đọc ra Base64 → tạo object `anhMoi` (`id`, `caption`, `date`, `rotate`, `borderType`, `image`).
   - Gọi `onUpdateProfile({ ...profile, wallPhotos: [anhMoi, ...profile.wallPhotos] })` *(cập nhật Immutable — đưa ảnh mới lên đầu mảng)* → `App.jsx` lưu vào `localStorage` nên tải lại trang không bị mất.
3. **Phóng to ảnh:** Bấm vào ảnh → `setAnhPhongTo(anh)` mở hộp phóng to; bấm `✕` hoặc vùng tối ngoài ảnh để đóng (`setAnhPhongTo(null)`).
4. **Xóa ảnh (`xuLyXoaAnhTuong`):** Bấm `🗑️` → dùng `.filter(p => p.id !== maAnh)` tạo mảng mới không còn ảnh đó → gọi `onUpdateProfile` cập nhật lại State & `localStorage`.
5. **Chuyển tab Bài viết đã lưu:** Đổi `mucDangXem` sang `"saved"` để xem `savedPosts` và có thể bấm **Bỏ lưu** (`onToggleSavePost`).

---

## 6. Cơ chế rào cứng số lần Thích (`src/App.jsx`)

- Mỗi bài viết giữ mốc số lượt thích gốc `baseLikes` (chưa tính lượt của bạn).
- Khi bấm nút **Thích** (`handleToggleLike`), số lượt thích luôn tính bằng công thức:
  ```js
  likes = baseLikes + (nextLiked ? 1 : 0)
  ```
  → Tuyệt đối chỉ có 2 trạng thái: `baseLikes` (chưa thích) hoặc `baseLikes + 1` (đã thích), không bao giờ cộng quá `+1`.
- Khi nhấp đúp vào ảnh (`handleDoubleLike`), nếu `post.liked` đã là `true` thì trả về `post` giữ nguyên, không cộng dồn và không tự hủy.

---

## 7. Đối chiếu 7 trụ cột Buổi 4 có trong `b4`

1. **State:** `useState` trong `App.jsx` (`posts`, `profile`, `theme`, `activeTab`, `searchQuery`, `composerOpen`, `editingPost`) và state cục bộ ở các component con.
2. **Event:** `onClick`, `onDoubleClick`, `onChange`, `onSubmit`, `onFocus`, `onKeyDown`.
3. **Immutable:** Luôn tạo mảng/object mới (`[newPost, ...prev]`, `prev.map(...)`, `prev.filter(...)`, `{ ...profile, ... }`), không sửa trực tiếp State cũ.
4. **Stateful / Stateless:** `App.jsx` điều phối State chính; `TrangCaiDat.jsx`, `ThanhDieuHuongDay.jsx` là Stateless thuần nhận Props.
5. **Component Communication:** Con báo sự kiện ngược lên Cha thông qua các hàm Callback (`onToggleLike`, `onSavePost`, `onUpdateProfile`, `onChangeTab`...).
6. **One-way Data Flow:** Dữ liệu đi xuống qua Props, sự kiện đi lên qua Callback.
7. **Component Lifecycle:** `App` & các trang **Mount** lần đầu, **Update** mỗi khi State/Props thay đổi, và các trang/hộp nổi (`HopDangSuaBai`, khung phóng to ảnh) **Mount / Unmount** theo điều kiện hiển thị.
