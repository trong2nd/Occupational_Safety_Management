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

// 1. Thông tin lao động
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
    this.tongSoLaoDong = new NumericOrStringField(data?.tongSoLaoDong?.value);
    this.laoDongNu = new NumericOrStringField(data?.laoDongNu?.value);
    this.laoDongDuoi15Tuoi = new NumericOrStringField(
      data?.laoDongDuoi15Tuoi?.value
    );
    this.nguoiLamCongTacATVSLD = new NumericOrStringField(
      data?.nguoiLamCongTacATVSLD?.value
    );
    this.nguoiLamCongTacYTe = new NumericOrStringField(
      data?.nguoiLamCongTacYTe?.value
    );
    this.laoDongLamViecDieuKienDocHai = new NumericOrStringField(
      data?.laoDongLamViecDieuKienDocHai?.value
    );
    this.laoDongChuaThanhNien = new NumericOrStringField(
      data?.laoDongChuaThanhNien?.value
    );
    this.laoDongNguoiKhuyetTat = new NumericOrStringField(
      data?.laoDongNguoiKhuyetTat?.value
    );
    this.laoDongNguoiCaoTuoi = new NumericOrStringField(
      data?.laoDongNguoiCaoTuoi?.value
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
    this.tongSoVuTNLĐ = new NumericOrStringField(data?.tongSoVuTNLĐ?.value);
    this.soNguoiChetViTNLĐ = new NumericOrStringField(
      data?.soNguoiChetViTNLĐ?.value
    );
    this.soVuCoNguoiBiTNLĐ = new NumericOrStringField(
      data?.soVuCoNguoiBiTNLĐ?.value
    );
    this.soNguoiBiTNLĐ = new NumericOrStringField(data?.soNguoiBiTNLĐ?.value);
    this.soNgayCongViTNLĐ = new NumericOrStringField(
      data?.soNgayCongViTNLĐ?.value
    );
    this.tongChiPhiChoTNLĐ = new NumericOrStringField(
      data?.tongChiPhiChoTNLĐ?.value
    );
  }
}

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
      data?.tongSoNguoiBNNToiThoiDiemBC?.value
    );
    this.soNguoiMacMoiBNN = new NumericOrStringField(
      data?.soNguoiMacMoiBNN?.value
    );
    this.soNgayCongNghiPhepVeBNN = new NumericOrStringField(
      data?.soNgayCongNghiPhepVeBNN?.value
    );
    this.soNguoiPhaiNghiTruocTuoiHuuBNN = new NumericOrStringField(
      data?.soNguoiPhaiNghiTruocTuoiHuuBNN?.value
    );
    this.tongChiPhiBNNPhatSinhTrongNam = new NumericOrStringField(
      data?.tongChiPhiBNNPhatSinhTrongNam?.value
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
    this.loaiI = new NumericOrStringField(data?.loaiI?.value);
    this.loaiII = new NumericOrStringField(data?.loaiII?.value);
    this.loaiIII = new NumericOrStringField(data?.loaiIII?.value);
    this.loaiIV = new NumericOrStringField(data?.loaiIV?.value);
    this.loaiV = new NumericOrStringField(data?.loaiV?.value);
  }
}

// 5. Huấn luyện về vệ sinh an toàn lao động
export class HuanLuyenVeVeSinhAnToanLaoDong {
  nhom1: string;
  nhom2: string;
  nhom3: string;
  nhom4: string;
  nhom5: string;
  nhom6: string;
  tuHuanLuyen: string;
  thueToChucCungCapDichVuHuanLuyen: string;
  tongChiPhiHuanLuyen: NumericOrStringField;

  constructor(data?: Partial<HuanLuyenVeVeSinhAnToanLaoDong>) {
    this.nhom1 = data?.nhom1 || "";
    this.nhom2 = data?.nhom2 || "";
    this.nhom3 = data?.nhom3 || "";
    this.nhom4 = data?.nhom4 || "";
    this.nhom5 = data?.nhom5 || "";
    this.nhom6 = data?.nhom6 || "";
    this.tuHuanLuyen = data?.tuHuanLuyen || "";
    this.thueToChucCungCapDichVuHuanLuyen =
      data?.thueToChucCungCapDichVuHuanLuyen || "";
    this.tongChiPhiHuanLuyen = new NumericOrStringField(
      data?.tongChiPhiHuanLuyen?.value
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
    this.tongSo = new NumericOrStringField(data?.tongSo?.value);
    this.mayCoYeuCauNghiemNgatDangSuDung = new NumericOrStringField(
      data?.mayCoYeuCauNghiemNgatDangSuDung?.value
    );
    this.soDaDuocKiemDinh = new NumericOrStringField(
      data?.soDaDuocKiemDinh?.value
    );
    this.soChuaDuocKiemDinh = new NumericOrStringField(
      data?.soChuaDuocKiemDinh?.value
    );
    this.soDaDuocKhaiBao = new NumericOrStringField(
      data?.soDaDuocKhaiBao?.value
    );
    this.soChuaDuocKhaiBao = new NumericOrStringField(
      data?.soChuaDuocKhaiBao?.value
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
      data?.tongSoNguoiLamThemTrongNam?.value
    );
    this.tongSoGioLamThemTrongNam = new NumericOrStringField(
      data?.tongSoGioLamThemTrongNam?.value
    );
    this.soGioLamThemCaoNhatTrong1Thang = new NumericOrStringField(
      data?.soGioLamThemCaoNhatTrong1Thang?.value
    );
  }
}

// 8. Bồi dưỡng chống độc hại bằng hiện vật
export class BoiDuongChongDocHaiBangHienVat {
  tongSoNguoi?: NumericOrStringField;
  tongChiPhiQuyDinhTaiDiem10?: NumericOrStringField;

  constructor(data?: Partial<BoiDuongChongDocHaiBangHienVat>) {
    this.tongSoNguoi = new NumericOrStringField(data?.tongSoNguoi?.value);
    this.tongChiPhiQuyDinhTaiDiem10 = new NumericOrStringField(
      data?.tongChiPhiQuyDinhTaiDiem10?.value
    );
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
      data?.soMauQuanTracMoiTruongLaoDong?.value
    );
    this.soMauKhongDatTieuChuan = new NumericOrStringField(
      data?.soMauKhongDatTieuChuan?.value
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

  // Add this index signature:
  [key: string]: NumericOrStringField; // This tells TypeScript that instances of this class can be indexed by a string, and the result will be a NumericOrStringField.

  constructor(data?: Partial<ChiPhiThucHienKeHoachATVSLD>) {
    this.cacBienPhapKyThuatAnToan = new NumericOrStringField(
      data?.cacBienPhapKyThuatAnToan?.value
    );
    this.cacBienPhapKyThuatVeSinh = new NumericOrStringField(
      data?.cacBienPhapKyThuatVeSinh?.value
    );
    this.trangBiPhuongTienBaoVeCaNhan = new NumericOrStringField(
      data?.trangBiPhuongTienBaoVeCaNhan?.value
    );
    this.tuyenTruyenHuanLuyen = new NumericOrStringField(
      data?.tuyenTruyenHuanLuyen?.value
    );
    this.chamSocSucKhoeNguoiLaoDong = new NumericOrStringField(
      data?.chamSocSucKhoeNguoiLaoDong?.value
    );
    this.danhGiaNguyCoRuiRoVeATVSLD = new NumericOrStringField(
      data?.danhGiaNguyCoRuiRoVeATVSLD?.value
    );
    this.chiKhac = new NumericOrStringField(data?.chiKhac?.value);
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

// 12. Thời điểm tổ chức tiến hành đánh giá định kỳ nguy cơ rủi ro về ATVSLĐ
export class ThoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD {
  thangNam: string;

  constructor(data?: Partial<ThoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD>) {
    this.thangNam = data?.thangNam || "";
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
  thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD: ThoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD;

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
      new ThoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD(
        data?.thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD
      );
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
        totAccidents: this.thongTinTaiNanLaoDong.tongSoVuTNLĐ.value.toString(),
        fatalAccidents:
          this.thongTinTaiNanLaoDong.soVuCoNguoiBiTNLĐ.getNumber(),
        injuredWorkers: this.thongTinTaiNanLaoDong.soNguoiBiTNLĐ.getNumber(),
        deathsAccidents:
          this.thongTinTaiNanLaoDong.soNguoiChetViTNLĐ.getNumber(),
        daysLostAccidents:
          this.thongTinTaiNanLaoDong.soNgayCongViTNLĐ.getNumber(),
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
        group1: this.huanLuyenVeVeSinhAnToanLaoDong.nhom1,
        group2: this.huanLuyenVeVeSinhAnToanLaoDong.nhom2,
        group3: this.huanLuyenVeVeSinhAnToanLaoDong.nhom3,
        group4: this.huanLuyenVeVeSinhAnToanLaoDong.nhom4,
        group5: this.huanLuyenVeVeSinhAnToanLaoDong.nhom5,
        group6: this.huanLuyenVeVeSinhAnToanLaoDong.nhom6,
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
      //  {
      //   totSamples:
      //     this.tinhHinhQuanTracMoiTruong.soMauQuanTracMoiTruongLaoDong.getNumber(),
      //   samplesNotMet:
      //     this.tinhHinhQuanTracMoiTruong.soMauKhongDatTieuChuan.getNumber(),
      //   tempNotMet: `${this.tinhHinhQuanTracMoiTruong.mauNhietDoKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauNhietDoKhongDat.denominator}`,
      //   humidNotMet: `${this.tinhHinhQuanTracMoiTruong.mauDoAmKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauDoAmKhongDat.denominator}`,
      //   windNotMet: `${this.tinhHinhQuanTracMoiTruong.mauTocDoGioKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauTocDoGioKhongDat.denominator}`,
      //   lightNotMet: `${this.tinhHinhQuanTracMoiTruong.mauAnhSangKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauAnhSangKhongDat.denominator}`,
      //   noiseNotMet: `${this.tinhHinhQuanTracMoiTruong.mauTiengOnKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauTiengOnKhongDat.denominator}`,
      //   dustNotMet: `${this.tinhHinhQuanTracMoiTruong.mauBuiKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauBuiKhongDat.denominator}`,
      //   vibNotMet: `${this.tinhHinhQuanTracMoiTruong.mauRungKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauRungKhongDat.denominator}`,
      //   gasNotMet: `${this.tinhHinhQuanTracMoiTruong.mauKhiDocKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauKhiDocKhongDat.denominator}`,
      //   emfNotMet: `${this.tinhHinhQuanTracMoiTruong.mauDienTuTruongKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauDienTuTruongKhongDat.denominator}`,
      //   radNotMet: `${this.tinhHinhQuanTracMoiTruong.mauPhongXaKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauPhongXaKhongDat.denominator}`,
      //   otherNotMet: `${this.tinhHinhQuanTracMoiTruong.mauKhacKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauKhacKhongDat.denominator}`,
      // },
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
      evalDate: this.thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD.thangNam
        ? new Date(`${this.thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD.thangNam}/01`)
        : undefined,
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
          dto.laborData?.workersOSH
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
          dto.accidentData?.fatalAccidents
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
        tongChiPhiChoTNLĐ: new NumericOrStringField(undefined), // Not present in AccidentDataDto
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
        nhom1: dto.trainData?.group1 || "",
        nhom2: dto.trainData?.group2 || "",
        nhom3: dto.trainData?.group3 || "",
        nhom4: dto.trainData?.group4 || "",
        nhom5: dto.trainData?.group5 || "",
        nhom6: dto.trainData?.group6 || "",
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
      thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD: {
        thangNam: dto.evalDate
          ? `${(dto.evalDate.getMonth() + 1)
              .toString()
              .padStart(2, "0")}/${dto.evalDate.getFullYear()}`
          : "",
      },
    });
  }

  public toPlainObject(): Record<string, string | number | object> {
    const plainObject: Record<string, string | number | object> = {};

    for (const key in this) {
      if (this.hasOwnProperty(key)) {
        const prop = this[key as keyof ReportDetailModel];
        if (prop instanceof NumericOrStringField) {
          plainObject[key] = prop.value;
        } else if (
          typeof prop === "object" &&
          prop !== null &&
          "toPlainObject" in prop &&
          typeof prop.toPlainObject === "function"
        ) {
          plainObject[key] = (
            prop.toPlainObject as () => Record<string, string | number | object>
          )();
        } else if (typeof prop === "object" && prop !== null) {
          const nestedPlain: Record<string, string | number | object> = {};

          for (const nestedKey in prop) {
            if (prop.hasOwnProperty(nestedKey)) {
              const nestedProp = prop[nestedKey as keyof typeof prop];

              if ((nestedProp as object) instanceof NumericOrStringField) {
                nestedPlain[nestedKey] = (
                  nestedProp as NumericOrStringField
                ).value;
              } else {
                nestedPlain[nestedKey] = nestedProp;
              }
            }
          }
          plainObject[key] = nestedPlain;
        } else {
          plainObject[key] = prop;
        }
      }
    }
    return plainObject;
  }
}

// export default ReportDetailModel;
