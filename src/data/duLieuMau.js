/* ============================================================================
   TỆP: src/data/duLieuMau.js — KHO DỮ LIỆU MẪU TỐI GIẢN CHO MINI SPACE (b4)
   - [MỤC 1] CLASS_FRIENDS & INITIAL_FOLLOWING_IDS (Bạn bè & Danh sách theo dõi)
   - [MỤC 2] INITIAL_POSTS (8 bài viết mẫu: chỉ gồm chữ và/hoặc hình ảnh)
   - [MỤC 3] INITIAL_PROFILE (Hồ sơ CHÂU: tên, ảnh đại diện, trạng thái, Tường kỷ niệm)
   ============================================================================ */
import post1Img from "../assets/images/post1.jpg";
import post2Img from "../assets/images/post2.jpg";
import post3Img from "../assets/images/post3.jpg";
import post4Img from "../assets/images/post4.jpg";
import post5Img from "../assets/images/post5.jpg";
import avatarChauImg from "../assets/images/avatar-chau.jpg";
import wall1Img from "../assets/images/wall1.jpg";
import wall2Img from "../assets/images/wall2.jpg";
import wall3Img from "../assets/images/wall3.jpg";
import wall4Img from "../assets/images/wall4.jpg";

// [MỤC 1] DANH SÁCH NGƯỜI DÙNG
export const CLASS_FRIENDS = [
  {
    id: "minh-anh",
    name: "Nguyễn Minh Anh",
    shortName: "Minh Anh",
    handle: "@minhanh",
    avatarText: "MA",
    avatarBg: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
    status: "Đang viết mã React",
    online: true,
    followsMe: true,
  },
  {
    id: "quoc-bao",
    name: "Trần Quốc Bảo",
    shortName: "Quốc Bảo",
    handle: "@quocbao",
    avatarText: "QB",
    avatarBg: "linear-gradient(135deg, #06b6d4, #2563eb)",
    status: "Vừa xong bài thực hành",
    online: false,
    followsMe: true,
  },
  {
    id: "hoai-nam",
    name: "Lê Hoài Nam",
    shortName: "Hoài Nam",
    handle: "@hoainam",
    avatarText: "HN",
    avatarBg: "linear-gradient(135deg, #f59e0b, #ef4444)",
    status: "Cà phê học bài",
    online: false,
    followsMe: true,
  },
  {
    id: "thu-ha",
    name: "Phạm Thu Hà",
    shortName: "Thu Hà",
    handle: "@thuha",
    avatarText: "TH",
    avatarBg: "linear-gradient(135deg, #ec4899, #8b5cf6)",
    status: "Yêu thích màu dịu nhẹ",
    online: true,
    followsMe: true,
  },
  {
    id: "gia-huy",
    name: "Võ Gia Huy",
    shortName: "Gia Huy",
    handle: "@giahuy",
    avatarText: "GH",
    avatarBg: "linear-gradient(135deg, #10b981, #0ea5e9)",
    status: "Học nhóm sân trường",
    online: true,
    followsMe: false,
  },
  {
    id: "ngoc-linh",
    name: "Đặng Ngọc Linh",
    shortName: "Ngọc Linh",
    handle: "@ngoclinh",
    avatarText: "NL",
    avatarBg: "linear-gradient(135deg, #f43f5e, #fb923c)",
    status: "Thích trà sữa & âm nhạc",
    online: false,
    followsMe: false,
  },
];

// Danh sách mã người dùng mà CHÂU đang theo dõi ban đầu
export const INITIAL_FOLLOWING_IDS = [
  "minh-anh",
  "quoc-bao",
  "thu-ha",
  "gia-huy",
];

// [MỤC 2] DANH SÁCH BÀI VIẾT MẪU (CHỈ CHỮ VÀ/HOẶC HÌNH ẢNH)
export const INITIAL_POSTS = [
  {
    id: 1,
    authorId: "minh-anh",
    author: "Nguyễn Minh Anh",
    avatarText: "MA",
    avatarBg: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
    time: "08:30",
    topic: "Lập trình",
    content:
      "Hôm nay bắt đầu học React + Vite! Cảm giác chia nhỏ từng phần giao diện rồi ghép lại thật sự rất cuốn.",
    baseLikes: 14,
    likes: 14,
    liked: false,
    saved: false,
    image: post1Img,
    comments: [
      {
        id: 101,
        author: "CHÂU",
        time: "08:32",
        text: "Cố lên nha, React học càng sâu càng thích!",
      },
    ],
  },
  {
    id: 2,
    authorId: "quoc-bao",
    author: "Trần Quốc Bảo",
    avatarText: "QB",
    avatarBg: "linear-gradient(135deg, #06b6d4, #2563eb)",
    time: "09:20",
    topic: "Thiết kế giao diện",
    content:
      "Mình vừa tạo thành phần đầu tiên và thử phối tông màu dịu nhẹ cho giao diện. Trông tối giản mà dễ nhìn hẳn!",
    baseLikes: 11,
    likes: 11,
    liked: false,
    saved: false,
    image: post2Img,
    comments: [
      {
        id: 102,
        author: "Lê Hoài Nam",
        time: "09:25",
        text: "Đẹp quá bạn ơi!",
      },
    ],
  },
  {
    id: 3,
    authorId: "ngoc-linh",
    author: "Đặng Ngọc Linh",
    avatarText: "NL",
    avatarBg: "linear-gradient(135deg, #f43f5e, #fb923c)",
    time: "09:50",
    topic: "Học tập",
    content:
      "Chia sẻ bí quyết ôn bài không buồn ngủ của mình: học 25 phút nghỉ 5 phút, uống thêm một ly trà sữa ít đường và bật nhạc không lời nhẹ nhàng, đảm bảo tỉnh táo 100% luôn! ✨",
    baseLikes: 19,
    likes: 19,
    liked: false,
    saved: false,
    image: "",
    comments: [
      {
        id: 401,
        author: "Phạm Thu Hà",
        time: "09:55",
        text: "Mẹo hay quá trời, áp dụng liền!",
      },
    ],
  },
  {
    id: 4,
    authorId: "hoai-nam",
    author: "Lê Hoài Nam",
    avatarText: "HN",
    avatarBg: "linear-gradient(135deg, #f59e0b, #ef4444)",
    time: "10:15",
    topic: "Cà phê",
    content:
      "Truyền dữ liệu giữa các thành phần giúp tái sử dụng giao diện siêu gọn. Sáng nay ra quán quen làm ly bạc xỉu ngồi làm hết bài thực hành.",
    baseLikes: 9,
    likes: 9,
    liked: false,
    saved: false,
    image: post3Img,
    comments: [],
  },
  {
    id: 5,
    authorId: "thu-ha",
    author: "Phạm Thu Hà",
    avatarText: "TH",
    avatarBg: "linear-gradient(135deg, #ec4899, #8b5cf6)",
    time: "11:30",
    topic: "Góc học tập",
    content:
      "Trạng thái thay đổi, giao diện cập nhật tức thì! Dọn lại góc bàn học tông hồng tím cho có thêm động lực.",
    baseLikes: 22,
    likes: 22,
    liked: false,
    saved: false,
    image: post4Img,
    comments: [
      {
        id: 103,
        author: "Nguyễn Minh Anh",
        time: "11:35",
        text: "Bàn học nhìn mê thật sự!",
      },
    ],
  },
  {
    id: 6,
    authorId: "gia-huy",
    author: "Võ Gia Huy",
    avatarText: "GH",
    avatarBg: "linear-gradient(135deg, #10b981, #0ea5e9)",
    time: "13:45",
    topic: "Hoạt động lớp",
    content:
      "Cùng xây dựng MINI SPACE với cả lớp ngoài sân trường nắng đẹp nào!",
    baseLikes: 16,
    likes: 16,
    liked: false,
    saved: false,
    image: post5Img,
    comments: [
      {
        id: 104,
        author: "Phạm Thu Hà",
        time: "13:50",
        text: "Đội hình chất lượng cao luôn!",
      },
    ],
  },
  {
    id: 7,
    authorId: "ngoc-linh",
    author: "Đặng Ngọc Linh",
    avatarText: "NL",
    avatarBg: "linear-gradient(135deg, #f43f5e, #fb923c)",
    time: "15:10",
    topic: "Ẩm thực",
    content:
      "Tự thưởng ly trà sữa trân châu đường đen đủ vị sau khi sửa xong lỗi giao diện 🧋✨",
    baseLikes: 25,
    likes: 25,
    liked: false,
    saved: false,
    image: wall1Img,
    comments: [],
  },
  {
    id: 8,
    authorId: "gia-huy",
    author: "Võ Gia Huy",
    avatarText: "GH",
    avatarBg: "linear-gradient(135deg, #10b981, #0ea5e9)",
    time: "22:15",
    topic: "Động lực",
    content:
      "Góc học khuya cùng đèn mặt trăng và tách ca cao nóng. Chúc cả lớp hoàn thành bài thật xuất sắc 🌙🚀",
    baseLikes: 29,
    likes: 29,
    liked: false,
    saved: false,
    image: wall4Img,
    comments: [],
  },
];

// [MỤC 3] HỒ SƠ CÁ NHÂN (CHÂU)
export const INITIAL_PROFILE = {
  name: "CHÂU",
  handle: "@chaungocminhthu",
  avatarText: "C",
  avatarEmoji: "🌙",
  avatarImage: avatarChauImg,
  avatarBg: "linear-gradient(135deg, #ff4fa3, #7c3aed)",
  statusBubble: "Xin chào, mình ở đây nè!",
  wallPhotos: [
    {
      id: "wall-1",
      caption: "Đi trà sữa sau giờ học",
      date: "12/12",
      rotate: -4,
      borderType: "neon",
      bg: "linear-gradient(135deg, #1e1b4b, #4f46e5)",
      emoji: "🧋",
      image: wall1Img,
    },
    {
      id: "wall-2",
      caption: "Ngủ bù cuối tuần",
      date: "10/12",
      rotate: 3,
      borderType: "white",
      bg: "linear-gradient(135deg, #312e81, #9333ea)",
      emoji: "🛌",
      image: wall2Img,
    },
    {
      id: "wall-3",
      caption: "Danh sách nhạc học khuya",
      date: "08/12",
      rotate: -2,
      borderType: "white",
      bg: "linear-gradient(135deg, #0f172a, #0ea5e9)",
      emoji: "🎧",
      image: wall3Img,
    },
    {
      id: "wall-4",
      caption: "Góc học tập 2 giờ sáng",
      date: "05/12",
      rotate: 4,
      borderType: "neon",
      bg: "linear-gradient(135deg, #4c1d95, #ec4899)",
      emoji: "💻",
      image: wall4Img,
    },
  ],
};
