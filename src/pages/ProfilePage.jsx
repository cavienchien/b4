/* ============================================================================
   TỆP: src/pages/ProfilePage.jsx — TRANG HỒ SƠ CÁ NHÂN "/profile" & "/profile/:userId"
   - "/profile" hoặc "/profile/chau": hiển thị trang cá nhân của chính bạn
   - "/profile/:userId" (vd /profile/minh-anh, /profile/quoc-bao): hiển thị đúng
     trang cá nhân và bài viết của tài khoản đó theo URL riêng biệt
   ============================================================================ */
import { Link, useParams } from "react-router-dom";
import TrangCaNhan from "../components/TrangCaNhan";

function ProfilePage({
  hoSo,
  danhSachNguoiDung = [],
  danhSachBaiViet = [],
  baiVietDaLuu = [],
  mucConHoSo,
  khiDoiMucCon,
  khiQuayLaiTrangTruoc,
  khiQuayLaiHoSoCuaToi,
  khiMoCaiDat,
  khiCapNhatHoSo,
  khiBoLuuBai,
}) {
  const { userId } = useParams();

  // Không có userId hoặc userId === "chau" -> hồ sơ của chính mình
  let nguoiDangXem = null;
  if (userId && userId !== "chau") {
    const timTrongMau = danhSachNguoiDung.find((u) => u.ma === userId);
    if (timTrongMau) {
      nguoiDangXem = timTrongMau;
    } else {
      const baiCuaNguoiNay = danhSachBaiViet.find(
        (bai) => bai.maTacGia === userId
      );
      if (baiCuaNguoiNay) {
        nguoiDangXem = {
          ma: userId,
          ten: baiCuaNguoiNay.tacGia || "Thành viên MINI SPACE",
          taiKhoan: `@${String(userId).replace(/[^a-z0-9_-]/gi, "").toLowerCase()}`,
          chuDaiDien: baiCuaNguoiNay.chuDaiDien || "TV",
          mauNen:
            baiCuaNguoiNay.mauNen ||
            "linear-gradient(135deg, #0ea5e9, #6366f1)",
          trangThai: "Thành viên cộng đồng MINI SPACE",
        };
      } else {
        return (
          <section className="panel-card router-page-card not-found-card">
            <h2>404</h2>
            <p>Không tìm thấy tài khoản @{userId}.</p>
            <Link to="/" className="btn-primary">
              ← Quay về Trang chủ
            </Link>
          </section>
        );
      }
    }
  }

  const baiVietCuaNguoiXem = nguoiDangXem
    ? danhSachBaiViet.filter((bai) => bai.maTacGia === nguoiDangXem.ma)
    : [];

  return (
    <TrangCaNhan
      hoSo={hoSo}
      baiVietDaLuu={baiVietDaLuu}
      nguoiDangXem={nguoiDangXem}
      baiVietCuaNguoiXem={baiVietCuaNguoiXem}
      mucConHoSo={mucConHoSo}
      khiDoiMucCon={khiDoiMucCon}
      khiQuayLaiTrangTruoc={khiQuayLaiTrangTruoc}
      khiQuayLaiHoSoCuaToi={khiQuayLaiHoSoCuaToi}
      khiMoCaiDat={khiMoCaiDat}
      khiCapNhatHoSo={khiCapNhatHoSo}
      khiBoLuuBai={khiBoLuuBai}
    />
  );
}

export default ProfilePage;
