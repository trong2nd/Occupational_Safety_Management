// 1. Thông tin lao động
export type ThongTinLaoDongData = {
  tongSoLaoDong: number | string;
  laoDongNu: number | string;
  laoDongDuoi15Tuoi: number | string;
  nguoiLamCongTacATVSLD: number | string;
  nguoiLamCongTacYTe: number | string;
  laoDongLamViecDieuKienDocHai: number | string;
  laoDongChuaThanhNien: number | string;
  laoDongNguoiKhuyetTat: number | string;
  laoDongNguoiCaoTuoi: number | string;
};

// 2. Thông tin tai nạn lao động
export type ThongTinTaiNanLaoDongData = {
  tongSoVuTNLĐ: number | string;
  soNguoiChetViTNLĐ: number | string;
  soVuCoNguoiBiTNLĐ: number | string;
  soNguoiBiTNLĐ: number | string;
  soNgayCongViTNLĐ: number | string;
  tongChiPhiChoTNLĐ: number | string;
};

// 3. Bệnh nghề nghiệp
export type BenhNgheNghiepData = {
  tongSoNguoiBNNToiThoiDiemBC: number | string;
  soNguoiMacMoiBNN: number | string;
  soNgayCongNghiPhepVeBNN: number | string;
  soNguoiPhaiNghiTruocTuoiHuuBNN: number | string;
  tongChiPhiBNNPhatSinhTrongNam: number | string;
};

// 4. Kết quả phân loại sức khỏe của người lao động
export type KetQuaPhanLoaiSucKhoeData = {
  loaiI: number | string;
  loaiII: number | string;
  loaiIII: number | string;
  loaiIV: number | string;
  loaiV: number | string;
};

// 5. Huấn luyện về vệ sinh an toàn lao động
export type HuanLuyenVeVeSinhAnToanLaoDongData = {
  nhom1: string; // "người/người" format
  nhom2: string;
  nhom3: string;
  nhom4: string;
  nhom5: string;
  nhom6: string;
  tuHuanLuyen: string;
  thueToChucCungCapDichVuHuanLuyen: string;
  tongChiPhiHuanLuyen: number | string;
};

// 6. Máy, thiết bị, vật tư có yêu cầu nghiêm ngặt về ATVSLĐ
export type MayThietBiVatTuNghiemNgatATVSLDData = {
  tongSo: number | string;
  mayCoYeuCauNghiemNgatDangSuDung: number | string;
  soDaDuocKiemDinh: number | string;
  soChuaDuocKiemDinh: number | string;
  soDaDuocKhaiBao: number | string;
  soChuaDuocKhaiBao: number | string;
};

// 7. Thời gian làm việc, thời gian nghỉ ngơi
export type ThoiGianLamViecThoiGianNghiNgoiData = {
  tongSoNguoiLamThemTrongNam: number | string;
  tongSoGioLamThemTrongNam: number | string;
  soGioLamThemCaoNhatTrong1Thang: number | string;
};

// 8. Bồi dưỡng chống độc hại bằng hiện vật
export type BoiDuongChongDocHaiBangHienVatData = {
  tongSoNguoi: number | string;
  tongChiPhiQuyDinhTaiDiem10: number | string;
};

// 9. Tình hình quan trắc môi trường
export type TinhHinhQuanTracMoiTruongData = {
  soMauQuanTracMoiTruongLaoDong: number | string;
  soMauKhongDatTieuChuan: number | string;
  mauNhietDoKhongDat: string; // "Mẫu/Mẫu" format
  mauDoAmKhongDat: string;
  mauTocDoGioKhongDat: string;
  mauAnhSangKhongDat: string;
  mauTiengOnKhongDat: string;
  mauBuiKhongDat: string;
  mauRungKhongDat: string;
  mauKhiDocKhongDat: string;
  mauDienTuTruongKhongDat: string;
  mauPhongXaKhongDat: string;
  mauKhacKhongDat: string;
};

// 10. Chi phí thực hiện kế hoạch ATVSLĐ
export type ChiPhiThucHienKeHoachATVSLDData = {
  cacBienPhapKyThuatAnToan: number | string;
  cacBienPhapKyThuatVeSinh: number | string;
  trangBiPhuongTienBaoVeCaNhan: number | string;
  tuyenTruyenHuanLuyen: number | string;
  chamSocSucKhoeNguoiLaoDong: number | string;
  danhGiaNguyCoRuiRoVeATVSLD: number | string;
  chiKhac: number | string;
};

// 11. Tổ chức cung cấp dịch vụ
export type ToChucCungCapDichVuData = {
  tenToChucDichVuATVSLDDuocThue: string;
  tenToChucDichVuYTeDuocThue: string;
};

// 12. Thời điểm tổ chức tiến hành đánh giá định kỳ nguy cơ rủi ro về ATVSLĐ
export type ThoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLDData = {
  thangNam: string; // MM/YYYY format
};

// The main ReportDetailData type, composed of all individual section types
export type ReportDetailData = {
  thongTinLaoDong: ThongTinLaoDongData;
  thongTinTaiNanLaoDong: ThongTinTaiNanLaoDongData;
  benhNgheNghiep: BenhNgheNghiepData;
  ketQuaPhanLoaiSucKhoe: KetQuaPhanLoaiSucKhoeData;
  huanLuyenVeVeSinhAnToanLaoDong: HuanLuyenVeVeSinhAnToanLaoDongData;
  mayThietBiVatTuNghiemNgatATVSLD: MayThietBiVatTuNghiemNgatATVSLDData;
  thoiGianLamViecThoiGianNghiNgoi: ThoiGianLamViecThoiGianNghiNgoiData;
  boiDuongChongDocHaiBangHienVat: BoiDuongChongDocHaiBangHienVatData;
  tinhHinhQuanTracMoiTruong: TinhHinhQuanTracMoiTruongData;
  chiPhiThucHienKeHoachATVSLD: ChiPhiThucHienKeHoachATVSLDData;
  toChucCungCapDichVu: ToChucCungCapDichVuData;
  thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD: ThoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLDData;
};
