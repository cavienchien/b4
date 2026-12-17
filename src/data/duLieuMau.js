/* ============================================================================
   TỆP: src/data/duLieuMau.js — KHO DỮ LIỆU MẪU TIẾNG VIỆT CHO MINI SPACE (b4)
   - [MỤC 1] DANH_SACH_NGUOI_DUNG (Danh sách người dùng mẫu để tìm kiếm & xem bài)
   - [MỤC 2] BAI_VIET_MAU (8 bài viết mẫu: chỉ gồm chữ và/hoặc hình ảnh)
   - [MỤC 3] HO_SO_MAU (Hồ sơ CHÂU: tên, ảnh đại diện, trạng thái, ảnh tường kỷ niệm)
   ============================================================================ */
import anhBai1 from "../assets/images/post1.jpg";
import anhBai2 from "../assets/images/post2.jpg";
import anhBai3 from "../assets/images/post3.jpg";
import anhBai4 from "../assets/images/post4.jpg";
import anhBai5 from "../assets/images/post5.jpg";
import anhDaiDienChau from "../assets/images/avatar-chau.jpg";
import anhTuong1 from "../assets/images/wall1.jpg";
import anhTuong2 from "../assets/images/wall2.jpg";
import anhTuong3 from "../assets/images/wall3.jpg";
import anhTuong4 from "../assets/images/wall4.jpg";

// [MỤC 1] DANH SÁCH NGƯỜI DÙNG MẪU
export const DANH_SACH_NGUOI_DUNG = [
  {
    ma: "minh-anh",
    ten: "Nguyễn Minh Anh",
    tenNgan: "Minh Anh",
    taiKhoan: "@minhanh",
    chuDaiDien: "MA",
    mauNen: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
    trangThai: "Đang viết mã React",
  },
  {
    ma: "quoc-bao",
    ten: "Trần Quốc Bảo",
    tenNgan: "Quốc Bảo",
    taiKhoan: "@quocbao",
    chuDaiDien: "QB",
    mauNen: "linear-gradient(135deg, #06b6d4, #2563eb)",
    trangThai: "Vừa xong bài thực hành",
  },
  {
    ma: "hoai-nam",
    ten: "Lê Hoài Nam",
    tenNgan: "Hoài Nam",
    taiKhoan: "@hoainam",
    chuDaiDien: "HN",
    mauNen: "linear-gradient(135deg, #f59e0b, #ef4444)",
    trangThai: "Cà phê học bài",
  },
  {
    ma: "thu-ha",
    ten: "Phạm Thu Hà",
    tenNgan: "Thu Hà",
    taiKhoan: "@thuha",
    chuDaiDien: "TH",
    mauNen: "linear-gradient(135deg, #ec4899, #8b5cf6)",
    trangThai: "Yêu thích màu dịu nhẹ",
  },
  {
    ma: "gia-huy",
    ten: "Võ Gia Huy",
    tenNgan: "Gia Huy",
    taiKhoan: "@giahuy",
    chuDaiDien: "GH",
    mauNen: "linear-gradient(135deg, #10b981, #0ea5e9)",
    trangThai: "Học nhóm sân trường",
  },
  {
    ma: "ngoc-linh",
    ten: "Đặng Ngọc Linh",
    tenNgan: "Ngọc Linh",
    taiKhoan: "@ngoclinh",
    chuDaiDien: "NL",
    mauNen: "linear-gradient(135deg, #f43f5e, #fb923c)",
    trangThai: "Thích trà sữa & âm nhạc",
  },
];

// [MỤC 2] DANH SÁCH BÀI VIẾT MẪU (CHỈ CHỮ VÀ/HOẶC HÌNH ẢNH)
export const BAI_VIET_MAU = [
  {
    ma: 1,
    maTacGia: "minh-anh",
    tacGia: "Nguyễn Minh Anh",
    chuDaiDien: "MA",
    mauNen: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
    gioDang: "08:30",
    chuDe: "Lập trình",
    noiDung:
      "Hôm nay bắt đầu học React + Vite! Cảm giác chia nhỏ từng phần giao diện rồi ghép lại thật sự rất cuốn.",
    luotThichGoc: 14,
    luotThich: 14,
    daThich: false,
    daLuu: false,
    hinhAnh: anhBai1,
    binhLuan: [
      {
        ma: 101,
        tacGia: "CHÂU",
        gioDang: "08:32",
        noiDung: "Cố lên nha, React học càng sâu càng thích!",
      },
    ],
  },
  {
    ma: 2,
    maTacGia: "quoc-bao",
    tacGia: "Trần Quốc Bảo",
    chuDaiDien: "QB",
    mauNen: "linear-gradient(135deg, #06b6d4, #2563eb)",
    gioDang: "09:20",
    chuDe: "Thiết kế giao diện",
    noiDung:
      "Mình vừa tạo thành phần đầu tiên và thử phối tông màu dịu nhẹ cho giao diện. Trông tối giản mà dễ nhìn hẳn!",
    luotThichGoc: 11,
    luotThich: 11,
    daThich: false,
    daLuu: false,
    hinhAnh: anhBai2,
    binhLuan: [
      {
        ma: 102,
        tacGia: "Lê Hoài Nam",
        gioDang: "09:25",
        noiDung: "Đẹp quá bạn ơi!",
      },
    ],
  },
  {
    ma: 3,
    maTacGia: "ngoc-linh",
    tacGia: "Đặng Ngọc Linh",
    chuDaiDien: "NL",
    mauNen: "linear-gradient(135deg, #f43f5e, #fb923c)",
    gioDang: "09:50",
    chuDe: "Học tập",
    noiDung:
      "Chia sẻ bí quyết ôn bài không buồn ngủ của mình: học 25 phút nghỉ 5 phút, uống thêm một ly trà sữa ít đường và bật nhạc không lời nhẹ nhàng, đảm bảo tỉnh táo 100% luôn! ✨",
    luotThichGoc: 19,
    luotThich: 19,
    daThich: false,
    daLuu: false,
    hinhAnh: "",
    binhLuan: [
      {
        ma: 401,
        tacGia: "Phạm Thu Hà",
        gioDang: "09:55",
        noiDung: "Mẹo hay quá trời, áp dụng liền!",
      },
    ],
  },
  {
    ma: 4,
    maTacGia: "hoai-nam",
    tacGia: "Lê Hoài Nam",
    chuDaiDien: "HN",
    mauNen: "linear-gradient(135deg, #f59e0b, #ef4444)",
    gioDang: "10:15",
    chuDe: "Cà phê",
    noiDung:
      "Truyền dữ liệu giữa các thành phần giúp tái sử dụng giao diện siêu gọn. Sáng nay ra quán quen làm ly bạc xỉu ngồi làm hết bài thực hành.",
    luotThichGoc: 9,
    luotThich: 9,
    daThich: false,
    daLuu: false,
    hinhAnh: anhBai3,
    binhLuan: [],
  },
  {
    ma: 5,
    maTacGia: "thu-ha",
    tacGia: "Phạm Thu Hà",
    chuDaiDien: "TH",
    mauNen: "linear-gradient(135deg, #ec4899, #8b5cf6)",
    gioDang: "11:30",
    chuDe: "Góc học tập",
    noiDung:
      "Trạng thái thay đổi, giao diện cập nhật tức thì! Dọn lại góc bàn học tông hồng tím cho có thêm động lực.",
    luotThichGoc: 22,
    luotThich: 22,
    daThich: false,
    daLuu: false,
    hinhAnh: anhBai4,
    binhLuan: [
      {
        ma: 103,
        tacGia: "Nguyễn Minh Anh",
        gioDang: "11:35",
        noiDung: "Bàn học nhìn mê thật sự!",
      },
    ],
  },
  {
    ma: 6,
    maTacGia: "gia-huy",
    tacGia: "Võ Gia Huy",
    chuDaiDien: "GH",
    mauNen: "linear-gradient(135deg, #10b981, #0ea5e9)",
    gioDang: "13:45",
    chuDe: "Hoạt động lớp",
    noiDung:
      "Cùng xây dựng MINI SPACE với cả lớp ngoài sân trường nắng đẹp nào!",
    luotThichGoc: 16,
    luotThich: 16,
    daThich: false,
    daLuu: false,
    hinhAnh: anhBai5,
    binhLuan: [
      {
        ma: 104,
        tacGia: "Phạm Thu Hà",
        gioDang: "13:50",
        noiDung: "Đội hình chất lượng cao luôn!",
      },
    ],
  },
  {
    ma: 7,
    maTacGia: "ngoc-linh",
    tacGia: "Đặng Ngọc Linh",
    chuDaiDien: "NL",
    mauNen: "linear-gradient(135deg, #f43f5e, #fb923c)",
    gioDang: "15:10",
    chuDe: "Ẩm thực",
    noiDung:
      "Tự thưởng ly trà sữa trân châu đường đen đủ vị sau khi sửa xong lỗi giao diện 🧋✨",
    luotThichGoc: 25,
    luotThich: 25,
    daThich: false,
    daLuu: false,
    hinhAnh: anhTuong1,
    binhLuan: [],
  },
  {
    ma: 8,
    maTacGia: "gia-huy",
    tacGia: "Võ Gia Huy",
    chuDaiDien: "GH",
    mauNen: "linear-gradient(135deg, #10b981, #0ea5e9)",
    gioDang: "22:15",
    chuDe: "Động lực",
    noiDung:
      "Góc học khuya cùng đèn mặt trăng và tách ca cao nóng. Chúc cả lớp hoàn thành bài thật xuất sắc 🌙🚀",
    luotThichGoc: 29,
    luotThich: 29,
    daThich: false,
    daLuu: false,
    hinhAnh: anhTuong4,
    binhLuan: [],
  },
];

// [MỤC 3] HỒ SƠ CÁ NHÂN MẪU (CHÂU)
export const HO_SO_MAU = {
  ten: "CHÂU",
  taiKhoan: "@chaungocminhthu",
  chuDaiDien: "C",
  bieuTuong: "🌙",
  anhDaiDien: anhDaiDienChau,
  mauNen: "linear-gradient(135deg, #ff4fa3, #7c3aed)",
  trangThai: "Xin chào, mình ở đây nè!",
  anhTuong: [
    {
      ma: "tuong-1",
      chuThich: "Đi trà sữa sau giờ học",
      ngay: "12/12",
      gocXoay: -4,
      kieuVien: "neon",
      mauNen: "linear-gradient(135deg, #1e1b4b, #4f46e5)",
      bieuTuong: "🧋",
      hinhAnh: anhTuong1,
    },
    {
      ma: "tuong-2",
      chuThich: "Ngủ bù cuối tuần",
      ngay: "10/12",
      gocXoay: 3,
      kieuVien: "trang",
      mauNen: "linear-gradient(135deg, #312e81, #9333ea)",
      bieuTuong: "🛌",
      hinhAnh: anhTuong2,
    },
    {
      ma: "tuong-3",
      chuThich: "Danh sách nhạc học khuya",
      ngay: "08/12",
      gocXoay: -2,
      kieuVien: "trang",
      mauNen: "linear-gradient(135deg, #0f172a, #0ea5e9)",
      bieuTuong: "🎧",
      hinhAnh: anhTuong3,
    },
    {
      ma: "tuong-4",
      chuThich: "Góc học tập 2 giờ sáng",
      ngay: "05/12",
      gocXoay: 4,
      kieuVien: "neon",
      mauNen: "linear-gradient(135deg, #4c1d95, #ec4899)",
      bieuTuong: "💻",
      hinhAnh: anhTuong4,
    },
  ],
};
