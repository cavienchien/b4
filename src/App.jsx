/* ============================================================================
   TỆP: src/App.jsx — TRUNG TÂM ĐIỀU PHỐI ỨNG DỤNG MINI SPACE (b4)
   Gồm 5 khối rõ ràng, dễ tra cứu:
   - [KHỐI 1] Khóa lưu trình duyệt & hàm hỗ trợ
   - [KHỐI 2] Khai báo State (Trang đang mở, Giao diện Sáng/Tối, Tìm kiếm, Bài viết, Hồ sơ)
   - [KHỐI 3] Xử lý Bài viết (Đăng/Sửa chữ+ảnh, Rào cứng 1 lượt Thích, Lưu, Bình luận, Xóa)
   - [KHỐI 4] Xử lý Hồ sơ & Tường kỷ niệm (Đồng bộ ảnh đại diện, Tìm kiếm, Khôi phục dữ liệu)
   - [KHỐI 5] Khối return: Ảnh nền Sáng/Tối + Thanh tiêu đề + 3 trang + Thanh đáy + Hộp đăng bài
   ============================================================================ */
import { useEffect, useState } from "react";
import { Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import "./App.css";
import ThanhTieuDe from "./components/ThanhTieuDe";
import ThanhDieuHuongDay from "./components/ThanhDieuHuongDay";
import TrangCaiDat from "./components/TrangCaiDat";
import HopDangSuaBai from "./components/HopDangSuaBai";
import HomePage from "./pages/HomePage";
import CreatePostPage from "./pages/CreatePostPage";
import MapPage from "./pages/MapPage";
import ProfilePage from "./pages/ProfilePage";
import AboutPage from "./pages/AboutPage";
import {
  BAI_VIET_MAU,
  DANH_SACH_NGUOI_DUNG,
  HO_SO_MAU,
} from "./data/duLieuMau";
import { getPosts, sendPost } from "./services/postService";
import anhNenBanNgay from "./assets/images/bg-garden-day.jpg";
import anhNenBanDem from "./assets/images/bg-garden-night.jpg";

// [KHỐI 1] KHÓA LƯU TRÌNH DUYỆT & HÀM HỖ TRỢ
const KHOA_LUU_TRU = {
  BAI_VIET: "mini_space_b4_bai_viet_v6",
  HO_SO: "mini_space_b4_ho_so_v5",
  GIAO_DIEN: "mini_space_b4_giao_dien_v5",
};

// Đọc dữ liệu đã lưu trong trình duyệt (localStorage)
function docTuBoNho(khoa, giaTriMacDinh) {
  try {
    const duLieu = localStorage.getItem(khoa);
    return duLieu ? JSON.parse(duLieu) : giaTriMacDinh;
  } catch {
    return giaTriMacDinh;
  }
}

// Lưu dữ liệu xuống trình duyệt (localStorage)
function luuVaoBoNho(khoa, giaTri) {
  try {
    localStorage.setItem(khoa, JSON.stringify(giaTri));
  } catch {
    alert(
      "Bộ nhớ trình duyệt đã đầy (ảnh quá nặng). Hãy thử chọn ảnh nhẹ hơn nhé!"
    );
  }
}

// Lấy giờ:phút hiện tại để gắn lên bài viết / bình luận mới
function layGioHienTai() {
  const bayGio = new Date();
  const gio = String(bayGio.getHours()).padStart(2, "0");
  const phut = String(bayGio.getMinutes()).padStart(2, "0");
  return `${gio}:${phut}`;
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
  const navigate = useNavigate();
  const routerLocation = useLocation();

  // [KHỐI 2] CÁC STATE CHÍNH
  const [maNguoiDangXem, setMaNguoiDangXem] = useState(null);
  const [taiKhoanKhacTam, setTaiKhoanKhacTam] = useState(null);
  const [mucConHoSo, setMucConHoSo] = useState("tuong"); // "tuong" | "daLuu"

  const [giaoDien, setGiaoDien] = useState(() =>
    docTuBoNho(KHOA_LUU_TRU.GIAO_DIEN, "sang")
  );

  const [tuKhoaTim, setTuKhoaTim] = useState("");
  const [boLocTimKiem, setBoLocTimKiem] = useState("");
  const [chuDeChon, setChuDeChon] = useState("Tất cả");
  const [chiXemDaThich, setChiXemDaThich] = useState(false);

  const [moHopDangBai, setMoHopDangBai] = useState(false);
  const [baiDangSua, setBaiDangSua] = useState(null);
  const [hienBangTin, setHienBangTin] = useState(true);

  // State kết nối REST API (Buổi 8: GET, POST, Loading, Error)
  const [dangTaiApi, setDangTaiApi] = useState(true);
  const [loiTaiApi, setLoiTaiApi] = useState("");
  const [dangTaiLaiApi, setDangTaiLaiApi] = useState(false);
  const [dangGuiBai, setDangGuiBai] = useState(false);
  const [loiGuiBai, setLoiGuiBai] = useState("");

  // State chọn user để đăng bài (cột phải trang chủ)
  const [maNguoiDangBai, setMaNguoiDangBai] = useState("chau");

  // State bản đồ Mapbox & vị trí chọn trên bản đồ (Buổi 9)
  const [showMap, setShowMap] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [viTriDinhKem, setViTriDinhKem] = useState(null);

  const [danhSachBaiViet, setDanhSachBaiViet] = useState(() =>
    docTuBoNho(KHOA_LUU_TRU.BAI_VIET, BAI_VIET_MAU)
  );
  const [hoSo, setHoSo] = useState(() =>
    docTuBoNho(KHOA_LUU_TRU.HO_SO, HO_SO_MAU)
  );

  // Đồng bộ giao diện Sáng / Tối lên thẻ <html> và lưu trình duyệt
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", giaoDien);
    luuVaoBoNho(KHOA_LUU_TRU.GIAO_DIEN, giaoDien);
  }, [giaoDien]);

  // Tự động lưu dữ liệu vào bộ nhớ trình duyệt riêng của b4
  useEffect(
    () => luuVaoBoNho(KHOA_LUU_TRU.BAI_VIET, danhSachBaiViet),
    [danhSachBaiViet]
  );
  useEffect(() => luuVaoBoNho(KHOA_LUU_TRU.HO_SO, hoSo), [hoSo]);

  // Cập nhật tiêu đề tab trình duyệt theo số bài viết
  useEffect(() => {
    document.title = `MINI SPACE - ${danhSachBaiViet.length} bài viết`;
  }, [danhSachBaiViet.length]);

  // Gọi GET lấy 5 bài viết từ REST API khi mở ứng dụng (có AbortController & chống trùng ID)
  useEffect(() => {
    const controller = new AbortController();

    async function taiBaiVietTuApi() {
      try {
        setDangTaiApi(true);
        setLoiTaiApi("");
        const baiApi = await getPosts(controller.signal);
        setDanhSachBaiViet((truoc) => {
          const maDaCo = new Set(truoc.map((bai) => bai.ma));
          const baiApiMoi = baiApi.filter((bai) => !maDaCo.has(bai.ma));
          return [...truoc, ...baiApiMoi];
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          setLoiTaiApi(err.message || "Không tải được bài viết");
        }
      } finally {
        if (!controller.signal.aborted) {
          setDangTaiApi(false);
        }
      }
    }

    taiBaiVietTuApi();
    return () => controller.abort();
  }, []);

  // Nút "Tải lại từ API" có trạng thái Loading riêng và tránh thêm trùng ID bài API
  async function xuLyTaiLaiApi() {
    try {
      setDangTaiLaiApi(true);
      setLoiTaiApi("");
      const baiApi = await getPosts();
      setDanhSachBaiViet((truoc) => {
        const maDaCo = new Set(truoc.map((bai) => bai.ma));
        const baiApiMoi = baiApi.filter((bai) => !maDaCo.has(bai.ma));
        return [...truoc, ...baiApiMoi];
      });
    } catch (err) {
      setLoiTaiApi(err.message || "Không tải được bài viết");
    } finally {
      setDangTaiLaiApi(false);
    }
  }

  // [KHỐI 3] XỬ LÝ BÀI VIẾT (ĐĂNG POST API / SỬA CHỮ+ẢNH, RÀO CỨNG 1 LƯỢT THÍCH, LƯU, BÌNH LUẬN, XÓA)
  async function xuLyLuuBaiViet(duLieuGui) {
    if (duLieuGui.ma) {
      setDanhSachBaiViet((truoc) =>
        truoc.map((bai) =>
          bai.ma === duLieuGui.ma
            ? {
                ...bai,
                noiDung: duLieuGui.noiDung,
                chuDe: duLieuGui.chuDe || bai.chuDe,
                hinhAnh: duLieuGui.hinhAnh,
                location: duLieuGui.location || null,
                daSua: true,
              }
            : bai
        )
      );
      return true;
    }

    try {
      setDangGuiBai(true);
      setLoiGuiBai("");
      await sendPost(duLieuGui);

      const baiMoi = {
        ma: `local-${Date.now()}`,
        maTacGia: tacGiaDangChon.ma,
        tacGia: tacGiaDangChon.ten,
        chuDaiDien: tacGiaDangChon.bieuTuong || tacGiaDangChon.chuDaiDien,
        anhDaiDien: tacGiaDangChon.anhDaiDien || "",
        mauNen: tacGiaDangChon.mauNen,
        gioDang: layGioHienTai(),
        chuDe: duLieuGui.chuDe || "Chia sẻ",
        noiDung: duLieuGui.noiDung,
        luotThichGoc: 0,
        luotThich: 0,
        daThich: false,
        daLuu: false,
        hinhAnh: duLieuGui.hinhAnh || "",
        location: duLieuGui.location || viTriDinhKem || null,
        binhLuan: [],
      };
      setDanhSachBaiViet((truoc) => [baiMoi, ...truoc]);
      setViTriDinhKem(null);
      setHienBangTin(true);
      setChuDeChon("Tất cả");
      setChiXemDaThich(false);
      if (routerLocation.pathname !== "/") {
        navigate("/");
      }
      return true;
    } catch (err) {
      setLoiGuiBai(err.message || "Gửi bài viết thất bại");
      return false;
    } finally {
      setDangGuiBai(false);
    }
  }

  // Rào cứng tối đa 1 lượt thích / bài viết (luôn tính từ luotThichGoc + 0 hoặc +1)
  function xuLyThichBai(maBai) {
    setDanhSachBaiViet((truoc) =>
      truoc.map((bai) => {
        if (bai.ma !== maBai) return bai;
        const goc =
          typeof bai.luotThichGoc === "number"
            ? Math.max(0, bai.luotThichGoc)
            : Math.max(0, (Number(bai.luotThich) || 0) - (bai.daThich ? 1 : 0));
        const trangThaiMoi = !bai.daThich;
        return {
          ...bai,
          luotThichGoc: goc,
          daThich: trangThaiMoi,
          luotThich: goc + (trangThaiMoi ? 1 : 0),
        };
      })
    );
  }

  // Nhấp đúp ảnh: chỉ thích tối đa 1 lần (nếu đã thích rồi thì giữ nguyên)
  function xuLyNhanDupThich(maBai) {
    setDanhSachBaiViet((truoc) =>
      truoc.map((bai) => {
        if (bai.ma !== maBai || bai.daThich) return bai;
        const goc =
          typeof bai.luotThichGoc === "number"
            ? Math.max(0, bai.luotThichGoc)
            : Math.max(0, Number(bai.luotThich) || 0);
        return {
          ...bai,
          luotThichGoc: goc,
          daThich: true,
          luotThich: goc + 1,
        };
      })
    );
  }

  // Bật / tắt trạng thái Lưu của 1 bài viết
  function xuLyLuuBoLuuBai(maBai) {
    setDanhSachBaiViet((truoc) =>
      truoc.map((bai) =>
        bai.ma === maBai ? { ...bai, daLuu: !bai.daLuu } : bai
      )
    );
  }

  // Thêm 1 bình luận mới vào cuối danh sách bình luận của bài viết
  function xuLyThemBinhLuan(maBai, noiDung) {
    setDanhSachBaiViet((truoc) =>
      truoc.map((bai) =>
        bai.ma === maBai
          ? {
              ...bai,
              binhLuan: [
                ...bai.binhLuan,
                {
                  ma: Date.now(),
                  tacGia: hoSo.ten,
                  gioDang: layGioHienTai(),
                  noiDung,
                },
              ],
            }
          : bai
      )
    );
  }

  // Xóa 1 bài viết khỏi danh sách bằng .filter() (Immutable)
  function xuLyXoaBaiViet(maBai) {
    setDanhSachBaiViet((truoc) => truoc.filter((bai) => bai.ma !== maBai));
  }

  // [KHỐI 4] XỬ LÝ HỒ SƠ, TƯỜNG KỶ NIỆM & TÌM KIẾM
  // Khi đổi ảnh đại diện / tên / thêm hoặc xóa ảnh tường -> cập nhật ngay hồ sơ & bài viết của CHÂU
  function xuLyCapNhatHoSo(hoSoMoi) {
    setHoSo(hoSoMoi);
    setDanhSachBaiViet((truoc) =>
      truoc.map((bai) =>
        !bai.maTacGia || bai.maTacGia === "chau"
          ? {
              ...bai,
              tacGia: hoSoMoi.ten,
              anhDaiDien: hoSoMoi.anhDaiDien || "",
              chuDaiDien: hoSoMoi.bieuTuong || hoSoMoi.chuDaiDien,
              mauNen: hoSoMoi.mauNen,
            }
          : bai
      )
    );
  }

  // Mở trang cá nhân theo URL riêng của từng tài khoản (/profile/chau, /profile/minh-anh, ...)
  function xuLyMoTrangCaNhan(maTacGia) {
    const maHopLe = maTacGia || "chau";
    setMaNguoiDangXem(maHopLe === "chau" ? null : maHopLe);
    setTaiKhoanKhacTam(null);
    navigate(`/profile/${maHopLe}`);
  }

  // Chạy lối tắt chức năng khi chọn trong thanh tìm kiếm
  function xuLyChayChucNang(maChucNang) {
    setTuKhoaTim("");
    if (maChucNang === "ve-trang-chu") {
      setBoLocTimKiem("");
      navigate("/");
    } else if (maChucNang === "mo-dang-bai") {
      setBaiDangSua(null);
      navigate("/create");
    } else if (maChucNang === "mo-ca-nhan" || maChucNang === "mo-tuong") {
      setMaNguoiDangXem(null);
      setTaiKhoanKhacTam(null);
      setMucConHoSo("tuong");
      navigate("/profile");
    } else if (maChucNang === "mo-da-luu") {
      setMaNguoiDangXem(null);
      setTaiKhoanKhacTam(null);
      setMucConHoSo("daLuu");
      navigate("/profile");
    } else if (maChucNang === "mo-cai-dat") {
      setMaNguoiDangXem(null);
      setTaiKhoanKhacTam(null);
      navigate("/settings");
    } else if (maChucNang === "doi-giao-dien") {
      setGiaoDien((truoc) => (truoc === "sang" ? "toi" : "sang"));
    }
  }

  // Chuyển về Trang chủ và cuộn tới đúng bài viết vừa chọn trong tìm kiếm
  function xuLyCuonToiBaiViet(maBai) {
    setBoLocTimKiem("");
    setTuKhoaTim("");
    navigate("/");
    setTimeout(() => {
      const phanTu = document.getElementById(`bai-viet-${maBai}`);
      if (phanTu) phanTu.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  }

  // Lọc bảng tin Trang chủ theo từ khóa tìm kiếm
  function xuLyGuiTimKiem(tuKhoa) {
    setBoLocTimKiem(tuKhoa.trim());
    navigate("/");
  }

  // Đổi trang ở thanh điều hướng đáy (Trang chủ <-> Cá nhân)
  function xuLyChuyenTrang(trangMoi) {
    if (trangMoi === "caNhan") {
      setMaNguoiDangXem(null);
      setTaiKhoanKhacTam(null);
      navigate("/profile");
    } else {
      navigate("/");
    }
  }

  // Xóa dữ liệu lưu cục bộ và khôi phục toàn bộ dữ liệu mẫu ban đầu
  function xuLyKhoiPhucDuLieu() {
    if (!window.confirm("Bạn có muốn khôi phục lại toàn bộ dữ liệu mẫu không?")) {
      return;
    }
    Object.values(KHOA_LUU_TRU).forEach((k) => localStorage.removeItem(k));
    setDanhSachBaiViet(BAI_VIET_MAU);
    setHoSo(HO_SO_MAU);
    setGiaoDien("sang");
    setTuKhoaTim("");
    setBoLocTimKiem("");
    setChuDeChon("Tất cả");
    setChiXemDaThich(false);
    setMaNguoiDangXem(null);
    setTaiKhoanKhacTam(null);
    navigate("/");
  }

  // Đặt lại toàn bộ bộ lọc (chủ đề, bài đã thích và từ khóa tìm kiếm)
  function xuLyXoaTatCaBoLoc() {
    setChuDeChon("Tất cả");
    setChiXemDaThich(false);
    setTuKhoaTim("");
    setBoLocTimKiem("");
  }

  // Danh sách bài viết sau khi kết hợp lọc theo chủ đề, bài đã thích và từ khóa tìm kiếm
  const baiVietDaLoc = danhSachBaiViet.filter((bai) => {
    const khopChuDe = chuDeChon === "Tất cả" || bai.chuDe === chuDeChon;
    const khopDaThich = !chiXemDaThich || bai.daThich;
    const tuKhoa = boDauTiengViet(boLocTimKiem);
    const khopTimKiem =
      !tuKhoa ||
      boDauTiengViet(bai.noiDung || "").includes(tuKhoa) ||
      boDauTiengViet(bai.tacGia || "").includes(tuKhoa) ||
      boDauTiengViet(bai.chuDe || "").includes(tuKhoa) ||
      boDauTiengViet(bai.location?.placeName || "").includes(tuKhoa);
    return khopChuDe && khopDaThich && khopTimKiem;
  });

  const soBaiApi = danhSachBaiViet.filter((bai) =>
    String(bai.ma).startsWith("api-")
  ).length;
  const soBaiCucBo = danhSachBaiViet.length - soBaiApi;

  const dangCoBoLoc =
    chuDeChon !== "Tất cả" || chiXemDaThich || Boolean(boLocTimKiem);

  const nhanBoLoc = boLocTimKiem
    ? `Đang lọc theo từ khóa: "${boLocTimKiem}"`
    : "";

  const dangOTrangChu = routerLocation.pathname === "/";
  const trangThanhDay =
    routerLocation.pathname.startsWith("/profile") ||
    routerLocation.pathname === "/settings"
      ? "caNhan"
      : dangOTrangChu
        ? "trangChu"
        : "";

  // User đang được chọn để đăng bài (mặc định là hồ sơ cá nhân "chau")
  const tacGiaDangChon =
    maNguoiDangBai === "chau"
      ? { ...hoSo, ma: "chau" }
      : DANH_SACH_NGUOI_DUNG.find((u) => u.ma === maNguoiDangBai) || {
          ...hoSo,
          ma: "chau",
        };

  // [KHỐI 5] GIAO DIỆN CHÍNH (5 tầng từ trên xuống dưới)
  return (
    <div className="ig-app-shell">
      {/* Tầng 1: Ảnh nền cố định phía sau (chuyển mượt giữa vườn hoa ban ngày & ngôi nhà lên đèn ban đêm) */}
      <div className="ambient-scene-bg" aria-hidden="true">
        <div
          className="ambient-scene-layer layer-day"
          style={{ backgroundImage: `url(${anhNenBanNgay})` }}
        />
        <div
          className="ambient-scene-layer layer-night"
          style={{ backgroundImage: `url(${anhNenBanDem})` }}
        />
        {/* Lớp sương mờ ở giữa giúp bài viết luôn dễ đọc */}
        <div className="ambient-scene-veil" />
      </div>

      {/* Tầng 2: Thanh tiêu đề cố định phía trên (Logo + Menu React Router + Tìm kiếm nhanh) */}
      <ThanhTieuDe
        hoSo={hoSo}
        danhSachNguoiDung={DANH_SACH_NGUOI_DUNG}
        danhSachBaiViet={danhSachBaiViet}
        tuKhoaTim={tuKhoaTim}
        khiDoiTuKhoa={setTuKhoaTim}
        khiGuiTimKiem={xuLyGuiTimKiem}
        khiChayChucNang={xuLyChayChucNang}
        khiMoTrangCaNhan={xuLyMoTrangCaNhan}
        khiCuonToiBaiViet={xuLyCuonToiBaiViet}
        khiVeTrangChu={() => {
          setTuKhoaTim("");
          setBoLocTimKiem("");
          navigate("/");
        }}
        khiVeHoSoCuaToi={() => {
          setMaNguoiDangXem(null);
          setTaiKhoanKhacTam(null);
        }}
      />

      {/* Tầng 3: Khu vực nội dung chính — định tuyến SPA bằng React Router (Buổi 10) */}
      <main
        className={`ig-main-container ${dangOTrangChu ? "tab-trangChu" : "tab-router"}`}
      >
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                hoSo={hoSo}
                tacGiaDangChon={tacGiaDangChon}
                danhSachNguoiDung={DANH_SACH_NGUOI_DUNG}
                maNguoiDangBai={maNguoiDangBai}
                khiChonNguoiDang={setMaNguoiDangBai}
                tatCaBaiViet={danhSachBaiViet}
                danhSachBaiViet={baiVietDaLoc}
                tongSoBai={danhSachBaiViet.length}
                soBaiApi={soBaiApi}
                soBaiCucBo={soBaiCucBo}
                moHopDangBai={moHopDangBai}
                hienBangTin={hienBangTin}
                showMap={showMap}
                selectedLocation={selectedLocation}
                khiBatTatBanDo={() => setShowMap((v) => !v)}
                khiChonViTri={setSelectedLocation}
                khiDungViTriChoBaiDang={() => {
                  if (!selectedLocation) return;
                  setViTriDinhKem(selectedLocation);
                  setBaiDangSua(null);
                  setLoiGuiBai("");
                  setMoHopDangBai(true);
                }}
                khiXemViTriTrenBanDo={(location) => {
                  if (!location) return;
                  setSelectedLocation(location);
                  setShowMap(true);
                  setTimeout(() => {
                    document
                      .getElementById("map-panel-section")
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }, 120);
                }}
                dangTaiApi={dangTaiApi}
                loiTaiApi={loiTaiApi}
                dangTaiLaiApi={dangTaiLaiApi}
                chuDeChon={chuDeChon}
                chiXemDaThich={chiXemDaThich}
                dangCoBoLoc={dangCoBoLoc}
                nhanBoLoc={nhanBoLoc}
                khiDoiChuDe={setChuDeChon}
                khiDoiChiXemDaThich={setChiXemDaThich}
                khiBatTatBangTin={() => setHienBangTin((v) => !v)}
                khiTaiLaiApi={xuLyTaiLaiApi}
                khiXoaBoLoc={xuLyXoaTatCaBoLoc}
                khiMoDangBai={() => {
                  setBaiDangSua(null);
                  setLoiGuiBai("");
                  setMoHopDangBai((v) => !v);
                }}
                khiMoTrangCaNhan={xuLyMoTrangCaNhan}
                khiThichBai={xuLyThichBai}
                khiNhanDupThich={xuLyNhanDupThich}
                khiLuuBai={xuLyLuuBoLuuBai}
                khiThemBinhLuan={xuLyThemBinhLuan}
                khiSuaBai={(bai) => {
                  setBaiDangSua(bai);
                  setMoHopDangBai(true);
                }}
                khiXoaBai={xuLyXoaBaiViet}
                khiKhoiPhucBai={() => setDanhSachBaiViet(BAI_VIET_MAU)}
              />
            }
          />

          <Route
            path="/create"
            element={
              <CreatePostPage
                hoSo={hoSo}
                tacGiaDangChon={tacGiaDangChon}
                viTriDinhKem={viTriDinhKem}
                khiBoViTriDinhKem={() => setViTriDinhKem(null)}
                dangGuiBai={dangGuiBai}
                loiGuiBai={loiGuiBai}
                khiLuuBai={xuLyLuuBaiViet}
              />
            }
          />

          <Route
            path="/map"
            element={
              <MapPage
                selectedLocation={selectedLocation}
                onChooseLocation={setSelectedLocation}
                onUseForPost={() => {
                  if (!selectedLocation) return;
                  setViTriDinhKem(selectedLocation);
                  navigate("/create");
                }}
              />
            }
          />

          <Route
            path="/profile"
            element={
              <ProfilePage
                hoSo={hoSo}
                danhSachNguoiDung={DANH_SACH_NGUOI_DUNG}
                danhSachBaiViet={danhSachBaiViet}
                baiVietDaLuu={danhSachBaiViet.filter((bai) => bai.daLuu)}
                mucConHoSo={mucConHoSo}
                khiDoiMucCon={setMucConHoSo}
                khiQuayLaiTrangTruoc={() => {
                  setMaNguoiDangXem(null);
                  setTaiKhoanKhacTam(null);
                  if (window.history.length > 1) {
                    navigate(-1);
                  } else {
                    navigate("/");
                  }
                }}
                khiQuayLaiHoSoCuaToi={() => {
                  setMaNguoiDangXem(null);
                  setTaiKhoanKhacTam(null);
                  navigate("/profile");
                }}
                khiMoCaiDat={() => navigate("/settings")}
                khiCapNhatHoSo={xuLyCapNhatHoSo}
                khiBoLuuBai={xuLyLuuBoLuuBai}
              />
            }
          />

          <Route
            path="/profile/:userId"
            element={
              <ProfilePage
                hoSo={hoSo}
                danhSachNguoiDung={DANH_SACH_NGUOI_DUNG}
                danhSachBaiViet={danhSachBaiViet}
                baiVietDaLuu={danhSachBaiViet.filter((bai) => bai.daLuu)}
                mucConHoSo={mucConHoSo}
                khiDoiMucCon={setMucConHoSo}
                khiQuayLaiTrangTruoc={() => {
                  setMaNguoiDangXem(null);
                  setTaiKhoanKhacTam(null);
                  if (window.history.length > 1) {
                    navigate(-1);
                  } else {
                    navigate("/");
                  }
                }}
                khiQuayLaiHoSoCuaToi={() => {
                  setMaNguoiDangXem(null);
                  setTaiKhoanKhacTam(null);
                  navigate("/profile");
                }}
                khiMoCaiDat={() => navigate("/settings")}
                khiCapNhatHoSo={xuLyCapNhatHoSo}
                khiBoLuuBai={xuLyLuuBoLuuBai}
              />
            }
          />

          <Route
            path="/settings"
            element={
              <TrangCaiDat
                hoSo={hoSo}
                giaoDien={giaoDien}
                khiDoiGiaoDien={setGiaoDien}
                khiKhoiPhucDuLieu={xuLyKhoiPhucDuLieu}
                khiQuayLai={() => navigate("/profile")}
              />
            }
          />

          <Route path="/about" element={<AboutPage />} />

          <Route
            path="*"
            element={
              <section className="panel-card router-page-card not-found-card">
                <h2>404</h2>
                <p>Không tìm thấy trang.</p>
                <Link to="/" className="btn-primary">
                  ← Quay về Trang chủ
                </Link>
              </section>
            }
          />
        </Routes>
      </main>

      {/* Tầng 4: Thanh điều hướng cố định ở đáy màn hình (Trang chủ, Cá nhân & Đổi Sáng/Tối) */}
      <ThanhDieuHuongDay
        trangDangMo={trangThanhDay}
        khiChuyenTrang={xuLyChuyenTrang}
        giaoDien={giaoDien}
        khiDoiGiaoDien={() =>
          setGiaoDien((truoc) => (truoc === "sang" ? "toi" : "sang"))
        }
      />

      {/* Tầng 5: Hộp nổi Đăng / Sửa bài viết (chỉ gắn vào DOM khi moHopDangBai = true) */}
      {moHopDangBai && (
        <HopDangSuaBai
          hoSo={hoSo}
          tacGiaDangChon={tacGiaDangChon}
          baiDangSua={baiDangSua}
          viTriDinhKem={viTriDinhKem}
          khiBoViTriDinhKem={() => setViTriDinhKem(null)}
          dangGuiBai={dangGuiBai}
          loiGuiBai={loiGuiBai}
          khiDong={() => {
            setMoHopDangBai(false);
            setBaiDangSua(null);
            setLoiGuiBai("");
          }}
          khiLuuBai={xuLyLuuBaiViet}
        />
      )}
    </div>
  );
}

export default App;
