import { CompanyInfo } from "@libs/Antoanvesinhlaodong/components/Departments/Manager/ManageDepartment";
import { UserImportInfo } from "@libs/Antoanvesinhlaodong/components/User/Header/Header";

// 1. Thêm hàm kiểm tra email
function isValidEmail(email: string): boolean {
  // regex đơn giản: có dạng xxx@yyy.zz
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (trimmed === "" || trimmed.length < 10) return false;
  if (!/^\d+$/.test(trimmed)) return false; // chỉ cho phép chữ số
  return true;
}

function isTodayWithinRangeRaw(startDate: string, endDate: string): boolean {
  const today = new Date();
  const start = new Date(startDate);
  const end = new Date(endDate);

  return today > start && today < end;
}

function isTodayWithinRange_Start(startDate: Date): boolean {
  const today = new Date();
  return today < startDate;
}

function isTodayWithinRange_End(endDate: Date): boolean {
  const today = new Date();
  return today > endDate;
}

function isPrevEndDateOfBussinessDay(
  dateCreated: Date,
  endDate: Date
): boolean {
  return dateCreated < endDate;
}

function isPrevStartDateOfBussinessDay(
  dateCreated: Date,
  startDate: Date
): boolean {
  return dateCreated < startDate;
}

function isNextEndDateOfBussinessDay(
  dateCreated: Date,
  endDate: Date
): boolean {
  return dateCreated > endDate;
}

function formatNumberWithCommaAndDot(value: number): string {
  return value.toLocaleString("de-DE", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

function parseFraction(
  input: string | { numerator: number; denominator: number }
): {
  numerator: number;
  denominator: number;
} {
  if (typeof input === "string") {
    const [numStr, denomStr] = input.split("/");
    return {
      numerator: parseInt(numStr) || 0,
      denominator: parseInt(denomStr) || 0,
    };
  }

  return {
    numerator: input.numerator ?? 0,
    denominator: input.denominator ?? 0,
  };
}

function mapExcelDataToCompanyInfo(raw: Record<string, unknown>): CompanyInfo {
  return {
    emailLienHe: raw["Email liên hệ"] as string,
    loaiHinhKinhDoanh: raw["Loại hình kinh doanh"] as string,
    maSoThue: Number(raw["Mã số thuế"]),
    nganhNgheKinhDoanhChinh: raw["Ngành nghề kinh doanh chính"] as string,
    ngayCapGPKD: raw["Ngày cấp GPKD"] as string,
    nguoiDaiDien: raw["Người đại diện"] as string,
    phuongXaDKKD: raw["Phường/Xã DKKD"] as string,
    phuongXaHoatDongKD: raw["Phường/Xã hoạt động KD"] as string,
    quanHuyenDKKD: raw["Quận/Huyện DKKD"] as string,
    quanHuyenHoatDongKD: raw["Quận/Huyện hoạt động KD"] as string,
    soFileDinhKem: Number(raw["Số file đính kèm"]),
    soDienThoai: raw["Số điện thoại"] as string,
    trangThai: raw["Trạng thái"] as string,
    tenCongTy: raw["Tên công ty"] as string,
    tinhThanhDKKD: raw["Tỉnh/Thành DKKD"] as string,
    tinhThanhHoatDongKD: raw["Tỉnh/Thành hoạt động KD"] as string,
    diaChi: raw["Địa chỉ"] as string,
    diaDiemHoatDongKD: raw["Địa điểm hoạt động KD"] as string,
  };
}
function mapExcelDataToUserImportInfo(
  raw: Record<string, unknown>
): UserImportInfo {
  return {
    taiKhoan: raw["Tài khoản"] as string,
    matKhau: raw["Mật khẩu"]?.toString() as string,
    hoVaTen: raw["Họ và tên"] as string,
    chucDanh: raw["Chức danh"] as string,
    email: raw["Email"] as string,
    kieuNguoiDung: raw["Kiểu người dùng"] as string,
    vaiTro: raw["Vai trò"] as string,
    doanhNghiep: raw["Doanh nghiệp"] as string,
    ngaySinh: raw["Ngày sinh"] as string,
    gioiTinh: raw["Giới tính"] as string,
    tinhThanhPho: raw["Tỉnh/Thành phố"] as string,
    quanHuyen: raw["Quận/Huyện"] as string,
    phuongXa: raw["Phường/Xã"] as string,
    diaChi: raw["Địa chỉ"]?.toString() as string,
    trangThai: raw["Trạng thái"] as string,
  };
}

export {
  isValidEmail,
  isValidPhone,
  isTodayWithinRangeRaw,
  isPrevEndDateOfBussinessDay,
  isNextEndDateOfBussinessDay,
  isTodayWithinRange_Start,
  isTodayWithinRange_End,
  isPrevStartDateOfBussinessDay,
  formatNumberWithCommaAndDot,
  parseFraction,
  mapExcelDataToCompanyInfo,
  mapExcelDataToUserImportInfo,
};
