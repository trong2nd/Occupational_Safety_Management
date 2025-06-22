// import {
//   AccidentDataDto,
//   OccupationalDiseasesDto,
//   HealthClassificationDto,
//   TrainDataDto,
//   EquipDataDto,
//   OverBonusDataDto,
//   BonusDataDto,
//   MonSamplesDto,
//   CostDataDto,
//   ServiceDataDto,
//   LaborDto,
// } from "@libs/shared/core/models/report/update-report-detail.model";

import { ReportDetailModel as NewReportDetailModel } from "@libs/shared/core/models/report/report-detail.model";

// Base class for numeric or string fields, handles potential conversion
export class NumericOrStringField {
  constructor(public value: number | string = "") {}

  // Optional: Method to get the value as a number, returning 0 if invalid
  public getNumber(): number {
    const num = Number(this.value);
    return isNaN(num) ? 0 : num;
  }

  // Optional: Method to set the value, could add validation here
  public setValue(newValue: number | string): void {
    this.value = newValue;
  }
}

export class ThongTinLaoDong {
  tongSoLaoDong: NumericOrStringField;
  laoDongNu: NumericOrStringField;
  laoDongDuoi15Tuoi: NumericOrStringField;
  nguoiLamCongTacATVSLD: NumericOrStringField;
  nguoiLamCongTacYTe: NumericOrStringField;
  laoDongLamViecDieuKienDocHai: NumericOrStringField;
  laoDongChuaThanhNien: NumericOrStringField;
  laoDongNguoiKhuyetTat: NumericOrStringField;
  laoDongNguoiCaoTuoi: NumericOrStringField;

  constructor(data?: Partial<ThongTinLaoDong>) {
    this.tongSoLaoDong = new NumericOrStringField(
      typeof data?.tongSoLaoDong === "string" ||
      typeof data?.tongSoLaoDong === "number"
        ? data.tongSoLaoDong
        : data?.tongSoLaoDong?.value
    );
    this.laoDongNu = new NumericOrStringField(
      typeof data?.laoDongNu === "string" || typeof data?.laoDongNu === "number"
        ? data.laoDongNu
        : data?.laoDongNu?.value
    );
    this.laoDongDuoi15Tuoi = new NumericOrStringField(
      typeof data?.laoDongDuoi15Tuoi === "string" ||
      typeof data?.laoDongDuoi15Tuoi === "number"
        ? data.laoDongDuoi15Tuoi
        : data?.laoDongDuoi15Tuoi?.value
    );
    this.nguoiLamCongTacATVSLD = new NumericOrStringField(
      typeof data?.nguoiLamCongTacATVSLD === "string" ||
      typeof data?.nguoiLamCongTacATVSLD === "number"
        ? data.nguoiLamCongTacATVSLD
        : data?.nguoiLamCongTacATVSLD?.value
    );
    this.nguoiLamCongTacYTe = new NumericOrStringField(
      typeof data?.nguoiLamCongTacYTe === "string" ||
      typeof data?.nguoiLamCongTacYTe === "number"
        ? data.nguoiLamCongTacYTe
        : data?.nguoiLamCongTacYTe?.value
    );
    this.laoDongLamViecDieuKienDocHai = new NumericOrStringField(
      typeof data?.laoDongLamViecDieuKienDocHai === "string" ||
      typeof data?.laoDongLamViecDieuKienDocHai === "number"
        ? data.laoDongLamViecDieuKienDocHai
        : data?.laoDongLamViecDieuKienDocHai?.value
    );
    this.laoDongChuaThanhNien = new NumericOrStringField(
      typeof data?.laoDongChuaThanhNien === "string" ||
      typeof data?.laoDongChuaThanhNien === "number"
        ? data.laoDongChuaThanhNien
        : data?.laoDongChuaThanhNien?.value
    );
    this.laoDongNguoiKhuyetTat = new NumericOrStringField(
      typeof data?.laoDongNguoiKhuyetTat === "string" ||
      typeof data?.laoDongNguoiKhuyetTat === "number"
        ? data.laoDongNguoiKhuyetTat
        : data?.laoDongNguoiKhuyetTat?.value
    );
    this.laoDongNguoiCaoTuoi = new NumericOrStringField(
      typeof data?.laoDongNguoiCaoTuoi === "string" ||
      typeof data?.laoDongNguoiCaoTuoi === "number"
        ? data.laoDongNguoiCaoTuoi
        : data?.laoDongNguoiCaoTuoi?.value
    );
  }
}

// 2. Thông tin tai nạn lao động
export class ThongTinTaiNanLaoDong {
  tongSoVuTNLĐ: NumericOrStringField;
  soNguoiChetViTNLĐ: NumericOrStringField;
  soVuCoNguoiBiTNLĐ: NumericOrStringField;
  soNguoiBiTNLĐ: NumericOrStringField;
  soNgayCongViTNLĐ: NumericOrStringField;
  tongChiPhiChoTNLĐ: NumericOrStringField;

  constructor(data?: Partial<ThongTinTaiNanLaoDong>) {
    this.tongSoVuTNLĐ = new NumericOrStringField(
      typeof data?.tongSoVuTNLĐ === "string" ||
      typeof data?.tongSoVuTNLĐ === "number"
        ? data.tongSoVuTNLĐ
        : data?.tongSoVuTNLĐ?.value
    );
    this.soNguoiChetViTNLĐ = new NumericOrStringField(
      typeof data?.soNguoiChetViTNLĐ === "string" ||
      typeof data?.soNguoiChetViTNLĐ === "number"
        ? data.soNguoiChetViTNLĐ
        : data?.soNguoiChetViTNLĐ?.value
    );
    this.soVuCoNguoiBiTNLĐ = new NumericOrStringField(
      typeof data?.soVuCoNguoiBiTNLĐ === "string" ||
      typeof data?.soVuCoNguoiBiTNLĐ === "number"
        ? data.soVuCoNguoiBiTNLĐ
        : data?.soVuCoNguoiBiTNLĐ?.value
    );
    this.soNguoiBiTNLĐ = new NumericOrStringField(
      typeof data?.soNguoiBiTNLĐ === "string" ||
      typeof data?.soNguoiBiTNLĐ === "number"
        ? data.soNguoiBiTNLĐ
        : data?.soNguoiBiTNLĐ?.value
    );
    this.soNgayCongViTNLĐ = new NumericOrStringField(
      typeof data?.soNgayCongViTNLĐ === "string" ||
      typeof data?.soNgayCongViTNLĐ === "number"
        ? data.soNgayCongViTNLĐ
        : data?.soNgayCongViTNLĐ?.value
    );
    this.tongChiPhiChoTNLĐ = new NumericOrStringField(
      typeof data?.tongChiPhiChoTNLĐ === "string" ||
      typeof data?.tongChiPhiChoTNLĐ === "number"
        ? data.tongChiPhiChoTNLĐ
        : data?.tongChiPhiChoTNLĐ?.value
    );
  }
}
// export class ThongTinTaiNanLaoDong {
//   tongSoVuTNLĐ: NumericOrStringField;
//   soNguoiChetViTNLĐ: NumericOrStringField;
//   soVuCoNguoiBiTNLĐ: NumericOrStringField;
//   soNguoiBiTNLĐ: NumericOrStringField;
//   soNgayCongViTNLĐ: NumericOrStringField;
//   tongChiPhiChoTNLĐ: NumericOrStringField;

//   constructor(data?: Partial<ThongTinTaiNanLaoDong>) {
//     this.tongSoVuTNLĐ = new NumericOrStringField(data?.tongSoVuTNLĐ?.value);
//     this.soNguoiChetViTNLĐ = new NumericOrStringField(
//       data?.soNguoiChetViTNLĐ?.value
//     );
//     this.soVuCoNguoiBiTNLĐ = new NumericOrStringField(
//       data?.soVuCoNguoiBiTNLĐ?.value
//     );
//     this.soNguoiBiTNLĐ = new NumericOrStringField(data?.soNguoiBiTNLĐ?.value);
//     this.soNgayCongViTNLĐ = new NumericOrStringField(
//       data?.soNgayCongViTNLĐ?.value
//     );
//     this.tongChiPhiChoTNLĐ = new NumericOrStringField(
//       data?.tongChiPhiChoTNLĐ?.value
//     );
//   }
// }

// 3. Bệnh nghề nghiệp
export class BenhNgheNghiep {
  tongSoNguoiBNNToiThoiDiemBC: NumericOrStringField;
  soNguoiMacMoiBNN: NumericOrStringField;
  soNgayCongNghiPhepVeBNN: NumericOrStringField;
  soNguoiPhaiNghiTruocTuoiHuuBNN: NumericOrStringField;
  tongChiPhiBNNPhatSinhTrongNam: NumericOrStringField;

  [key: string]: NumericOrStringField;

  constructor(data?: Partial<BenhNgheNghiep>) {
    this.tongSoNguoiBNNToiThoiDiemBC = new NumericOrStringField(
      typeof data?.tongSoNguoiBNNToiThoiDiemBC === "string" ||
      typeof data?.tongSoNguoiBNNToiThoiDiemBC === "number"
        ? data.tongSoNguoiBNNToiThoiDiemBC
        : data?.tongSoNguoiBNNToiThoiDiemBC?.value
    );
    this.soNguoiMacMoiBNN = new NumericOrStringField(
      typeof data?.soNguoiMacMoiBNN === "string" ||
      typeof data?.soNguoiMacMoiBNN === "number"
        ? data.soNguoiMacMoiBNN
        : data?.soNguoiMacMoiBNN?.value
    );
    this.soNgayCongNghiPhepVeBNN = new NumericOrStringField(
      typeof data?.soNgayCongNghiPhepVeBNN === "string" ||
      typeof data?.soNgayCongNghiPhepVeBNN === "number"
        ? data.soNgayCongNghiPhepVeBNN
        : data?.soNgayCongNghiPhepVeBNN?.value
    );
    this.soNguoiPhaiNghiTruocTuoiHuuBNN = new NumericOrStringField(
      typeof data?.soNguoiPhaiNghiTruocTuoiHuuBNN === "string" ||
      typeof data?.soNguoiPhaiNghiTruocTuoiHuuBNN === "number"
        ? data.soNguoiPhaiNghiTruocTuoiHuuBNN
        : data?.soNguoiPhaiNghiTruocTuoiHuuBNN?.value
    );
    this.tongChiPhiBNNPhatSinhTrongNam = new NumericOrStringField(
      typeof data?.tongChiPhiBNNPhatSinhTrongNam === "string" ||
      typeof data?.tongChiPhiBNNPhatSinhTrongNam === "number"
        ? data.tongChiPhiBNNPhatSinhTrongNam
        : data?.tongChiPhiBNNPhatSinhTrongNam?.value
    );
  }
}

// 4. Kết quả phân loại sức khỏe của người lao động
export class KetQuaPhanLoaiSucKhoe {
  loaiI: NumericOrStringField;
  loaiII: NumericOrStringField;
  loaiIII: NumericOrStringField;
  loaiIV: NumericOrStringField;
  loaiV: NumericOrStringField;

  constructor(data?: Partial<KetQuaPhanLoaiSucKhoe>) {
    this.loaiI = new NumericOrStringField(
      typeof data?.loaiI === "string" || typeof data?.loaiI === "number"
        ? data.loaiI
        : data?.loaiI?.value
    );
    this.loaiII = new NumericOrStringField(
      typeof data?.loaiII === "string" || typeof data?.loaiII === "number"
        ? data.loaiII
        : data?.loaiII?.value
    );
    this.loaiIII = new NumericOrStringField(
      typeof data?.loaiIII === "string" || typeof data?.loaiIII === "number"
        ? data.loaiIII
        : data?.loaiIII?.value
    );
    this.loaiIV = new NumericOrStringField(
      typeof data?.loaiIV === "string" || typeof data?.loaiIV === "number"
        ? data.loaiIV
        : data?.loaiIV?.value
    );
    this.loaiV = new NumericOrStringField(
      typeof data?.loaiV === "string" || typeof data?.loaiV === "number"
        ? data.loaiV
        : data?.loaiV?.value
    );
  }
}

// 5. Huấn luyện về vệ sinh an toàn lao động
export class HuanLuyenVeVeSinhAnToanLaoDong {
  nhom1: { numerator: number; denominator: number };
  nhom2: { numerator: number; denominator: number };
  nhom3: { numerator: number; denominator: number };
  nhom4: { numerator: number; denominator: number };
  nhom5: { numerator: number; denominator: number };
  nhom6: { numerator: number; denominator: number };
  tuHuanLuyen: string;
  thueToChucCungCapDichVuHuanLuyen: string;
  tongChiPhiHuanLuyen: NumericOrStringField;

  constructor(data?: Partial<HuanLuyenVeVeSinhAnToanLaoDong>) {
    const defaultRatio = { numerator: 0, denominator: 0 };
    this.nhom1 = data?.nhom1 || { ...defaultRatio };
    this.nhom2 = data?.nhom2 || { ...defaultRatio };
    this.nhom3 = data?.nhom3 || { ...defaultRatio };
    this.nhom4 = data?.nhom4 || { ...defaultRatio };
    this.nhom5 = data?.nhom5 || { ...defaultRatio };
    this.nhom6 = data?.nhom6 || { ...defaultRatio };
    this.tuHuanLuyen = data?.tuHuanLuyen || "";
    this.thueToChucCungCapDichVuHuanLuyen =
      data?.thueToChucCungCapDichVuHuanLuyen || "";
    this.tongChiPhiHuanLuyen = new NumericOrStringField(
      typeof data?.tongChiPhiHuanLuyen === "string" ||
      typeof data?.tongChiPhiHuanLuyen === "number"
        ? data.tongChiPhiHuanLuyen
        : data?.tongChiPhiHuanLuyen?.value
    );
  }
}

// 6. Máy, thiết bị, vật tư có yêu cầu nghiêm ngặt về ATVSLĐ
export class MayThietBiVatTuNghiemNgatATVSLD {
  tongSo: NumericOrStringField;
  mayCoYeuCauNghiemNgatDangSuDung: NumericOrStringField;
  soDaDuocKiemDinh: NumericOrStringField;
  soChuaDuocKiemDinh: NumericOrStringField;
  soDaDuocKhaiBao: NumericOrStringField;
  soChuaDuocKhaiBao: NumericOrStringField;

  constructor(data?: Partial<MayThietBiVatTuNghiemNgatATVSLD>) {
    this.tongSo = new NumericOrStringField(
      typeof data?.tongSo === "string" || typeof data?.tongSo === "number"
        ? data.tongSo
        : data?.tongSo?.value
    );
    this.mayCoYeuCauNghiemNgatDangSuDung = new NumericOrStringField(
      typeof data?.mayCoYeuCauNghiemNgatDangSuDung === "string" ||
      typeof data?.mayCoYeuCauNghiemNgatDangSuDung === "number"
        ? data.mayCoYeuCauNghiemNgatDangSuDung
        : data?.mayCoYeuCauNghiemNgatDangSuDung?.value
    );
    this.soDaDuocKiemDinh = new NumericOrStringField(
      typeof data?.soDaDuocKiemDinh === "string" ||
      typeof data?.soDaDuocKiemDinh === "number"
        ? data.soDaDuocKiemDinh
        : data?.soDaDuocKiemDinh?.value
    );
    this.soChuaDuocKiemDinh = new NumericOrStringField(
      typeof data?.soChuaDuocKiemDinh === "string" ||
      typeof data?.soChuaDuocKiemDinh === "number"
        ? data.soChuaDuocKiemDinh
        : data?.soChuaDuocKiemDinh?.value
    );
    this.soDaDuocKhaiBao = new NumericOrStringField(
      typeof data?.soDaDuocKhaiBao === "string" ||
      typeof data?.soDaDuocKhaiBao === "number"
        ? data.soDaDuocKhaiBao
        : data?.soDaDuocKhaiBao?.value
    );
    this.soChuaDuocKhaiBao = new NumericOrStringField(
      typeof data?.soChuaDuocKhaiBao === "string" ||
      typeof data?.soChuaDuocKhaiBao === "number"
        ? data.soChuaDuocKhaiBao
        : data?.soChuaDuocKhaiBao?.value
    );
  }
}

// 7. Thời gian làm việc, thời gian nghỉ ngơi
export class ThoiGianLamViecThoiGianNghiNgoi {
  tongSoNguoiLamThemTrongNam: NumericOrStringField;
  tongSoGioLamThemTrongNam: NumericOrStringField;
  soGioLamThemCaoNhatTrong1Thang: NumericOrStringField;

  constructor(data?: Partial<ThoiGianLamViecThoiGianNghiNgoi>) {
    this.tongSoNguoiLamThemTrongNam = new NumericOrStringField(
      typeof data?.tongSoNguoiLamThemTrongNam === "string" ||
      typeof data?.tongSoNguoiLamThemTrongNam === "number"
        ? data.tongSoNguoiLamThemTrongNam
        : data?.tongSoNguoiLamThemTrongNam?.value
    );
    this.tongSoGioLamThemTrongNam = new NumericOrStringField(
      typeof data?.tongSoGioLamThemTrongNam === "string" ||
      typeof data?.tongSoGioLamThemTrongNam === "number"
        ? data.tongSoGioLamThemTrongNam
        : data?.tongSoGioLamThemTrongNam?.value
    );
    this.soGioLamThemCaoNhatTrong1Thang = new NumericOrStringField(
      typeof data?.soGioLamThemCaoNhatTrong1Thang === "string" ||
      typeof data?.soGioLamThemCaoNhatTrong1Thang === "number"
        ? data.soGioLamThemCaoNhatTrong1Thang
        : data?.soGioLamThemCaoNhatTrong1Thang?.value
    );
  }
}

// 8. Bồi dưỡng chống độc hại bằng hiện vật
export class BoiDuongChongDocHaiBangHienVat {
  tongSoNguoi?: NumericOrStringField;
  tongChiPhiQuyDinhTaiDiem10?: NumericOrStringField;

  constructor(data?: Partial<BoiDuongChongDocHaiBangHienVat>) {
    this.tongSoNguoi = data?.tongSoNguoi
      ? new NumericOrStringField(
          typeof data.tongSoNguoi === "string" ||
          typeof data.tongSoNguoi === "number"
            ? data.tongSoNguoi
            : data.tongSoNguoi.value
        )
      : undefined;
    this.tongChiPhiQuyDinhTaiDiem10 = data?.tongChiPhiQuyDinhTaiDiem10
      ? new NumericOrStringField(
          typeof data.tongChiPhiQuyDinhTaiDiem10 === "string" ||
          typeof data.tongChiPhiQuyDinhTaiDiem10 === "number"
            ? data.tongChiPhiQuyDinhTaiDiem10
            : data.tongChiPhiQuyDinhTaiDiem10.value
        )
      : undefined;
  }
}

// 9. Tình hình quan trắc môi trường
export class TinhHinhQuanTracMoiTruong {
  soMauQuanTracMoiTruongLaoDong: NumericOrStringField;
  soMauKhongDatTieuChuan: NumericOrStringField;
  mauNhietDoKhongDat: { numerator: number; denominator: number };
  mauDoAmKhongDat: { numerator: number; denominator: number };
  mauTocDoGioKhongDat: { numerator: number; denominator: number };
  mauAnhSangKhongDat: { numerator: number; denominator: number };
  mauTiengOnKhongDat: { numerator: number; denominator: number };
  mauBuiKhongDat: { numerator: number; denominator: number };
  mauRungKhongDat: { numerator: number; denominator: number };
  mauKhiDocKhongDat: { numerator: number; denominator: number };
  mauDienTuTruongKhongDat: { numerator: number; denominator: number };
  mauPhongXaKhongDat: { numerator: number; denominator: number };
  mauKhacKhongDat: { numerator: number; denominator: number };

  constructor(data?: Partial<TinhHinhQuanTracMoiTruong>) {
    this.soMauQuanTracMoiTruongLaoDong = new NumericOrStringField(
      typeof data?.soMauQuanTracMoiTruongLaoDong === "string" ||
      typeof data?.soMauQuanTracMoiTruongLaoDong === "number"
        ? data.soMauQuanTracMoiTruongLaoDong
        : data?.soMauQuanTracMoiTruongLaoDong?.value
    );
    this.soMauKhongDatTieuChuan = new NumericOrStringField(
      typeof data?.soMauKhongDatTieuChuan === "string" ||
      typeof data?.soMauKhongDatTieuChuan === "number"
        ? data.soMauKhongDatTieuChuan
        : data?.soMauKhongDatTieuChuan?.value
    );

    const defaultRatio = { numerator: 0, denominator: 0 };

    this.mauNhietDoKhongDat = data?.mauNhietDoKhongDat || { ...defaultRatio };
    this.mauDoAmKhongDat = data?.mauDoAmKhongDat || { ...defaultRatio };
    this.mauTocDoGioKhongDat = data?.mauTocDoGioKhongDat || { ...defaultRatio };
    this.mauAnhSangKhongDat = data?.mauAnhSangKhongDat || { ...defaultRatio };
    this.mauTiengOnKhongDat = data?.mauTiengOnKhongDat || { ...defaultRatio };
    this.mauBuiKhongDat = data?.mauBuiKhongDat || { ...defaultRatio };
    this.mauRungKhongDat = data?.mauRungKhongDat || { ...defaultRatio };
    this.mauKhiDocKhongDat = data?.mauKhiDocKhongDat || { ...defaultRatio };
    this.mauDienTuTruongKhongDat = data?.mauDienTuTruongKhongDat || {
      ...defaultRatio,
    };
    this.mauPhongXaKhongDat = data?.mauPhongXaKhongDat || { ...defaultRatio };
    this.mauKhacKhongDat = data?.mauKhacKhongDat || { ...defaultRatio };
  }
}

// 10. Chi phí thực hiện kế hoạch ATVSLĐ
export class ChiPhiThucHienKeHoachATVSLD {
  cacBienPhapKyThuatAnToan: NumericOrStringField;
  cacBienPhapKyThuatVeSinh: NumericOrStringField;
  trangBiPhuongTienBaoVeCaNhan: NumericOrStringField;
  tuyenTruyenHuanLuyen: NumericOrStringField;
  chamSocSucKhoeNguoiLaoDong: NumericOrStringField;
  danhGiaNguyCoRuiRoVeATVSLD: NumericOrStringField;
  chiKhac: NumericOrStringField;

  [key: string]: NumericOrStringField;

  constructor(data?: Partial<ChiPhiThucHienKeHoachATVSLD>) {
    this.cacBienPhapKyThuatAnToan = new NumericOrStringField(
      typeof data?.cacBienPhapKyThuatAnToan === "string" ||
      typeof data?.cacBienPhapKyThuatAnToan === "number"
        ? data.cacBienPhapKyThuatAnToan
        : data?.cacBienPhapKyThuatAnToan?.value
    );
    this.cacBienPhapKyThuatVeSinh = new NumericOrStringField(
      typeof data?.cacBienPhapKyThuatVeSinh === "string" ||
      typeof data?.cacBienPhapKyThuatVeSinh === "number"
        ? data.cacBienPhapKyThuatVeSinh
        : data?.cacBienPhapKyThuatVeSinh?.value
    );
    this.trangBiPhuongTienBaoVeCaNhan = new NumericOrStringField(
      typeof data?.trangBiPhuongTienBaoVeCaNhan === "string" ||
      typeof data?.trangBiPhuongTienBaoVeCaNhan === "number"
        ? data.trangBiPhuongTienBaoVeCaNhan
        : data?.trangBiPhuongTienBaoVeCaNhan?.value
    );
    this.tuyenTruyenHuanLuyen = new NumericOrStringField(
      typeof data?.tuyenTruyenHuanLuyen === "string" ||
      typeof data?.tuyenTruyenHuanLuyen === "number"
        ? data.tuyenTruyenHuanLuyen
        : data?.tuyenTruyenHuanLuyen?.value
    );
    this.chamSocSucKhoeNguoiLaoDong = new NumericOrStringField(
      typeof data?.chamSocSucKhoeNguoiLaoDong === "string" ||
      typeof data?.chamSocSucKhoeNguoiLaoDong === "number"
        ? data.chamSocSucKhoeNguoiLaoDong
        : data?.chamSocSucKhoeNguoiLaoDong?.value
    );
    this.danhGiaNguyCoRuiRoVeATVSLD = new NumericOrStringField(
      typeof data?.danhGiaNguyCoRuiRoVeATVSLD === "string" ||
      typeof data?.danhGiaNguyCoRuiRoVeATVSLD === "number"
        ? data.danhGiaNguyCoRuiRoVeATVSLD
        : data?.danhGiaNguyCoRuiRoVeATVSLD?.value
    );
    this.chiKhac = new NumericOrStringField(
      typeof data?.chiKhac === "string" || typeof data?.chiKhac === "number"
        ? data.chiKhac
        : data?.chiKhac?.value
    );
  }
}
// 11. Tổ chức cung cấp dịch vụ
export class ToChucCungCapDichVu {
  tenToChucDichVuATVSLDDuocThue: string;
  tenToChucDichVuYTeDuocThue: string;

  constructor(data?: Partial<ToChucCungCapDichVu>) {
    this.tenToChucDichVuATVSLDDuocThue =
      data?.tenToChucDichVuATVSLDDuocThue || "";
    this.tenToChucDichVuYTeDuocThue = data?.tenToChucDichVuYTeDuocThue || "";
  }
}

// The main ReportDetail class, composed of instances of all section classes
export class ReportDetailModel {
  thongTinLaoDong: ThongTinLaoDong;
  thongTinTaiNanLaoDong: ThongTinTaiNanLaoDong;
  benhNgheNghiep: BenhNgheNghiep;
  ketQuaPhanLoaiSucKhoe: KetQuaPhanLoaiSucKhoe;
  huanLuyenVeVeSinhAnToanLaoDong: HuanLuyenVeVeSinhAnToanLaoDong;
  mayThietBiVatTuNghiemNgatATVSLD: MayThietBiVatTuNghiemNgatATVSLD;
  thoiGianLamViecThoiGianNghiNgoi: ThoiGianLamViecThoiGianNghiNgoi;
  boiDuongChongDocHaiBangHienVat: BoiDuongChongDocHaiBangHienVat;
  tinhHinhQuanTracMoiTruong: TinhHinhQuanTracMoiTruong;
  chiPhiThucHienKeHoachATVSLD: ChiPhiThucHienKeHoachATVSLD;
  toChucCungCapDichVu: ToChucCungCapDichVu;
  thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD: Date | null;
  constructor(data?: Partial<ReportDetailModel>) {
    this.thongTinLaoDong = new ThongTinLaoDong(data?.thongTinLaoDong);
    this.thongTinTaiNanLaoDong = new ThongTinTaiNanLaoDong(
      data?.thongTinTaiNanLaoDong
    );
    this.benhNgheNghiep = new BenhNgheNghiep(data?.benhNgheNghiep);
    this.ketQuaPhanLoaiSucKhoe = new KetQuaPhanLoaiSucKhoe(
      data?.ketQuaPhanLoaiSucKhoe
    );
    this.huanLuyenVeVeSinhAnToanLaoDong = new HuanLuyenVeVeSinhAnToanLaoDong(
      data?.huanLuyenVeVeSinhAnToanLaoDong
    );
    this.mayThietBiVatTuNghiemNgatATVSLD = new MayThietBiVatTuNghiemNgatATVSLD(
      data?.mayThietBiVatTuNghiemNgatATVSLD
    );
    this.thoiGianLamViecThoiGianNghiNgoi = new ThoiGianLamViecThoiGianNghiNgoi(
      data?.thoiGianLamViecThoiGianNghiNgoi
    );
    this.boiDuongChongDocHaiBangHienVat = new BoiDuongChongDocHaiBangHienVat(
      data?.boiDuongChongDocHaiBangHienVat
    );
    this.tinhHinhQuanTracMoiTruong = new TinhHinhQuanTracMoiTruong(
      data?.tinhHinhQuanTracMoiTruong
    );
    this.chiPhiThucHienKeHoachATVSLD = new ChiPhiThucHienKeHoachATVSLD(
      data?.chiPhiThucHienKeHoachATVSLD
    );
    this.toChucCungCapDichVu = new ToChucCungCapDichVu(
      data?.toChucCungCapDichVu
    );
    this.thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD =
      data?.thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD ?? null;
  }

  // tranfer UI -> Data
  public toDto(): NewReportDetailModel {
    return {
      id: undefined,
      reportId: undefined,
      laborData: {
        totWorkers: this.thongTinLaoDong.tongSoLaoDong.getNumber(),
        workersOSH: this.thongTinLaoDong.nguoiLamCongTacATVSLD.getNumber(),
        workersMed: this.thongTinLaoDong.nguoiLamCongTacYTe.getNumber(),
        femaleWorkers: this.thongTinLaoDong.laoDongNu.getNumber(),
        workersHaz:
          this.thongTinLaoDong.laoDongLamViecDieuKienDocHai.getNumber(),
        underageWorkers: this.thongTinLaoDong.laoDongChuaThanhNien.getNumber(),
        workersUnder15: this.thongTinLaoDong.laoDongDuoi15Tuoi.getNumber(),
        disabledWorkers: this.thongTinLaoDong.laoDongNguoiKhuyetTat.getNumber(),
        elderlyWorkers: this.thongTinLaoDong.laoDongNguoiCaoTuoi.getNumber(),
      },
      accidentData: {
        totAccidents: this.thongTinTaiNanLaoDong.tongSoVuTNLĐ.getNumber(),
        fatalAccidents:
          this.thongTinTaiNanLaoDong.soVuCoNguoiBiTNLĐ.getNumber(),
        injuredWorkers: this.thongTinTaiNanLaoDong.soNguoiBiTNLĐ.getNumber(),
        deathsAccidents:
          this.thongTinTaiNanLaoDong.soNguoiChetViTNLĐ.getNumber(),
        daysLostAccidents:
          this.thongTinTaiNanLaoDong.soNgayCongViTNLĐ.getNumber(),
        costAccidents: this.thongTinTaiNanLaoDong.tongChiPhiChoTNLĐ.getNumber(),
      },
      occupationalDiseases: {
        totOccDiseases:
          this.benhNgheNghiep.tongSoNguoiBNNToiThoiDiemBC.getNumber(),
        newOccDiseases: this.benhNgheNghiep.soNguoiMacMoiBNN.getNumber(),
        daysOffDiseases:
          this.benhNgheNghiep.soNgayCongNghiPhepVeBNN.getNumber(),
        earlyRetireDiseases:
          this.benhNgheNghiep.soNguoiPhaiNghiTruocTuoiHuuBNN.getNumber(),
        costDiseasesYear:
          this.benhNgheNghiep.tongChiPhiBNNPhatSinhTrongNam.getNumber(),
      },
      healthClassification: {
        typeI: this.ketQuaPhanLoaiSucKhoe.loaiI.getNumber(),
        typeII: this.ketQuaPhanLoaiSucKhoe.loaiII.getNumber(),
        typeIII: this.ketQuaPhanLoaiSucKhoe.loaiIII.getNumber(),
        typeIV: this.ketQuaPhanLoaiSucKhoe.loaiIV.getNumber(),
        typeV: this.ketQuaPhanLoaiSucKhoe.loaiV.getNumber(),
      },
      trainData: {
        group1:
          typeof this.huanLuyenVeVeSinhAnToanLaoDong.nhom1 === "string"
            ? this.huanLuyenVeVeSinhAnToanLaoDong.nhom1
            : `${this.huanLuyenVeVeSinhAnToanLaoDong.nhom1.numerator}/${this.huanLuyenVeVeSinhAnToanLaoDong.nhom1.denominator}`,
        group2:
          typeof this.huanLuyenVeVeSinhAnToanLaoDong.nhom2 === "string"
            ? this.huanLuyenVeVeSinhAnToanLaoDong.nhom2
            : `${this.huanLuyenVeVeSinhAnToanLaoDong.nhom2.numerator}/${this.huanLuyenVeVeSinhAnToanLaoDong.nhom2.denominator}`,
        group3:
          typeof this.huanLuyenVeVeSinhAnToanLaoDong.nhom3 === "string"
            ? this.huanLuyenVeVeSinhAnToanLaoDong.nhom3
            : `${this.huanLuyenVeVeSinhAnToanLaoDong.nhom3.numerator}/${this.huanLuyenVeVeSinhAnToanLaoDong.nhom3.denominator}`,
        group4:
          typeof this.huanLuyenVeVeSinhAnToanLaoDong.nhom4 === "string"
            ? this.huanLuyenVeVeSinhAnToanLaoDong.nhom4
            : `${this.huanLuyenVeVeSinhAnToanLaoDong.nhom4.numerator}/${this.huanLuyenVeVeSinhAnToanLaoDong.nhom4.denominator}`,
        group5:
          typeof this.huanLuyenVeVeSinhAnToanLaoDong.nhom5 === "string"
            ? this.huanLuyenVeVeSinhAnToanLaoDong.nhom5
            : `${this.huanLuyenVeVeSinhAnToanLaoDong.nhom5.numerator}/${this.huanLuyenVeVeSinhAnToanLaoDong.nhom5.denominator}`,
        group6:
          typeof this.huanLuyenVeVeSinhAnToanLaoDong.nhom6 === "string"
            ? this.huanLuyenVeVeSinhAnToanLaoDong.nhom6
            : `${this.huanLuyenVeVeSinhAnToanLaoDong.nhom6.numerator}/${this.huanLuyenVeVeSinhAnToanLaoDong.nhom6.denominator}`,
        selfTrain:
          Number(this.huanLuyenVeVeSinhAnToanLaoDong.tuHuanLuyen) || undefined,
        outTrain:
          Number(
            this.huanLuyenVeVeSinhAnToanLaoDong.thueToChucCungCapDichVuHuanLuyen
          ) || undefined,
        totTrainCost:
          this.huanLuyenVeVeSinhAnToanLaoDong.tongChiPhiHuanLuyen.getNumber(),
      },
      equipData: {
        totEquip: this.mayThietBiVatTuNghiemNgatATVSLD.tongSo.getNumber(),
        equipInUse:
          this.mayThietBiVatTuNghiemNgatATVSLD.mayCoYeuCauNghiemNgatDangSuDung.getNumber(),
        equipNotInspected:
          this.mayThietBiVatTuNghiemNgatATVSLD.soChuaDuocKiemDinh.getNumber(),
        equipInspected:
          this.mayThietBiVatTuNghiemNgatATVSLD.soDaDuocKiemDinh.getNumber(),
        equipNotRegistered:
          this.mayThietBiVatTuNghiemNgatATVSLD.soChuaDuocKhaiBao.getNumber(),
        equipRegistered:
          this.mayThietBiVatTuNghiemNgatATVSLD.soDaDuocKhaiBao.getNumber(),
      },
      overBonusData: {
        totOvertimeWorkers:
          this.thoiGianLamViecThoiGianNghiNgoi.tongSoNguoiLamThemTrongNam.getNumber(),
        totOvertimeHours:
          this.thoiGianLamViecThoiGianNghiNgoi.tongSoGioLamThemTrongNam.getNumber(),
        maxTotOvertimeHours:
          this.thoiGianLamViecThoiGianNghiNgoi.soGioLamThemCaoNhatTrong1Thang.getNumber(),
      },
      bonusData: {
        totBonusWorkers:
          this.boiDuongChongDocHaiBangHienVat.tongSoNguoi?.getNumber(),
        totBonusCost:
          this.boiDuongChongDocHaiBangHienVat.tongChiPhiQuyDinhTaiDiem10?.getNumber(),
      },
      monSamples: {
        totSamples:
          this.tinhHinhQuanTracMoiTruong.soMauQuanTracMoiTruongLaoDong.getNumber(),
        samplesNotMet:
          this.tinhHinhQuanTracMoiTruong.soMauKhongDatTieuChuan.getNumber(),
        tempNotMet:
          typeof this.tinhHinhQuanTracMoiTruong.mauNhietDoKhongDat === "string"
            ? this.tinhHinhQuanTracMoiTruong.mauNhietDoKhongDat
            : `${this.tinhHinhQuanTracMoiTruong.mauNhietDoKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauNhietDoKhongDat.denominator}`,
        humidNotMet:
          typeof this.tinhHinhQuanTracMoiTruong.mauDoAmKhongDat === "string"
            ? this.tinhHinhQuanTracMoiTruong.mauDoAmKhongDat
            : `${this.tinhHinhQuanTracMoiTruong.mauDoAmKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauDoAmKhongDat.denominator}`,
        windNotMet:
          typeof this.tinhHinhQuanTracMoiTruong.mauTocDoGioKhongDat === "string"
            ? this.tinhHinhQuanTracMoiTruong.mauTocDoGioKhongDat
            : `${this.tinhHinhQuanTracMoiTruong.mauTocDoGioKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauTocDoGioKhongDat.denominator}`,
        lightNotMet:
          typeof this.tinhHinhQuanTracMoiTruong.mauAnhSangKhongDat === "string"
            ? this.tinhHinhQuanTracMoiTruong.mauAnhSangKhongDat
            : `${this.tinhHinhQuanTracMoiTruong.mauAnhSangKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauAnhSangKhongDat.denominator}`,
        noiseNotMet:
          typeof this.tinhHinhQuanTracMoiTruong.mauTiengOnKhongDat === "string"
            ? this.tinhHinhQuanTracMoiTruong.mauTiengOnKhongDat
            : `${this.tinhHinhQuanTracMoiTruong.mauTiengOnKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauTiengOnKhongDat.denominator}`,
        dustNotMet:
          typeof this.tinhHinhQuanTracMoiTruong.mauBuiKhongDat === "string"
            ? this.tinhHinhQuanTracMoiTruong.mauBuiKhongDat
            : `${this.tinhHinhQuanTracMoiTruong.mauBuiKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauBuiKhongDat.denominator}`,
        vibNotMet:
          typeof this.tinhHinhQuanTracMoiTruong.mauRungKhongDat === "string"
            ? this.tinhHinhQuanTracMoiTruong.mauRungKhongDat
            : `${this.tinhHinhQuanTracMoiTruong.mauRungKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauRungKhongDat.denominator}`,
        gasNotMet:
          typeof this.tinhHinhQuanTracMoiTruong.mauKhiDocKhongDat === "string"
            ? this.tinhHinhQuanTracMoiTruong.mauKhiDocKhongDat
            : `${this.tinhHinhQuanTracMoiTruong.mauKhiDocKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauKhiDocKhongDat.denominator}`,
        emfNotMet:
          typeof this.tinhHinhQuanTracMoiTruong.mauDienTuTruongKhongDat ===
          "string"
            ? this.tinhHinhQuanTracMoiTruong.mauDienTuTruongKhongDat
            : `${this.tinhHinhQuanTracMoiTruong.mauDienTuTruongKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauDienTuTruongKhongDat.denominator}`,
        radNotMet:
          typeof this.tinhHinhQuanTracMoiTruong.mauPhongXaKhongDat === "string"
            ? this.tinhHinhQuanTracMoiTruong.mauPhongXaKhongDat
            : `${this.tinhHinhQuanTracMoiTruong.mauPhongXaKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauPhongXaKhongDat.denominator}`,
        otherNotMet:
          typeof this.tinhHinhQuanTracMoiTruong.mauKhacKhongDat === "string"
            ? this.tinhHinhQuanTracMoiTruong.mauKhacKhongDat
            : `${this.tinhHinhQuanTracMoiTruong.mauKhacKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauKhacKhongDat.denominator}`,
      },

      costData: {
        costSafety:
          this.chiPhiThucHienKeHoachATVSLD.cacBienPhapKyThuatAnToan.getNumber(),
        costHygiene:
          this.chiPhiThucHienKeHoachATVSLD.cacBienPhapKyThuatVeSinh.getNumber(),
        costHealth:
          this.chiPhiThucHienKeHoachATVSLD.chamSocSucKhoeNguoiLaoDong.getNumber(),
        costPPE:
          this.chiPhiThucHienKeHoachATVSLD.trangBiPhuongTienBaoVeCaNhan.getNumber(),
        costTrainProp:
          this.chiPhiThucHienKeHoachATVSLD.tuyenTruyenHuanLuyen.getNumber(),
        costRiskAssess:
          this.chiPhiThucHienKeHoachATVSLD.danhGiaNguyCoRuiRoVeATVSLD.getNumber(),
        otherCosts: this.chiPhiThucHienKeHoachATVSLD.chiKhac.getNumber(),
      },
      serviceData: {
        oshOrgName: this.toChucCungCapDichVu.tenToChucDichVuATVSLDDuocThue,
        medOrgName: this.toChucCungCapDichVu.tenToChucDichVuYTeDuocThue,
      },
      evalDate: this.thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD || new Date(),
    };
  }

  // tranfer Data -> UI
  public static fromDto(dto: NewReportDetailModel): ReportDetailModel {
    // Helper function to parse ratio strings (e.g., "numerator/denominator") into objects
    const parseRatio = (
      ratio: string | undefined
    ): { numerator: number; denominator: number } => {
      if (!ratio) return { numerator: 0, denominator: 0 };
      const [numerator, denominator] = ratio
        .split("/")
        .map((num) => Number(num) || 0);
      return { numerator, denominator };
    };

    return new ReportDetailModel({
      thongTinLaoDong: {
        tongSoLaoDong: new NumericOrStringField(dto.laborData?.totWorkers),
        nguoiLamCongTacATVSLD: new NumericOrStringField(
          dto.laborData?.workersOSH?.toString()
        ),
        nguoiLamCongTacYTe: new NumericOrStringField(dto.laborData?.workersMed),
        laoDongNu: new NumericOrStringField(dto.laborData?.femaleWorkers),
        laoDongLamViecDieuKienDocHai: new NumericOrStringField(
          dto.laborData?.workersHaz
        ),
        laoDongChuaThanhNien: new NumericOrStringField(
          dto.laborData?.underageWorkers
        ),
        laoDongDuoi15Tuoi: new NumericOrStringField(
          dto.laborData?.workersUnder15
        ),
        laoDongNguoiKhuyetTat: new NumericOrStringField(
          dto.laborData?.disabledWorkers
        ),
        laoDongNguoiCaoTuoi: new NumericOrStringField(
          dto.laborData?.elderlyWorkers
        ),
      },
      thongTinTaiNanLaoDong: {
        tongSoVuTNLĐ: new NumericOrStringField(dto.accidentData?.totAccidents),
        soVuCoNguoiBiTNLĐ: new NumericOrStringField(
          dto.accidentData?.fatalAccidents?.toString()
        ),
        soNguoiBiTNLĐ: new NumericOrStringField(
          dto.accidentData?.injuredWorkers
        ),
        soNguoiChetViTNLĐ: new NumericOrStringField(
          dto.accidentData?.deathsAccidents
        ),
        soNgayCongViTNLĐ: new NumericOrStringField(
          dto.accidentData?.daysLostAccidents
        ),
        tongChiPhiChoTNLĐ: new NumericOrStringField(
          dto?.accidentData?.costAccidents
        ), // Not present in AccidentDataDto
      },
      benhNgheNghiep: {
        tongSoNguoiBNNToiThoiDiemBC: new NumericOrStringField(
          dto.occupationalDiseases?.totOccDiseases
        ),
        soNguoiMacMoiBNN: new NumericOrStringField(
          dto.occupationalDiseases?.newOccDiseases
        ),
        soNgayCongNghiPhepVeBNN: new NumericOrStringField(
          dto.occupationalDiseases?.daysOffDiseases
        ),
        soNguoiPhaiNghiTruocTuoiHuuBNN: new NumericOrStringField(
          dto.occupationalDiseases?.earlyRetireDiseases
        ),
        tongChiPhiBNNPhatSinhTrongNam: new NumericOrStringField(
          dto.occupationalDiseases?.costDiseasesYear
        ),
      },
      ketQuaPhanLoaiSucKhoe: {
        loaiI: new NumericOrStringField(dto.healthClassification?.typeI),
        loaiII: new NumericOrStringField(dto.healthClassification?.typeII),
        loaiIII: new NumericOrStringField(dto.healthClassification?.typeIII),
        loaiIV: new NumericOrStringField(dto.healthClassification?.typeIV),
        loaiV: new NumericOrStringField(dto.healthClassification?.typeV),
      },
      huanLuyenVeVeSinhAnToanLaoDong: {
        nhom1: parseRatio(dto.trainData?.group1),
        nhom2: parseRatio(dto.trainData?.group2),
        nhom3: parseRatio(dto.trainData?.group3),
        nhom4: parseRatio(dto.trainData?.group4),
        nhom5: parseRatio(dto.trainData?.group5),
        nhom6: parseRatio(dto.trainData?.group6),
        tuHuanLuyen: dto.trainData?.selfTrain?.toString() || "",
        thueToChucCungCapDichVuHuanLuyen:
          dto.trainData?.outTrain?.toString() || "",
        tongChiPhiHuanLuyen: new NumericOrStringField(
          dto.trainData?.totTrainCost
        ),
      },
      mayThietBiVatTuNghiemNgatATVSLD: {
        tongSo: new NumericOrStringField(dto.equipData?.totEquip),
        mayCoYeuCauNghiemNgatDangSuDung: new NumericOrStringField(
          dto.equipData?.equipInUse
        ),
        soDaDuocKiemDinh: new NumericOrStringField(
          dto.equipData?.equipInspected
        ),
        soChuaDuocKiemDinh: new NumericOrStringField(
          dto.equipData?.equipNotInspected
        ),
        soDaDuocKhaiBao: new NumericOrStringField(
          dto.equipData?.equipRegistered
        ),
        soChuaDuocKhaiBao: new NumericOrStringField(
          dto.equipData?.equipNotRegistered
        ),
      },
      thoiGianLamViecThoiGianNghiNgoi: {
        tongSoNguoiLamThemTrongNam: new NumericOrStringField(
          dto.overBonusData?.totOvertimeWorkers
        ),
        tongSoGioLamThemTrongNam: new NumericOrStringField(
          dto.overBonusData?.totOvertimeHours
        ),
        soGioLamThemCaoNhatTrong1Thang: new NumericOrStringField(
          dto.overBonusData?.maxTotOvertimeHours
        ),
      },
      boiDuongChongDocHaiBangHienVat: {
        tongSoNguoi: new NumericOrStringField(dto.bonusData?.totBonusWorkers),
        tongChiPhiQuyDinhTaiDiem10: new NumericOrStringField(
          dto.bonusData?.totBonusCost
        ),
      },
      tinhHinhQuanTracMoiTruong: {
        soMauQuanTracMoiTruongLaoDong: new NumericOrStringField(
          dto.monSamples?.totSamples
        ),
        soMauKhongDatTieuChuan: new NumericOrStringField(
          dto.monSamples?.samplesNotMet
        ),
        mauNhietDoKhongDat: parseRatio(dto.monSamples?.tempNotMet),
        mauDoAmKhongDat: parseRatio(dto.monSamples?.humidNotMet),
        mauTocDoGioKhongDat: parseRatio(dto.monSamples?.windNotMet),
        mauAnhSangKhongDat: parseRatio(dto.monSamples?.lightNotMet),
        mauTiengOnKhongDat: parseRatio(dto.monSamples?.noiseNotMet),
        mauBuiKhongDat: parseRatio(dto.monSamples?.dustNotMet),
        mauRungKhongDat: parseRatio(dto.monSamples?.vibNotMet),
        mauKhiDocKhongDat: parseRatio(dto.monSamples?.gasNotMet),
        mauDienTuTruongKhongDat: parseRatio(dto.monSamples?.emfNotMet),
        mauPhongXaKhongDat: parseRatio(dto.monSamples?.radNotMet),
        mauKhacKhongDat: parseRatio(dto.monSamples?.otherNotMet),
      },
      chiPhiThucHienKeHoachATVSLD: {
        cacBienPhapKyThuatAnToan: new NumericOrStringField(
          dto.costData?.costSafety
        ),
        cacBienPhapKyThuatVeSinh: new NumericOrStringField(
          dto.costData?.costHygiene
        ),
        chamSocSucKhoeNguoiLaoDong: new NumericOrStringField(
          dto.costData?.costHealth
        ),
        trangBiPhuongTienBaoVeCaNhan: new NumericOrStringField(
          dto.costData?.costPPE
        ),
        tuyenTruyenHuanLuyen: new NumericOrStringField(
          dto.costData?.costTrainProp
        ),
        danhGiaNguyCoRuiRoVeATVSLD: new NumericOrStringField(
          dto.costData?.costRiskAssess
        ),
        chiKhac: new NumericOrStringField(dto.costData?.otherCosts),
      },
      toChucCungCapDichVu: {
        tenToChucDichVuATVSLDDuocThue: dto.serviceData?.oshOrgName || "",
        tenToChucDichVuYTeDuocThue: dto.serviceData?.medOrgName || "",
      },
      thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD: dto?.evalDate,
    });
  }

  public static fromDto_Test(dto: NewReportDetailModel): ReportDetailModel {
    // Helper function to parse ratio strings (e.g., "numerator/denominator") into objects
    const parseRatio = (
      ratio: string | undefined
    ): { numerator: number; denominator: number } => {
      if (!ratio || !ratio.includes("/")) {
        console.warn(`Invalid ratio format: ${ratio}`);
        return { numerator: 0, denominator: 0 };
      }
      const [numerator, denominator] = ratio
        .split("/")
        .map((num) => Number(num) || 0);
      return { numerator, denominator };
    };

    // console.log("dto test ", dto);

    return new ReportDetailModel({
      thongTinLaoDong: {
        tongSoLaoDong: new NumericOrStringField(dto.laborData?.totWorkers ?? 0),
        nguoiLamCongTacATVSLD: new NumericOrStringField(
          dto.laborData?.workersOSH ?? 0
        ),
        nguoiLamCongTacYTe: new NumericOrStringField(
          dto.laborData?.workersMed ?? 0
        ),
        laoDongNu: new NumericOrStringField(dto.laborData?.femaleWorkers ?? 0),
        laoDongLamViecDieuKienDocHai: new NumericOrStringField(
          dto.laborData?.workersHaz ?? 0
        ),
        laoDongChuaThanhNien: new NumericOrStringField(
          dto.laborData?.underageWorkers ?? 0
        ),
        laoDongDuoi15Tuoi: new NumericOrStringField(
          dto.laborData?.workersUnder15 ?? 0
        ),
        laoDongNguoiKhuyetTat: new NumericOrStringField(
          dto.laborData?.disabledWorkers ?? 0
        ),
        laoDongNguoiCaoTuoi: new NumericOrStringField(
          dto.laborData?.elderlyWorkers ?? 0
        ),
      },
      thongTinTaiNanLaoDong: {
        tongSoVuTNLĐ: new NumericOrStringField(
          dto.accidentData?.totAccidents ?? 0
        ),
        soVuCoNguoiBiTNLĐ: new NumericOrStringField(
          dto.accidentData?.fatalAccidents ?? 0
        ),
        soNguoiBiTNLĐ: new NumericOrStringField(
          dto.accidentData?.injuredWorkers ?? 0
        ),
        soNguoiChetViTNLĐ: new NumericOrStringField(
          dto.accidentData?.deathsAccidents ?? 0
        ),
        soNgayCongViTNLĐ: new NumericOrStringField(
          dto.accidentData?.daysLostAccidents ?? 0
        ),
        tongChiPhiChoTNLĐ: new NumericOrStringField(
          dto?.accidentData?.costAccidents
        ),
      },
      benhNgheNghiep: {
        tongSoNguoiBNNToiThoiDiemBC: new NumericOrStringField(
          dto.occupationalDiseases?.totOccDiseases ?? 0
        ),
        soNguoiMacMoiBNN: new NumericOrStringField(
          dto.occupationalDiseases?.newOccDiseases ?? 0
        ),
        soNgayCongNghiPhepVeBNN: new NumericOrStringField(
          dto.occupationalDiseases?.daysOffDiseases ?? 0
        ),
        soNguoiPhaiNghiTruocTuoiHuuBNN: new NumericOrStringField(
          dto.occupationalDiseases?.earlyRetireDiseases ?? 0
        ),
        tongChiPhiBNNPhatSinhTrongNam: new NumericOrStringField(
          dto.occupationalDiseases?.costDiseasesYear ?? 0
        ),
      },
      ketQuaPhanLoaiSucKhoe: {
        loaiI: new NumericOrStringField(dto.healthClassification?.typeI ?? 0),
        loaiII: new NumericOrStringField(dto.healthClassification?.typeII ?? 0),
        loaiIII: new NumericOrStringField(
          dto.healthClassification?.typeIII ?? 0
        ),
        loaiIV: new NumericOrStringField(dto.healthClassification?.typeIV ?? 0),
        loaiV: new NumericOrStringField(dto.healthClassification?.typeV ?? 0),
      },
      huanLuyenVeVeSinhAnToanLaoDong: {
        nhom1: parseRatio(dto.trainData?.group1),
        nhom2: parseRatio(dto.trainData?.group2),
        nhom3: parseRatio(dto.trainData?.group3),
        nhom4: parseRatio(dto.trainData?.group4),
        nhom5: parseRatio(dto.trainData?.group5),
        nhom6: parseRatio(dto.trainData?.group6),
        tuHuanLuyen: dto.trainData?.selfTrain?.toString() || "0",
        thueToChucCungCapDichVuHuanLuyen:
          dto.trainData?.outTrain?.toString() || "0",
        tongChiPhiHuanLuyen: new NumericOrStringField(
          dto.trainData?.totTrainCost ?? 0
        ),
      },
      mayThietBiVatTuNghiemNgatATVSLD: {
        tongSo: new NumericOrStringField(dto.equipData?.totEquip ?? 0),
        mayCoYeuCauNghiemNgatDangSuDung: new NumericOrStringField(
          dto.equipData?.equipInUse ?? 0
        ),
        soDaDuocKiemDinh: new NumericOrStringField(
          dto.equipData?.equipInspected ?? 0
        ),
        soChuaDuocKiemDinh: new NumericOrStringField(
          dto.equipData?.equipNotInspected ?? 0
        ),
        soDaDuocKhaiBao: new NumericOrStringField(
          dto.equipData?.equipRegistered ?? 0
        ),
        soChuaDuocKhaiBao: new NumericOrStringField(
          dto.equipData?.equipNotRegistered ?? 0
        ),
      },
      thoiGianLamViecThoiGianNghiNgoi: {
        tongSoNguoiLamThemTrongNam: new NumericOrStringField(
          dto.overBonusData?.totOvertimeWorkers ?? 0
        ),
        tongSoGioLamThemTrongNam: new NumericOrStringField(
          dto.overBonusData?.totOvertimeHours ?? 0
        ),
        soGioLamThemCaoNhatTrong1Thang: new NumericOrStringField(
          dto.overBonusData?.maxTotOvertimeHours ?? 0
        ),
      },
      boiDuongChongDocHaiBangHienVat: {
        tongSoNguoi: new NumericOrStringField(dto.bonusData?.totBonusWorkers),
        tongChiPhiQuyDinhTaiDiem10: new NumericOrStringField(
          dto.bonusData?.totBonusCost
        ),
      },
      tinhHinhQuanTracMoiTruong: {
        soMauQuanTracMoiTruongLaoDong: new NumericOrStringField(
          dto.monSamples?.totSamples ?? 0
        ),
        soMauKhongDatTieuChuan: new NumericOrStringField(
          dto.monSamples?.samplesNotMet ?? 0
        ),
        mauNhietDoKhongDat: parseRatio(dto.monSamples?.tempNotMet),
        mauDoAmKhongDat: parseRatio(dto.monSamples?.humidNotMet),
        mauTocDoGioKhongDat: parseRatio(dto.monSamples?.windNotMet),
        mauAnhSangKhongDat: parseRatio(dto.monSamples?.lightNotMet),
        mauTiengOnKhongDat: parseRatio(dto.monSamples?.noiseNotMet),
        mauBuiKhongDat: parseRatio(dto.monSamples?.dustNotMet),
        mauRungKhongDat: parseRatio(dto.monSamples?.vibNotMet),
        mauKhiDocKhongDat: parseRatio(dto.monSamples?.gasNotMet),
        mauDienTuTruongKhongDat: parseRatio(dto.monSamples?.emfNotMet),
        mauPhongXaKhongDat: parseRatio(dto.monSamples?.radNotMet),
        mauKhacKhongDat: parseRatio(dto.monSamples?.otherNotMet),
      },
      chiPhiThucHienKeHoachATVSLD: {
        cacBienPhapKyThuatAnToan: new NumericOrStringField(
          dto.costData?.costSafety ?? 0
        ),
        cacBienPhapKyThuatVeSinh: new NumericOrStringField(
          dto.costData?.costHygiene ?? 0
        ),
        chamSocSucKhoeNguoiLaoDong: new NumericOrStringField(
          dto.costData?.costHealth ?? 0
        ),
        trangBiPhuongTienBaoVeCaNhan: new NumericOrStringField(
          dto.costData?.costPPE ?? 0
        ),
        tuyenTruyenHuanLuyen: new NumericOrStringField(
          dto.costData?.costTrainProp ?? 0
        ),
        danhGiaNguyCoRuiRoVeATVSLD: new NumericOrStringField(
          dto.costData?.costRiskAssess ?? 0
        ),
        chiKhac: new NumericOrStringField(dto.costData?.otherCosts ?? 0),
      },
      toChucCungCapDichVu: {
        tenToChucDichVuATVSLDDuocThue: dto.serviceData?.oshOrgName || "",
        tenToChucDichVuYTeDuocThue: dto.serviceData?.medOrgName || "",
      },
      thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD: dto.evalDate || new Date(),
    });
  }

  public toPlainObject(): Record<string, unknown> {
    const plainObject: Record<string, unknown> = {};

    for (const key in this) {
      if (!Object.prototype.hasOwnProperty.call(this, key)) continue;

      const prop = this[key as keyof ReportDetailModel];

      if (prop instanceof NumericOrStringField) {
        // unwrap value
        plainObject[key] = prop.value;
      } else if (prop instanceof Date) {
        // convert Date to ISO string
        plainObject[key] = prop.toISOString();
      } else if (prop && typeof prop === "object") {
        // object có hàm toPlainObject (đệ quy)
        if (
          typeof (prop as { toPlainObject?: unknown }).toPlainObject ===
          "function"
        ) {
          plainObject[key] = (
            prop as { toPlainObject: () => unknown }
          ).toPlainObject();
        } else {
          // object thường (nhưng không có .toPlainObject), xử lý lồng
          const nestedPlain: Record<string, unknown> = {};

          Object.entries(prop).forEach(([nestedKey, nestedProp]) => {
            if (nestedProp instanceof NumericOrStringField) {
              nestedPlain[nestedKey] = nestedProp.value;
            } else if (nestedProp instanceof Date) {
              nestedPlain[nestedKey] = nestedProp.toISOString();
            } else {
              nestedPlain[nestedKey] = nestedProp;
            }
          });

          plainObject[key] = nestedPlain;
        }
      } else {
        // primitive types
        plainObject[key] = prop;
      }
    }

    return plainObject;
  }
}
