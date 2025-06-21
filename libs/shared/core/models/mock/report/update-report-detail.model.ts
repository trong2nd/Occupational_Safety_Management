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
import {
  ThongTinLaoDong,
  ThongTinTaiNanLaoDong,
  BenhNgheNghiep,
  KetQuaPhanLoaiSucKhoe,
  HuanLuyenVeVeSinhAnToanLaoDong,
  MayThietBiVatTuNghiemNgatATVSLD,
  ThoiGianLamViecThoiGianNghiNgoi,
  BoiDuongChongDocHaiBangHienVat,
  TinhHinhQuanTracMoiTruong,
  ChiPhiThucHienKeHoachATVSLD,
  ToChucCungCapDichVu,
  ThoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD,
  NumericOrStringField,
} from "./report-detail.model";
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
        tempNotMet: `${this.tinhHinhQuanTracMoiTruong.mauNhietDoKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauNhietDoKhongDat.denominator}`,
        humidNotMet: `${this.tinhHinhQuanTracMoiTruong.mauDoAmKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauDoAmKhongDat.denominator}`,
        windNotMet: `${this.tinhHinhQuanTracMoiTruong.mauTocDoGioKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauTocDoGioKhongDat.denominator}`,
        lightNotMet: `${this.tinhHinhQuanTracMoiTruong.mauAnhSangKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauAnhSangKhongDat.denominator}`,
        noiseNotMet: `${this.tinhHinhQuanTracMoiTruong.mauTiengOnKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauTiengOnKhongDat.denominator}`,
        dustNotMet: `${this.tinhHinhQuanTracMoiTruong.mauBuiKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauBuiKhongDat.denominator}`,
        vibNotMet: `${this.tinhHinhQuanTracMoiTruong.mauRungKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauRungKhongDat.denominator}`,
        gasNotMet: `${this.tinhHinhQuanTracMoiTruong.mauKhiDocKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauKhiDocKhongDat.denominator}`,
        emfNotMet: `${this.tinhHinhQuanTracMoiTruong.mauDienTuTruongKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauDienTuTruongKhongDat.denominator}`,
        radNotMet: `${this.tinhHinhQuanTracMoiTruong.mauPhongXaKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauPhongXaKhongDat.denominator}`,
        otherNotMet: `${this.tinhHinhQuanTracMoiTruong.mauKhacKhongDat.numerator}/${this.tinhHinhQuanTracMoiTruong.mauKhacKhongDat.denominator}`,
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
