/* ============================================================================
   TỆP: src/services/postService.js — LỚP DỊCH VỤ KẾT NỐI REST API (BUỔI 8)
   - getPosts(signal): Gọi GET lấy 5 bài viết mẫu từ JSONPlaceholder & ánh xạ về cấu trúc b4
   - sendPost(post)  : Gọi POST gửi bài viết mới dạng JSON lên JSONPlaceholder
   ============================================================================ */
const API_URL = "https://jsonplaceholder.typicode.com/posts";

export async function getPosts(signal) {
  const response = await fetch(`${API_URL}?_limit=5`, { signal });
  if (!response.ok) {
    throw new Error("Không tải được bài viết");
  }

  const data = await response.json();

  // Ánh xạ dữ liệu API về đúng cấu trúc TheBaiViet của MINI SPACE (b4)
  return data.map((item) => ({
    ma: `api-${item.id}`,
    maTacGia: `api-user-${item.userId}`,
    tacGia: `Thành viên ${item.userId}`,
    chuDaiDien: `T${item.userId}`,
    anhDaiDien: "",
    mauNen: "linear-gradient(135deg, #0ea5e9, #6366f1)",
    gioDang: "Từ API",
    chuDe: "Công nghệ",
    noiDung: item.body,
    luotThichGoc: 0,
    luotThich: 0,
    daThich: false,
    daLuu: false,
    hinhAnh: "",
    binhLuan: [],
  }));
}

export async function sendPost(post) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: post.chuDe || post.topic || "Chia sẻ",
      body: post.noiDung || post.content || "",
      userId: 1,
    }),
  });

  if (!response.ok) {
    throw new Error("Gửi bài viết thất bại");
  }

  return response.json();
}
