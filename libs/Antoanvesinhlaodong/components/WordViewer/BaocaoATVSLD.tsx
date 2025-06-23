"use client";

import { ReportDetailModel } from "@libs/shared/core/models/mock/report/report-detail.model";

import {
  Box,
  Container,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Paper,
} from "@mui/material";

import ThongTinChung from "./Information";

interface BaoCaoATVSLDProps {
  data: ReportDetailModel;
}

export const BaoCaoATVSLD: React.FC<BaoCaoATVSLDProps> = ({ data }) => {
  // console.log("Local storage data:", data);

  // console.log(localStorage.getItem("reportData"));
  return (
    <Container
      sx={{
        py: 4,
        display: "flex",
        flexDirection: "column",
        border: "1px solid #000",
      }}
    >
      <Box id="word-content" sx={{ backgroundColor: "#fff", p: 2, mt: 2 }}>
        <Typography
          variant="h5"
          gutterBottom
          fontWeight={"bold"}
          align="center"
        >
          Phụ lục II
        </Typography>
        <Typography variant="h6" align="center" fontWeight={"bold"}>
          MẪU BÁO CÁO CÔNG TÁC AN TOÀN – VỆ SINH LAO ĐỘNG CỦA DOANH NGHIỆP
        </Typography>
        <Typography variant="body1" align="center">
          (Kèm theo Thông tư số 07/2016/TT - BLĐTBXH ngày 15 tháng 5 năm 2016
          của Bộ trưởng Bộ Lao Động - Thương binh và Xã hội)
        </Typography>

        <ThongTinChung />

        <TableContainer component={Paper} sx={{ mt: 4, mb: 4 }}>
          <Table
            size="small"
            sx={{
              "& td, & th": {
                border: "1px solid #000",
              },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell>
                  <b>TT</b>
                </TableCell>
                <TableCell>
                  <b>Các chỉ tiêu trong kỳ báo cáo</b>
                </TableCell>
                <TableCell>
                  <b>ĐVT</b>
                </TableCell>
                <TableCell>
                  <b>Số liệu</b>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              <TableRow sx={{ fontWeight: "bold" }}>
                <TableCell rowSpan={1} sx={{ fontWeight: "bold" }}>
                  A
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Báo cáo chung</TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>

              <TableRow>
                <TableCell rowSpan={10}>1</TableCell>
                <TableCell>Lao động</TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>

              <TableRow>
                <TableCell>1.1 Tổng số lao động</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data?.thongTinLaoDong?.tongSoLaoDong as unknown as string}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  - Trong đó : <br></br>+ Người làm công tác an toàn vệ sinh lao
                  động
                </TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.thongTinLaoDong
                      .nguoiLamCongTacATVSLD as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Người làm công tác y tế</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.thongTinLaoDong.nguoiLamCongTacYTe as unknown as string}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Lao động nữ</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.thongTinLaoDong.laoDongNu as unknown as string}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  + Lao động làm việc trong Điều kiều kiện nặng nhọc, độc hại,
                  nguy hiểm (Điều kiện lao động loại IV,V,VI)
                </TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.thongTinLaoDong
                      .laoDongLamViecDieuKienDocHai as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Lao động là người chưa vị thành niên</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.thongTinLaoDong
                      .laoDongChuaThanhNien as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Lao động dưới 15 tuổi</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.thongTinLaoDong.laoDongDuoi15Tuoi as unknown as string}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Lao động khuyết tật</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.thongTinLaoDong
                      .laoDongNguoiKhuyetTat as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Lao động cao tuổi</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.thongTinLaoDong
                      .laoDongNguoiCaoTuoi as unknown as string
                  }
                </TableCell>
              </TableRow>

              {/* 2. Tai nạn lao động */}
              <TableRow>
                <TableCell rowSpan={7}>2</TableCell>
                <TableCell>Tai nạn lao động</TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>

              <TableRow>
                <TableCell>- Tổng số vụ tai nạn lao động</TableCell>
                <TableCell>Vụ</TableCell>
                <TableCell>
                  {data.thongTinTaiNanLaoDong.tongSoVuTNLĐ as unknown as string}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Trong đó, Số vụ có người chết</TableCell>
                <TableCell>Vụ</TableCell>
                <TableCell>
                  {
                    data.thongTinTaiNanLaoDong
                      .soNguoiChetViTNLĐ as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>- Tổng số người bị TNLD</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.thongTinTaiNanLaoDong
                      .soNguoiBiTNLĐ as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Trogn đó, số người chết vì TNLD</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.thongTinTaiNanLaoDong
                      .soNguoiChetViTNLĐ as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  - Tổng chi phí cho tai nạn lao động (cấp cứu, Điều trị trả
                  tiền lương trong ngày nghỉ,bồi thường, trợ cấp...)
                </TableCell>
                <TableCell>Triệu động</TableCell>
                <TableCell>
                  {
                    data.thongTinTaiNanLaoDong
                      .tongChiPhiChoTNLĐ as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>- Số ngày công vì TNLD</TableCell>
                <TableCell>Ngày</TableCell>
                <TableCell>
                  {
                    data.thongTinTaiNanLaoDong
                      .soNgayCongViTNLĐ as unknown as string
                  }
                </TableCell>
              </TableRow>

              {/* 3. Bệnh nghề nghiệp */}
              <TableRow>
                <TableCell rowSpan={6}>3</TableCell>
                <TableCell>Bệnh nghề nghiệp</TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  Tổng số người bị bệnh nghề nghiệp cộng dồn tại thời Điểm báo
                  cáo
                </TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.benhNgheNghiep
                      .tongSoNguoiBNNToiThoiDiemBC as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  Trong đó, số người mắc mới bệnh nghề nghiệp
                </TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.benhNgheNghiep.soNguoiMacMoiBNN as unknown as string}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>- Số ngày công nghỉ vì bệnh nghề nghiệp </TableCell>
                <TableCell>Ngày</TableCell>
                <TableCell>
                  {
                    data.benhNgheNghiep
                      .soNgayCongNghiPhepVeBNN as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  - Số người phải nghỉ trước tuổi hưu vì bệnh nghề nghiệp
                </TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.benhNgheNghiep
                      .soNguoiPhaiNghiTruocTuoiHuuBNN as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  - Tổng chi phí cho người bị bệnh nghề nghiệp phát sinh trong
                  năm (Các Khoản chi không tính trong kế hoạch an toàn - vệ sinh
                  lao động như: Điều trị, trả tiền lương trong ngày nghỉ, bồi
                  thường, trợ cấp ...){" "}
                </TableCell>
                <TableCell>Triệu đồng </TableCell>
                <TableCell>
                  {
                    data.benhNgheNghiep
                      .tongChiPhiBNNPhatSinhTrongNam as unknown as string
                  }
                </TableCell>
              </TableRow>

              {/* 4. Kết quả phân loại sức khỏe */}
              <TableRow>
                <TableCell rowSpan={6}>4</TableCell>
                <TableCell>
                  Kết quả phân loại sức khỏe của người lao động{" "}
                </TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Loại I </TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.ketQuaPhanLoaiSucKhoe.loaiI as unknown as string}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Loại II</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.ketQuaPhanLoaiSucKhoe.loaiII as unknown as string}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>+ Loại III</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.ketQuaPhanLoaiSucKhoe.loaiIII as unknown as string}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>+ Loại IV</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.ketQuaPhanLoaiSucKhoe.loaiIV as unknown as string}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>+ Loại V</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.ketQuaPhanLoaiSucKhoe.loaiV as unknown as string}
                </TableCell>
              </TableRow>

              {/* 5. Huấn luyện ATVSLĐ */}
              <TableRow>
                <TableCell rowSpan={10}>5</TableCell>
                <TableCell>Huấn luyện về an toàn - vệ sinh lao động </TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  a) Tổng số người nhóm 1 được huấn luyện/ tổng số người nhóm 1
                  hiện có{" "}
                </TableCell>
                <TableCell>Người/Người</TableCell>
                <TableCell>
                  {typeof data?.huanLuyenVeVeSinhAnToanLaoDong?.nhom1 ===
                  "string"
                    ? data.huanLuyenVeVeSinhAnToanLaoDong.nhom1
                    : `${
                        data.huanLuyenVeVeSinhAnToanLaoDong.nhom1?.numerator ||
                        0
                      }/${
                        data.huanLuyenVeVeSinhAnToanLaoDong.nhom1
                          ?.denominator || 0
                      }`}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  b) Tổng số người nhóm 2 được huấn luyện/ tổng số người nhóm 2
                  hiện có{" "}
                </TableCell>
                <TableCell>Người/Người</TableCell>
                <TableCell>
                  {typeof data?.huanLuyenVeVeSinhAnToanLaoDong?.nhom2 ===
                  "string"
                    ? data.huanLuyenVeVeSinhAnToanLaoDong.nhom2
                    : `${
                        data.huanLuyenVeVeSinhAnToanLaoDong.nhom2?.numerator ||
                        0
                      }/${
                        data.huanLuyenVeVeSinhAnToanLaoDong.nhom2
                          ?.denominator || 0
                      }`}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  c) Tổng số người nhóm 3 được huấn luyện/ tổng số người nhóm 3
                  hiện có{" "}
                </TableCell>
                <TableCell>Người/Người</TableCell>
                <TableCell>
                  {/* {
                    data.huanLuyenVeVeSinhAnToanLaoDong
                      .nhom3 as unknown as string
                  } */}
                  {typeof data?.huanLuyenVeVeSinhAnToanLaoDong?.nhom3 ===
                  "string"
                    ? data.huanLuyenVeVeSinhAnToanLaoDong.nhom3
                    : `${
                        data.huanLuyenVeVeSinhAnToanLaoDong.nhom3?.numerator ||
                        0
                      }/${
                        data.huanLuyenVeVeSinhAnToanLaoDong.nhom3
                          ?.denominator || 0
                      }`}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>Trong đó: - Tự huấn luyện </TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.huanLuyenVeVeSinhAnToanLaoDong
                      .tuHuanLuyen as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  - Thuê tổ chức cung cấp dịch vụ huấn luyện
                </TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.huanLuyenVeVeSinhAnToanLaoDong
                      .thueToChucCungCapDichVuHuanLuyen
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  d) Tổng số người nhóm 4 được huấn luyện/ tổng số người nhóm 4
                  hiện có{" "}
                </TableCell>
                <TableCell>Người/Người</TableCell>
                <TableCell>
                  {/* {data.huanLuyenVeVeSinhAnToanLaoDong.nhom4} */}
                  {typeof data?.huanLuyenVeVeSinhAnToanLaoDong?.nhom4 ===
                  "string"
                    ? data.huanLuyenVeVeSinhAnToanLaoDong.nhom4
                    : `${
                        data.huanLuyenVeVeSinhAnToanLaoDong.nhom4?.numerator ||
                        0
                      }/${
                        data.huanLuyenVeVeSinhAnToanLaoDong.nhom4
                          ?.denominator || 0
                      }`}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  đ) Tổng số người nhóm 5 được huấn luyện/ tổng số người nhóm 5
                  hiện có{" "}
                </TableCell>
                <TableCell>Người/Người</TableCell>
                <TableCell>
                  {/* {data.huanLuyenVeVeSinhAnToanLaoDong.nhom5} */}
                  {typeof data?.huanLuyenVeVeSinhAnToanLaoDong?.nhom5 ===
                  "string"
                    ? data.huanLuyenVeVeSinhAnToanLaoDong.nhom5
                    : `${
                        data.huanLuyenVeVeSinhAnToanLaoDong.nhom5?.numerator ||
                        0
                      }/${
                        data.huanLuyenVeVeSinhAnToanLaoDong.nhom5
                          ?.denominator || 0
                      }`}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  e) Tổng số người nhóm 6 được huấn luyện/tổng số người nhóm 6
                  hiện có{" "}
                </TableCell>
                <TableCell>Người/Người</TableCell>
                <TableCell>
                  {typeof data?.huanLuyenVeVeSinhAnToanLaoDong?.nhom6 ===
                  "string"
                    ? data.huanLuyenVeVeSinhAnToanLaoDong.nhom6
                    : `${
                        data.huanLuyenVeVeSinhAnToanLaoDong.nhom6?.numerator ||
                        0
                      }/${
                        data.huanLuyenVeVeSinhAnToanLaoDong.nhom6
                          ?.denominator || 0
                      }`}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>g) Tổng chi phí huấn luyện </TableCell>
                <TableCell>Triệu đồng</TableCell>
                <TableCell>
                  {
                    data.huanLuyenVeVeSinhAnToanLaoDong
                      .tongChiPhiHuanLuyen as unknown as string
                  }
                </TableCell>
              </TableRow>

              {/* 6. Máy thiết bị vật tư nghiêm ngặt ATVSLĐ */}
              <TableRow>
                <TableCell rowSpan={7}>6</TableCell>
                <TableCell>
                  Máy, thiết bị, vật tư có yêu cầu nghiêm ngặt về an toàn, vệ
                  sinh lao động{" "}
                </TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>
              <TableRow>
                <TableCell>- Tổng số </TableCell>
                <TableCell>Cái</TableCell>
                <TableCell>
                  {
                    data.mayThietBiVatTuNghiemNgatATVSLD
                      .tongSo as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  - Trong đó: + Máy, thiết bị, vật tư có yêu cầu nghiêm ngặt về
                  AT-VSLĐ đang được sử dụng
                </TableCell>
                <TableCell>Cái</TableCell>
                <TableCell>
                  {
                    data.mayThietBiVatTuNghiemNgatATVSLD
                      .mayCoYeuCauNghiemNgatDangSuDung as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>+ Số đã được kiểm định </TableCell>
                <TableCell>Cái</TableCell>
                <TableCell>
                  {
                    data.mayThietBiVatTuNghiemNgatATVSLD
                      .soDaDuocKiemDinh as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>+ Số chưa được kiểm định </TableCell>
                <TableCell>Cái</TableCell>
                <TableCell>
                  {
                    data.mayThietBiVatTuNghiemNgatATVSLD
                      .soChuaDuocKiemDinh as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>+ Số đã được khai báo </TableCell>
                <TableCell>Cái</TableCell>
                <TableCell>
                  {
                    data.mayThietBiVatTuNghiemNgatATVSLD
                      .soDaDuocKhaiBao as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>+ Số chưa được khai báo </TableCell>
                <TableCell>Cái</TableCell>
                <TableCell>
                  {
                    data.mayThietBiVatTuNghiemNgatATVSLD
                      .soChuaDuocKhaiBao as unknown as string
                  }
                </TableCell>
              </TableRow>

              {/* 7. Thời gian làm việc và nghỉ ngơi */}
              <TableRow>
                <TableCell rowSpan={4}>7</TableCell>
                <TableCell>Thời giờ làm việc, thời giờ nghỉ ngơi </TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>
              <TableRow>
                <TableCell>- Tổng số người làm thêm trong năm </TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.thoiGianLamViecThoiGianNghiNgoi
                      .tongSoNguoiLamThemTrongNam as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>- Tổng số giờ làm thêm trong năm </TableCell>
                <TableCell>Giờ</TableCell>
                <TableCell>
                  {
                    data.thoiGianLamViecThoiGianNghiNgoi
                      .tongSoGioLamThemTrongNam as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>- Số giờ làm thêm cao nhất trong 01 tháng</TableCell>
                <TableCell>Giờ</TableCell>
                <TableCell>
                  {
                    data.thoiGianLamViecThoiGianNghiNgoi
                      .soGioLamThemCaoNhatTrong1Thang as unknown as string
                  }
                </TableCell>
              </TableRow>

              {/* 8. Bồi dưỡng chống độc hại bằng hiện vật */}
              <TableRow>
                <TableCell rowSpan={3}>8</TableCell>
                <TableCell>Bồi dưỡng chống độc hại bằng hiện vật </TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>
              <TableRow>
                <TableCell>- Tổng số người </TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.boiDuongChongDocHaiBangHienVat
                      .tongSoNguoi as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  - Tổng chi phí (Chi phí này nằm trong Chi phí chăm sóc sức
                  khỏe nêu tại Điểm 10){" "}
                </TableCell>
                <TableCell>Triệu đồng </TableCell>
                <TableCell>
                  {
                    data.boiDuongChongDocHaiBangHienVat
                      .tongChiPhiQuyDinhTaiDiem10 as unknown as string
                  }
                </TableCell>
              </TableRow>

              {/* 9. Quan trắc môi trường */}
              <TableRow>
                <TableCell rowSpan={15}>9</TableCell>
                <TableCell>Tình hình quan trắc môi trường lao động </TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>
              <TableRow>
                <TableCell>- Số mẫu quan trắc môi trường lao động </TableCell>
                <TableCell>Mẫu</TableCell>
                <TableCell>
                  {
                    data.tinhHinhQuanTracMoiTruong
                      .soMauQuanTracMoiTruongLaoDong as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>- Số mẫu không đạt tiêu chuẩn </TableCell>
                <TableCell>Mẫu</TableCell>
                <TableCell>
                  {
                    data.tinhHinhQuanTracMoiTruong
                      .soMauKhongDatTieuChuan as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  - Số mẫu không đạt tiêu chuẩn cho phép/Tổng số mẫu đo{" "}
                </TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Nhiệt độ </TableCell>
                <TableCell rowSpan={11}>Mẫu/Mẫu</TableCell>
                <TableCell>
                  {/* {`${data.tinhHinhQuanTracMoiTruong.mauNhietDoKhongDat}`} */}
                  {typeof data?.tinhHinhQuanTracMoiTruong
                    ?.mauNhietDoKhongDat === "string"
                    ? data.tinhHinhQuanTracMoiTruong.mauNhietDoKhongDat
                    : `${
                        data.tinhHinhQuanTracMoiTruong.mauNhietDoKhongDat
                          ?.numerator || 0
                      }/${
                        data.tinhHinhQuanTracMoiTruong.mauNhietDoKhongDat
                          ?.denominator || 0
                      }`}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Độ ẩm </TableCell>

                <TableCell>
                  {/* {`${data.tinhHinhQuanTracMoiTruong.mauDoAmKhongDat}`} */}
                  {typeof data?.tinhHinhQuanTracMoiTruong?.mauDoAmKhongDat ===
                  "string"
                    ? data.tinhHinhQuanTracMoiTruong.mauDoAmKhongDat
                    : `${
                        data.tinhHinhQuanTracMoiTruong.mauDoAmKhongDat
                          ?.numerator || 0
                      }/${
                        data.tinhHinhQuanTracMoiTruong.mauDoAmKhongDat
                          ?.denominator || 0
                      }`}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Tốc độ gió </TableCell>

                <TableCell>
                  {/* {`${data.tinhHinhQuanTracMoiTruong.mauTocDoGioKhongDat}`} */}
                  {typeof data?.tinhHinhQuanTracMoiTruong
                    ?.mauTocDoGioKhongDat === "string"
                    ? data.tinhHinhQuanTracMoiTruong.mauTocDoGioKhongDat
                    : `${
                        data.tinhHinhQuanTracMoiTruong.mauTocDoGioKhongDat
                          ?.numerator || 0
                      }/${
                        data.tinhHinhQuanTracMoiTruong.mauTocDoGioKhongDat
                          ?.denominator || 0
                      }
                      `}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Ánh sáng </TableCell>

                <TableCell>
                  {/* {`${data.tinhHinhQuanTracMoiTruong.mauAnhSangKhongDat}`} */}
                  {typeof data?.tinhHinhQuanTracMoiTruong
                    ?.mauAnhSangKhongDat === "string"
                    ? data.tinhHinhQuanTracMoiTruong.mauAnhSangKhongDat
                    : `${
                        data.tinhHinhQuanTracMoiTruong.mauAnhSangKhongDat
                          ?.numerator || 0
                      }/${
                        data.tinhHinhQuanTracMoiTruong.mauAnhSangKhongDat
                          ?.denominator || 0
                      }
                      `}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Ồn </TableCell>

                <TableCell>
                  {/* {`${data.tinhHinhQuanTracMoiTruong.mauAnhSangKhongDat}`} */}
                  {typeof data?.tinhHinhQuanTracMoiTruong
                    ?.mauTiengOnKhongDat === "string"
                    ? data.tinhHinhQuanTracMoiTruong.mauTiengOnKhongDat
                    : `${
                        data.tinhHinhQuanTracMoiTruong.mauTiengOnKhongDat
                          ?.numerator || 0
                      }/${
                        data.tinhHinhQuanTracMoiTruong.mauTiengOnKhongDat
                          ?.denominator || 0
                      }
                      `}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>+ Bụi </TableCell>
                <TableCell>
                  {/* {`${data.tinhHinhQuanTracMoiTruong.mauBuiKhongDat}`} */}
                  {typeof data?.tinhHinhQuanTracMoiTruong?.mauBuiKhongDat ===
                  "string"
                    ? data.tinhHinhQuanTracMoiTruong.mauBuiKhongDat
                    : `${
                        data.tinhHinhQuanTracMoiTruong.mauBuiKhongDat
                          ?.numerator || 0
                      }/${
                        data.tinhHinhQuanTracMoiTruong.mauBuiKhongDat
                          ?.denominator || 0
                      }
                      `}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>+ Rung </TableCell>
                <TableCell>
                  {/* {`${data.tinhHinhQuanTracMoiTruong.mauRungKhongDat}`} */}
                  {typeof data?.tinhHinhQuanTracMoiTruong?.mauRungKhongDat ===
                  "string"
                    ? data.tinhHinhQuanTracMoiTruong.mauRungKhongDat
                    : `${
                        data.tinhHinhQuanTracMoiTruong.mauRungKhongDat
                          ?.numerator || 0
                      }/${
                        data.tinhHinhQuanTracMoiTruong.mauRungKhongDat
                          ?.denominator || 0
                      }
                      `}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>+ Hơi khí độc </TableCell>

                <TableCell>
                  {/* {`${data.tinhHinhQuanTracMoiTruong.mauKhiDocKhongDat}`} */}
                  {typeof data?.tinhHinhQuanTracMoiTruong?.mauKhiDocKhongDat ===
                  "string"
                    ? data.tinhHinhQuanTracMoiTruong.mauKhiDocKhongDat
                    : `${
                        data.tinhHinhQuanTracMoiTruong.mauKhiDocKhongDat
                          ?.numerator || 0
                      }/${
                        data.tinhHinhQuanTracMoiTruong.mauKhiDocKhongDat
                          ?.denominator || 0
                      }
                      `}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Phóng xạ</TableCell>

                <TableCell>
                  {/* {`${data.tinhHinhQuanTracMoiTruong.mauPhongXaKhongDat}`} */}
                  {typeof data?.tinhHinhQuanTracMoiTruong
                    ?.mauPhongXaKhongDat === "string"
                    ? data.tinhHinhQuanTracMoiTruong.mauPhongXaKhongDat
                    : `${
                        data.tinhHinhQuanTracMoiTruong.mauPhongXaKhongDat
                          ?.numerator || 0
                      }/${
                        data.tinhHinhQuanTracMoiTruong.mauPhongXaKhongDat
                          ?.denominator || 0
                      }
                      `}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Điện từ trường </TableCell>

                <TableCell>
                  {/* {`${data.tinhHinhQuanTracMoiTruong.mauDienTuTruongKhongDat}`} */}
                  {typeof data?.tinhHinhQuanTracMoiTruong
                    ?.mauDienTuTruongKhongDat === "string"
                    ? data.tinhHinhQuanTracMoiTruong.mauDienTuTruongKhongDat
                    : `${
                        data.tinhHinhQuanTracMoiTruong.mauDienTuTruongKhongDat
                          ?.numerator || 0
                      }/${
                        data.tinhHinhQuanTracMoiTruong.mauDienTuTruongKhongDat
                          ?.denominator || 0
                      }
                      `}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>+ Khác</TableCell>
                <TableCell>
                  {/* {`${data.tinhHinhQuanTracMoiTruong.mauKhacKhongDat}`} */}
                  {typeof data?.tinhHinhQuanTracMoiTruong?.mauKhacKhongDat ===
                  "string"
                    ? data.tinhHinhQuanTracMoiTruong.mauKhacKhongDat
                    : `${
                        data.tinhHinhQuanTracMoiTruong.mauKhacKhongDat
                          ?.numerator || 0
                      }/${
                        data.tinhHinhQuanTracMoiTruong.mauKhacKhongDat
                          ?.denominator || 0
                      }
                      `}
                </TableCell>
              </TableRow>

              {/* 10. Chi phí thực hiện kế hoạch ATVSLĐ */}
              <TableRow>
                <TableCell rowSpan={8}>10</TableCell>
                <TableCell>
                  Chi phí thực hiện kế hoạch an toàn, vệ sinh lao động{" "}
                </TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>
              <TableRow>
                <TableCell>- Các biện pháp kỹ thuật an toàn </TableCell>
                <TableCell>Triệu đồng</TableCell>
                <TableCell>
                  {
                    data.chiPhiThucHienKeHoachATVSLD
                      .cacBienPhapKyThuatAnToan as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>- Các biện pháp kỹ thuật vệ sinh </TableCell>
                <TableCell>Triệu đồng</TableCell>
                <TableCell>
                  {
                    data.chiPhiThucHienKeHoachATVSLD
                      .cacBienPhapKyThuatVeSinh as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>- Trang bị phương tiện bảo vệ cá nhân </TableCell>
                <TableCell>Triệu đồng</TableCell>
                <TableCell>
                  {
                    data.chiPhiThucHienKeHoachATVSLD
                      .trangBiPhuongTienBaoVeCaNhan as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>- Chăm sóc sức khỏe người lao động </TableCell>
                <TableCell>Triệu đồng</TableCell>
                <TableCell>
                  {
                    data.chiPhiThucHienKeHoachATVSLD
                      .chamSocSucKhoeNguoiLaoDong as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>- Tuyên truyền, huấn luyện </TableCell>
                <TableCell>Triệu đồng</TableCell>
                <TableCell>
                  {
                    data.chiPhiThucHienKeHoachATVSLD
                      .tuyenTruyenHuanLuyen as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  - Đánh giá nguy cơ rủi ro về an toàn, vệ sinh lao động{" "}
                </TableCell>
                <TableCell>Triệu đồng</TableCell>
                <TableCell>
                  {
                    data.chiPhiThucHienKeHoachATVSLD
                      .danhGiaNguyCoRuiRoVeATVSLD as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>- Chi khác</TableCell>
                <TableCell>Triệu đồng</TableCell>
                <TableCell>
                  {
                    data.chiPhiThucHienKeHoachATVSLD
                      .chiKhac as unknown as string
                  }
                </TableCell>
              </TableRow>

              {/* 11. Tổ chức cung cấp dịch vụ */}
              <TableRow>
                <TableCell rowSpan={2}>11</TableCell>
                <TableCell>
                  Tổ chức cung cấp dịch vụ: <br></br>a) Dịch vụ về an toàn, vệ
                  sinh lao động được thuê theo quy định tại Khoản 5 Điều 72 Luật
                  an toàn, vệ sinh lao động (nếu thuê){" "}
                </TableCell>
                <TableCell>Tên tổ chức </TableCell>
                <TableCell>
                  {
                    data.toChucCungCapDichVu
                      .tenToChucDichVuATVSLDDuocThue as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  b) Dịch vụ về y tế được thuê theo quy định tại Khoản 5 Điều 73
                  Luật an toàn, vệ sinh lao động (nếu thuê){" "}
                </TableCell>
                <TableCell>Tên tổ chức </TableCell>
                <TableCell>
                  {
                    data.toChucCungCapDichVu
                      .tenToChucDichVuYTeDuocThue as unknown as string
                  }
                </TableCell>
              </TableRow>

              {/* 12. Thời điểm đánh giá định kỳ nguy cơ rủi ro */}
              <TableRow>
                <TableCell>12</TableCell>
                <TableCell>
                  Thời Điểm tổ chức tiến hành đánh giá định kỳ nguy cơ rủi ro về
                  an toàn, vệ sinh lao động{" "}
                </TableCell>
                <TableCell>Tháng, năm </TableCell>
                <TableCell sx={{ textAlign: "center", fontSize: "13px" }}>
                  {data?.thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD
                    ? (() => {
                        const date = new Date(
                          data.thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD
                        );
                        const month = date.getMonth() + 1;
                        const year = date.getFullYear();
                        return ` ${month
                          .toString()
                          .padStart(2, "0")},  ${year}`;
                      })()
                    : "--"}
                </TableCell>
              </TableRow>

              {/* 13. */}
              <TableRow>
                <TableCell rowSpan={3}>13</TableCell>
                <TableCell>
                  Đánh giá hiệu quả các biện pháp phòng chống các yếu tố nguy
                  hiểm, yếu tố có hại theo quy định tại Điều 7 Nghị định
                  39/2016/NĐ-CP
                </TableCell>
                <TableCell></TableCell>
                <TableCell></TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  Nếu có đánh giá thì: <br></br>
                  a) Số lượng các yếu tố nguy hiểm, yếu tố có hai đã được nhận
                  diện trong kỳ đánh giá
                </TableCell>
                <TableCell>Yếu tố</TableCell>
                <TableCell></TableCell>
              </TableRow>

              <TableRow>
                <TableCell>
                  b) Số lượng các yếu tố nguy hiểm, yếu tố có hại đã được cải
                  thiện trong năm
                </TableCell>
                <TableCell>Yếu tố</TableCell>
                <TableCell></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        <TableContainer component={Paper} sx={{ mt: 4, mb: 4 }}>
          <Table
            size="small"
            sx={{
              "& td, & th": {
                border: "1px solid #000",
              },
            }}
          >
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>
                  <b>B</b>
                </TableCell>
                <TableCell sx={{ fontWeight: "bold" }} colSpan={5}>
                  <b>
                    Kết quả đánh giá lần đầu nguy cơ rủi ro về an toàn, vệ sinh
                    lao động khi bắt đầu hoạt động sản xuất, kinh doanh
                    <sup>5</sup> (nếu có)
                  </b>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              <TableRow>
                <TableCell>TT</TableCell>
                <TableCell>
                  Các yếu tố nguy hiểm, yếu tố có hại đã được nhận diện
                </TableCell>
                <TableCell>Mức độ nghiêm trọng</TableCell>
                <TableCell>
                  Biện pháp phòng chống các yếu tố nguy hiểm, yếu tố có hại
                </TableCell>
                <TableCell>
                  Người/bộ phận thực hiện các biện pháp phòng, chống các yếu tố
                  nguy hiểm, yếu tố có hại
                </TableCell>
                <TableCell>
                  Thời giạn thực hiện các biện pháp phòng, chống các yếu tố nguy
                  hiểm, yếu tố có hại
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            mt: 6,
            px: 2,
            mb: 6,
          }}
        >
          {/* Bên trái */}
          <Box sx={{ whiteSpace: "pre-line", fontStyle: "italic" }}>
            <b>
              <i>Nơi nhận:</i>
            </b>
            {"\n"}- Như trên;{"\n"}- Lưu: VT
          </Box>

          {/* Bên phải */}
          <Box sx={{ textAlign: "center", whiteSpace: "pre-line" }}>
            Thành phố Hồ Chí Minh, ngày {new Date().getDate()} tháng{" "}
            {new Date().getMonth() + 1} năm {new Date().getFullYear()}
            {"\n"}
            <b>Thủ trưởng đơn vị</b>
            {"\n"}
            <i>(Ký tên, đóng dấu)</i>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};
