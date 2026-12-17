# MINI SPACE (`b4`) — Ghi chú kiến trúc & luồng hoạt động

Ứng dụng mạng xã hội tối giản xây dựng bằng **ReactJS + Vite**, toàn bộ tên thành phần, biến, hàm, thuộc tính dữ liệu và chú thích đều viết bằng **tiếng Việt**, tách biệt hoàn toàn với `b3` (dùng khóa lưu riêng `mini_space_b4_*_v5`).  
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
    ├── index.css                     # Biến màu Sáng / Tối (data-theme="sang" | "toi")
    ├── App.css                       # Toàn bộ kiểu dáng giao diện + hiệu ứng nền mờ Sáng/Tối
    ├── App.jsx                       # Component CHA (Stateful): giữ State, xử lý logic, lưu trình duyệt
    ├── data/
    │   └── duLieuMau.js              # Dữ liệu mẫu: DANH_SACH_NGUOI_DUNG, BAI_VIET_MAU, HO_SO_MAU
    ├── assets/images/                # Ảnh bài viết, ảnh đại diện, ảnh tường, nền vườn hoa Sáng/Tối
    └── components/
        ├── ThanhTieuDe.jsx           # Logo MINI SPACE + thanh tìm kiếm (chức năng, người dùng, bài viết)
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
| 1 | **Chuyển trang** (Trang chủ / Cá nhân / Cài đặt) | `ThanhDieuHuongDay.jsx` (`khiChuyenTrang`) | `trangDangMo`, `xuLyChuyenTrang` |
| 2 | **Đăng & Sửa bài viết** (chỉ chữ và/hoặc ảnh) | `HopDangSuaBai.jsx` (`xuLyChonAnh`, `xuLyGuiBai`) | `xuLyLuuBaiViet` |
| 3 | **Thích bài viết** (rào cứng tối đa 1 lượt/bài) | `BangTinTrangChu.jsx` (`TheBaiViet`) | `xuLyThichBai`, `xuLyNhanDupThich` |
| 4 | **Lưu, Bình luận, Xóa bài viết** | `BangTinTrangChu.jsx` (`TheBaiViet`) | `xuLyLuuBoLuuBai`, `xuLyThemBinhLuan`, `xuLyXoaBaiViet` |
| 5 | **Tìm kiếm nhanh** (chức năng, người dùng, bài viết) | `ThanhTieuDe.jsx` (`boDauTiengViet`, `xuLyGuiTimKiem`) | `xuLyChayChucNang`, `xuLyMoTrangCaNhan`, `xuLyCuonToiBaiViet`, `xuLyGuiTimKiem` |
| 6 | **Hồ sơ, Đổi ảnh đại diện, Tường kỷ niệm** | `TrangCaNhan.jsx` (`xuLyLuuHoSo`, `xuLyDoiAnhDaiDien`, `xuLyTaiAnhLenTuong`, `xuLyXoaAnhTuong`) | `xuLyCapNhatHoSo` |
| 7 | **Đổi nền Sáng / Tối & Khôi phục dữ liệu** | `TrangCaiDat.jsx` (`khiDoiGiaoDien`, `khiKhoiPhucDuLieu`) | `giaoDien` + `useEffect(data-theme)`, `xuLyKhoiPhucDuLieu` |

---

## 4. Giải thích 5 tầng trong `return (...)` của `src/App.jsx`

Toàn bộ giao diện nằm trong `<div className="ig-app-shell">` gồm 5 tầng từ trên xuống:

1. **Tầng 1 — Lớp ảnh nền Sáng / Tối (`.ambient-scene-bg`)**:
   - Cố định phía sau toàn màn hình, chồng sẵn `anhNenBanNgay` (vườn hoa tím ban ngày) và `anhNenBanDem` (ngôi nhà lên đèn ban đêm) kèm lớp sương mờ `.ambient-scene-veil`.
   - Khi `giaoDien` đổi (`"sang"` ↔ `"toi"`), CSS tự chuyển mượt trong `0.65s`.
2. **Tầng 2 — Thanh tiêu đề (`<ThanhTieuDe />`)**:
   - Cố định ở đỉnh màn hình, chứa logo **MINI SPACE** (bấm về Trang chủ) và ô tìm kiếm nhanh.
3. **Tầng 3 — Khu vực nội dung chính (`<main>`) — Conditional Rendering (`&&`)**:
   - `trangDangMo === "trangChu"` → vẽ `<BangTinTrangChu />` với `baiVietDaLoc`.
   - `trangDangMo === "caNhan"` → vẽ `<TrangCaNhan />` cùng `baiVietDaLuu` (`danhSachBaiViet.filter(bai => bai.daLuu)`).
   - `trangDangMo === "caiDat"` → vẽ `<TrangCaiDat />`.
4. **Tầng 4 — Thanh điều hướng đáy (`<ThanhDieuHuongDay />`)**:
   - Gồm 2 nút **Trang chủ** và **Cá nhân**; khi mở `caiDat`, nút **Cá nhân** vẫn sáng đậm nhờ `trangDangMo === "caiDat" ? "caNhan" : trangDangMo`.
5. **Tầng 5 — Hộp nổi Đăng / Sửa bài viết (`{moHopDangBai && <HopDangSuaBai />}`)**:
   - Chỉ gắn vào DOM (**Mount**) khi `moHopDangBai === true` và gỡ bỏ (**Unmount**) khi đóng.

---

## 5. Luồng Hồ sơ & Tường kỷ niệm hoạt động như thế nào?

Luồng Hồ sơ vận hành qua 3 tệp: `src/data/duLieuMau.js` → `src/App.jsx` → `src/components/TrangCaNhan.jsx`.

- **Đổi ảnh đại diện (`xuLyDoiAnhDaiDien`):** Chọn ảnh từ máy → `FileReader` chuyển thành chuỗi Base64 → gọi `khiCapNhatHoSo` lên `App.jsx` → `xuLyCapNhatHoSo` cập nhật **ngay lập tức** ảnh mới cho `hoSo` lẫn tất cả bài viết do bạn đăng và lưu xuống `localStorage`.
- **Sửa hồ sơ (`xuLyLuuHoSo`):** Đổi **Tên hiển thị** và **Bong bóng trạng thái** → gọi `khiCapNhatHoSo` lên `App.jsx`.
- **Tường kỷ niệm (`hoSo.anhTuong`):**
  1. Duyệt mảng `hoSo.anhTuong` bằng `.map()` để vẽ lưới ảnh kèm chú thích và ngày đăng.
  2. **Tải ảnh mới (`xuLyTaiAnhLenTuong`):** Nhập chú thích → chọn ảnh → `FileReader` tạo Base64 → tạo `anhMoi` → gọi `khiCapNhatHoSo({ ...hoSo, anhTuong: [anhMoi, ...hoSo.anhTuong] })` *(Immutable)* → tự lưu vào `localStorage`.
  3. **Phóng to ảnh:** Bấm vào ảnh → `setAnhPhongTo(anh)` mở khung phóng to; bấm `✕` hoặc ra ngoài để đóng.
  4. **Xóa ảnh (`xuLyXoaAnhTuong`):** Bấm `🗑️` → `.filter(anh => anh.ma !== maAnh)` → gọi `khiCapNhatHoSo`.
  5. **Tab Bài viết đã lưu:** Đổi `mucDangXem` sang `"daLuu"` để xem và bấm **Bỏ lưu** (`khiBoLuuBai`).

---

## 6. Cơ chế rào cứng số lần Thích (`src/App.jsx`)

- Mỗi bài viết giữ mốc gốc `luotThichGoc` (không tính lượt của bạn).
- Khi bấm **Thích** (`xuLyThichBai`), số lượt thích luôn tính bằng:
  ```js
  luotThich = luotThichGoc + (trangThaiMoi ? 1 : 0)
  ```
  → Tuyệt đối chỉ có 2 giá trị: `luotThichGoc` hoặc `luotThichGoc + 1`.
- Khi nhấp đúp ảnh (`xuLyNhanDupThich`), nếu `bai.daThich` đã là `true` thì giữ nguyên, không cộng dồn và không tự hủy.

---

## 7. Đối chiếu 7 trụ cột Buổi 4 có trong `b4`

1. **State:** `useState` trong `App.jsx` (`danhSachBaiViet`, `hoSo`, `giaoDien`, `trangDangMo`, `tuKhoaTim`, `moHopDangBai`, `baiDangSua`) và state cục bộ ở các component con.
2. **Event:** `onClick`, `onDoubleClick`, `onChange`, `onSubmit`, `onFocus`, `onKeyDown`.
3. **Immutable:** Luôn tạo mảng/object mới (`[baiMoi, ...truoc]`, `truoc.map(...)`, `truoc.filter(...)`, `{ ...hoSo, ... }`).
4. **Stateful / Stateless:** `App.jsx` điều phối State chính; `TrangCaiDat.jsx` và `ThanhDieuHuongDay.jsx` là Stateless thuần nhận Props.
5. **Component Communication:** Con báo sự kiện ngược lên Cha qua Callback (`khiThichBai`, `khiLuuBai`, `khiCapNhatHoSo`, `khiChuyenTrang`...).
6. **One-way Data Flow:** Dữ liệu đi xuống qua Props, sự kiện báo lên qua Callback.
7. **Component Lifecycle:** `App` & các trang **Mount** lần đầu, **Update** khi State/Props đổi, và các hộp nổi (`HopDangSuaBai`, khung phóng to ảnh) **Mount / Unmount** theo điều kiện hiển thị.
