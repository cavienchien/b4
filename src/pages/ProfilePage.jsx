/* ============================================================================
   TỆP: src/pages/ProfilePage.jsx — TRANG HỒ SƠ CÁ NHÂN "/profile" (BUỔI 10)
   - Khi xem hồ sơ của mình: hiện TrangCaNhan đầy đủ + thẻ thông tin nhà phát triển
   - Khi bấm vào tài khoản bất kỳ: hiện đúng trang cá nhân & bài viết của tài khoản đó
   ============================================================================ */
import TrangCaNhan from "../components/TrangCaNhan";

function ProfilePage(props) {
  return <TrangCaNhan {...props} />;
}

export default ProfilePage;
