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
  // console.log(data);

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
                <TableCell rowSpan={9}>1</TableCell>
                <TableCell>1.1 Tổng số lao động</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.thongTinLaoDong.tongSoLaoDong as unknown as string}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>1.2 Người làm công tác ATVSLĐ</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.thongTinLaoDong
                      .nguoiLamCongTacATVSLD as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>1.3 Người làm công tác y tế</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.thongTinLaoDong.nguoiLamCongTacYTe as unknown as string}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>1.4 Lao động nữ</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.thongTinLaoDong.laoDongNu as unknown as string}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>1.5 Lao động làm việc điều kiện độc hại</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.thongTinLaoDong
                      .laoDongLamViecDieuKienDocHai as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>1.6 Lao động là người chưa vị thành niên</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.thongTinLaoDong
                      .laoDongChuaThanhNien as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>1.7 Lao động dưới 15 tuổi</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.thongTinLaoDong.laoDongDuoi15Tuoi as unknown as string}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>1.8 Lao động khuyết tật</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.thongTinLaoDong
                      .laoDongNguoiKhuyetTat as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>1.9 Lao động cao tuổi</TableCell>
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
                <TableCell rowSpan={6}>2</TableCell>
                <TableCell>2.1 Tổng số vụ tai nạn lao động</TableCell>
                <TableCell>Vụ</TableCell>
                <TableCell>
                  {data.thongTinTaiNanLaoDong.tongSoVuTNLĐ as unknown as string}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>2.2 Số vụ có người chết</TableCell>
                <TableCell>Vụ</TableCell>
                <TableCell>
                  {
                    data.thongTinTaiNanLaoDong
                      .soVuCoNguoiBiTNLĐ as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>2.3 Số người bị TNLD</TableCell>
                <TableCell>Vụ</TableCell>
                <TableCell>
                  {
                    data.thongTinTaiNanLaoDong
                      .soNguoiBiTNLĐ as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>2.4 Số người chết vì TNLD</TableCell>
                <TableCell>Vụ</TableCell>
                <TableCell>
                  {
                    data.thongTinTaiNanLaoDong
                      .soNguoiChetViTNLĐ as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>2.5 Tổng chi phí TNLD</TableCell>
                <TableCell>Vụ</TableCell>
                <TableCell>
                  {
                    data.thongTinTaiNanLaoDong
                      .tongChiPhiChoTNLĐ as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>2.6 Số ngày công vì TNLD</TableCell>
                <TableCell>Vụ</TableCell>
                <TableCell>
                  {
                    data.thongTinTaiNanLaoDong
                      .soNgayCongViTNLĐ as unknown as string
                  }
                </TableCell>
              </TableRow>

              {/* 3. Bệnh nghề nghiệp */}
              <TableRow>
                <TableCell rowSpan={5}>3</TableCell>
                <TableCell>3.1 Tổng số người BNN tới thời điểm BC</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.benhNgheNghiep
                      .tongSoNguoiBNNToiThoiDiemBC as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>3.2 Số người mắc mới BNN</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.benhNgheNghiep.soNguoiMacMoiBNN as unknown as string}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>3.3 Số ngày nghỉ phép vì BNN</TableCell>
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
                  3.4 Số người phải nghỉ trước tổi hưu vì BNN
                </TableCell>
                <TableCell>Ngày</TableCell>
                <TableCell>
                  {
                    data.benhNgheNghiep
                      .soNguoiPhaiNghiTruocTuoiHuuBNN as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>3.5 Số ngày nghỉ phép vì BNN</TableCell>
                <TableCell>Ngày</TableCell>
                <TableCell>
                  {
                    data.benhNgheNghiep
                      .tongChiPhiBNNPhatSinhTrongNam as unknown as string
                  }
                </TableCell>
              </TableRow>

              {/* 4. Kết quả phân loại sức khỏe */}
              <TableRow>
                <TableCell rowSpan={5}>4</TableCell>
                <TableCell>4.1 Sức khỏe loại I</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.ketQuaPhanLoaiSucKhoe.loaiI as unknown as string}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>4.2 Sức khỏe loại II</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.ketQuaPhanLoaiSucKhoe.loaiII as unknown as string}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>4.3 Sức khỏe loại III</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.ketQuaPhanLoaiSucKhoe.loaiIII as unknown as string}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>4.4 Sức khỏe loại IV</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.ketQuaPhanLoaiSucKhoe.loaiIV as unknown as string}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>4.5 Sức khỏe loại V</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {data.ketQuaPhanLoaiSucKhoe.loaiV as unknown as string}
                </TableCell>
              </TableRow>

              {/* 5. Huấn luyện ATVSLĐ */}
              <TableRow>
                <TableCell rowSpan={9}>5</TableCell>
                <TableCell>5.1 Nhóm 1: SL huấn luyện/SL hiện có</TableCell>
                <TableCell>Người/Người</TableCell>
                <TableCell>
                  {
                    data.huanLuyenVeVeSinhAnToanLaoDong
                      .nhom1 as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>5.2 Nhóm 2: SL huấn luyện/SL hiện có</TableCell>
                <TableCell>Người/Người</TableCell>
                <TableCell>
                  {
                    data.huanLuyenVeVeSinhAnToanLaoDong
                      .nhom2 as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>5.3 Nhóm 3: SL huấn luyện/SL hiện có</TableCell>
                <TableCell>Người/Người</TableCell>
                <TableCell>
                  {
                    data.huanLuyenVeVeSinhAnToanLaoDong
                      .nhom3 as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>5.4 Tự huấn luyện</TableCell>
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
                  5.5 Thuê tổ chức cung cấp dịch vụ huấn luyện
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
                <TableCell>5.6 Nhóm 4: SL huấn luyện/SL hiện có</TableCell>
                <TableCell>Người/Người</TableCell>
                <TableCell>
                  {data.huanLuyenVeVeSinhAnToanLaoDong.nhom4}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>5.7 Nhóm 5: SL huấn luyện/SL hiện có</TableCell>
                <TableCell>Người/Người</TableCell>
                <TableCell>
                  {data.huanLuyenVeVeSinhAnToanLaoDong.nhom5}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>5.8 Nhóm 6: SL huấn luyện/SL hiện có</TableCell>
                <TableCell>Người/Người</TableCell>
                <TableCell>
                  {data.huanLuyenVeVeSinhAnToanLaoDong.nhom6}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>5.9 Tổng chi phí huấn luyện</TableCell>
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
                <TableCell rowSpan={6}>6</TableCell>
                <TableCell>6.1 Tổng số</TableCell>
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
                  6.2 Máy có yêu cầu nghiêm ngặt ATVSLĐ đang sử dụng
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
                <TableCell>6.3 Số đã được kiểm định</TableCell>
                <TableCell>Cái</TableCell>
                <TableCell>
                  {
                    data.mayThietBiVatTuNghiemNgatATVSLD
                      .soDaDuocKiemDinh as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>6.4 Số chưa được kiểm định</TableCell>
                <TableCell>Cái</TableCell>
                <TableCell>
                  {
                    data.mayThietBiVatTuNghiemNgatATVSLD
                      .soChuaDuocKiemDinh as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>6.5 Số đã được khai báo</TableCell>
                <TableCell>Cái</TableCell>
                <TableCell>
                  {
                    data.mayThietBiVatTuNghiemNgatATVSLD
                      .soDaDuocKhaiBao as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>6.6 Số chưa được khai báo</TableCell>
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
                <TableCell rowSpan={3}>7</TableCell>
                <TableCell>7.1 Tổng số người làm thêm trong năm</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.thoiGianLamViecThoiGianNghiNgoi
                      .tongSoNguoiLamThemTrongNam as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>7.2 Tổng số giờ làm thêm trong năm</TableCell>
                <TableCell>Giờ</TableCell>
                <TableCell>
                  {
                    data.thoiGianLamViecThoiGianNghiNgoi
                      .tongSoGioLamThemTrongNam as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  7.3 Số giờ làm thêm cao nhất trong 1 tháng
                </TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.thoiGianLamViecThoiGianNghiNgoi
                      .soGioLamThemCaoNhatTrong1Thang as unknown as string
                  }
                </TableCell>
              </TableRow>

              {/* 8. Bồi dưỡng chống độc hại bằng hiện vật */}
              <TableRow>
                <TableCell rowSpan={2}>8</TableCell>
                <TableCell>8.1 Tổng số người</TableCell>
                <TableCell>Người</TableCell>
                <TableCell>
                  {
                    data.boiDuongChongDocHaiBangHienVat
                      .tongSoNguoi as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>8.2 Tổng chi phí qui định tại điểm 10</TableCell>
                <TableCell>Đồng</TableCell>
                <TableCell>
                  {
                    data.boiDuongChongDocHaiBangHienVat
                      .tongChiPhiQuyDinhTaiDiem10 as unknown as string
                  }
                </TableCell>
              </TableRow>

              {/* 9. Quan trắc môi trường */}
              <TableRow>
                <TableCell rowSpan={13}>9</TableCell>
                <TableCell>9.1 Số mẫu quan trắc môi trường lao động</TableCell>
                <TableCell>Mẫu</TableCell>
                <TableCell>
                  {
                    data.tinhHinhQuanTracMoiTruong
                      .soMauQuanTracMoiTruongLaoDong as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>9.2 Số mẫu không đạt tiêu chuẫn</TableCell>
                <TableCell>Mẫu</TableCell>
                <TableCell>
                  {
                    data.tinhHinhQuanTracMoiTruong
                      .soMauKhongDatTieuChuan as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>9.3 Mẫu nhiệt độ không đạt</TableCell>
                <TableCell>Mẫu/Mẫu</TableCell>
                <TableCell>
                  {data.tinhHinhQuanTracMoiTruong.mauNhietDoKhongDat.numerator /
                    data.tinhHinhQuanTracMoiTruong.mauNhietDoKhongDat
                      .denominator}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>9.4 Mẫu độ ẩm không đạt</TableCell>
                <TableCell>Mẫu/Mẫu</TableCell>
                <TableCell>
                  {
                    data.tinhHinhQuanTracMoiTruong
                      .mauDoAmKhongDat as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>9.5 Mẫu tốc độ gió không đạt</TableCell>
                <TableCell>Mẫu/Mẫu</TableCell>
                <TableCell>
                  {
                    data.tinhHinhQuanTracMoiTruong
                      .mauTocDoGioKhongDat as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>9.6 Mẫu ánh sáng không đạt</TableCell>
                <TableCell>Mẫu/Mẫu</TableCell>
                <TableCell>
                  {
                    data.tinhHinhQuanTracMoiTruong
                      .mauAnhSangKhongDat as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>9.7 Mẫu tiếng ồn không đạt</TableCell>
                <TableCell>Mẫu/Mẫu</TableCell>
                <TableCell>
                  {
                    data.tinhHinhQuanTracMoiTruong
                      .mauTiengOnKhongDat as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>9.8 Mẫu bụi không đạt</TableCell>
                <TableCell>Mẫu/Mẫu</TableCell>
                <TableCell>
                  {
                    data.tinhHinhQuanTracMoiTruong
                      .mauBuiKhongDat as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>9.9 Mẫu rung không đạt</TableCell>
                <TableCell>Mẫu/Mẫu</TableCell>
                <TableCell>
                  {
                    data.tinhHinhQuanTracMoiTruong
                      .mauRungKhongDat as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>9.10 Mẫu hơi khí độc không đạt</TableCell>
                <TableCell>Mẫu</TableCell>
                <TableCell>
                  {
                    data.tinhHinhQuanTracMoiTruong
                      .mauKhiDocKhongDat as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>9.11 Mẫu phóng xạ không đạt</TableCell>
                <TableCell>Mẫu</TableCell>
                <TableCell>
                  {
                    data.tinhHinhQuanTracMoiTruong
                      .mauPhongXaKhongDat as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>9.12 Mẫu điện từ trường không đạt</TableCell>
                <TableCell>Mẫu</TableCell>
                <TableCell>
                  {
                    data.tinhHinhQuanTracMoiTruong
                      .mauDienTuTruongKhongDat as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>9.13 Mẫu khác không đạt</TableCell>
                <TableCell>Mẫu</TableCell>
                <TableCell>
                  {
                    data.tinhHinhQuanTracMoiTruong
                      .mauKhacKhongDat as unknown as string
                  }
                </TableCell>
              </TableRow>

              {/* 10. Chi phí thực hiện kế hoạch ATVSLĐ */}
              <TableRow>
                <TableCell rowSpan={7}>10</TableCell>
                <TableCell>10.1 Các pháp kỹ thuật an toàn</TableCell>
                <TableCell>Triệu đồng</TableCell>
                <TableCell>
                  {
                    data.chiPhiThucHienKeHoachATVSLD
                      .cacBienPhapKyThuatAnToan as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>10.2 Biện pháp kỹ thuật vệ sinh</TableCell>
                <TableCell>Triệu đồng</TableCell>
                <TableCell>
                  {
                    data.chiPhiThucHienKeHoachATVSLD
                      .cacBienPhapKyThuatVeSinh as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>10.3 Trang bị phương tiện bảo vệ cá nhân</TableCell>
                <TableCell>Triệu đồng</TableCell>
                <TableCell>
                  {
                    data.chiPhiThucHienKeHoachATVSLD
                      .trangBiPhuongTienBaoVeCaNhan as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>10.4 Chăm sóc sức khỏe người lao động</TableCell>
                <TableCell>Triệu đồng</TableCell>
                <TableCell>
                  {
                    data.chiPhiThucHienKeHoachATVSLD
                      .chamSocSucKhoeNguoiLaoDong as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>10.5 Tuyên truyền huấn luyện</TableCell>
                <TableCell>Triệu đồng</TableCell>
                <TableCell>
                  {
                    data.chiPhiThucHienKeHoachATVSLD
                      .tuyenTruyenHuanLuyen as unknown as string
                  }
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell>10.6 Đánh giá nguy cơ rủi ro về ATVSLĐ</TableCell>
                <TableCell>Triệu đồng</TableCell>
                <TableCell>
                  {
                    data.chiPhiThucHienKeHoachATVSLD
                      .danhGiaNguyCoRuiRoVeATVSLD as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>10.7 Chi khác</TableCell>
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
                <TableCell>11.1 Tổ chức dịch vụ ATVSLĐ được thuê</TableCell>
                <TableCell>Tổ chức</TableCell>
                <TableCell>
                  {
                    data.toChucCungCapDichVu
                      .tenToChucDichVuATVSLDDuocThue as unknown as string
                  }
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>11.2 Tổ chức dịch vụ y tế được thuê</TableCell>
                <TableCell>Tổ chức</TableCell>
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
                <TableCell>12.1 Thời điểm đánh giá định kỳ</TableCell>
                <TableCell>Tháng/Năm</TableCell>
                <TableCell>
                  {
                    data.thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD
                      .thangNam as unknown as string
                  }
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
            Thành phố Hồ Chí Minh, ngày .... tháng .... năm 2025{"\n"}
            <b>Thủ trưởng đơn vị</b>
            {"\n"}
            <i>(Ký tên, đóng dấu)</i>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};
