import {
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import { useParams, useSearchParams } from "next/navigation";
import React, { useState, useEffect, useCallback } from "react";
import { IoMdClose } from "react-icons/io";
import { RiCheckDoubleFill } from "react-icons/ri";

import {
  ReportDetailModel,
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
} from "@libs/shared/core/models/mock/report/report-detail.model";

const closeIconWidth = 24;

const layoutSx = {
  display: "flex",
  flexDirection: "column",
  gap: "16px",
  mt: 2,
  width: "100%",
  height: "100%",
  overflow: "auto",
};

const layoutHeaderButtonSx = {
  display: "flex",
  justifyContent: "space-between",
  width: "100%",
  padding: "0 16px",
};

const buttonCancelSx = {
  width: 115,
  height: 40,
  fontWeight: 700,
  fontSize: "14px",
  lineHeight: "24px",
  border: "1px solid #919EAB",
  color: "#919EAB",
};

const buttonNextSx = {
  width: 115,
  height: 40,
  fontWeight: 700,
  fontSize: "14px",
  lineHeight: "24px",
  bgcolor: "var(--color-primary)",
  color: "white",
};

const styleMillionSx = {
  marginLeft: 5,
  color: "#919EAB",
  fontWeight: 400,
  fontSize: 12,
  lineHeight: "16px",
  whiteSpace: "nowrap",
};

interface Section {
  [key: string]: NumericOrStringField | string;
}

type SectionKey = keyof ReportDetailModel & keyof Section;

const ReportDetail = () => {
  const pageType = useParams();

  const [id, setId] = useState<string>();

  const [reportData, setReportData] = useState<ReportDetailModel>(
    new ReportDetailModel()
  );

  // const isView = pageType?.pageType === "view";
  // const isCreate = pageType?.pageType === "create";
  const isEdit = pageType?.pageType === "edit";

  const query = useSearchParams();

  useEffect(() => {
    const id = query.get("id");
    if (id) {
      setId(id);
    }
  }, [id]);

  // if (isView) return <div>view</div>;
  // if (isCreate) return <div>create</div>;
  // if (isEdit) return <div>edit</div>;

  // Generic handler for numeric/string fields within sections
  // const handleNumericFieldChange = useCallback(
  //   (sectionKey: SectionKey, fieldKey: string, value: string) => {
  //     setReportData((prevData: ReportDetailModel) => {

  //       const newData = { ...prevData };

  //       const section: Section = newData[sectionKey] as Section;

  //       if (section && section[fieldKey] instanceof NumericOrStringField) {
  //         (section[fieldKey] as NumericOrStringField).setValue(value);
  //       } else if (section && typeof section[fieldKey] === "string") {
  //         // Fallback for string fields that were mistakenly typed as NumericOrStringField earlier
  //         section[fieldKey] = value;
  //       }
  //       return new ReportDetailClass(newData); // Create a new class instance to trigger re-render
  //     });
  //   },
  //   []
  // );

  // // Generic handler for plain string fields within sections
  // const handleStringFieldChange = useCallback(
  //   (sectionKey: keyof ReportDetailClass, fieldKey: string, value: string) => {
  //     setReportData((prevData: ReportDetailClass) => {
  //       const newData = { ...prevData };
  //       const section: Section = newData[sectionKey];

  //       if (section) {
  //         section[fieldKey] = value;
  //       }
  //       return new ReportDetailClass(newData);
  //     });
  //   },
  //   []
  // );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const plainData = reportData.toPlainObject();
    console.log("Submitting data:", plainData);
    // Here you would typically send plainData to your API
    alert("Data submitted! Check console for plain object.");
  };

  return (
    <>
      <Box sx={layoutSx}>
        {/* Button top */}
        <Box sx={layoutHeaderButtonSx}>
          <Box></Box>

          <Box sx={{ display: "flex", gap: "8px" }}>
            <Button sx={buttonCancelSx}>Hủy bỏ</Button>
            <Button sx={buttonNextSx}>Tiếp tục</Button>
          </Box>
        </Box>

        {/* Info header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <Box sx={{ width: closeIconWidth }} />

          <Box sx={{ display: "flex", alignItems: "center" }}>
            {/* Step 1 */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  bgcolor: "var(--color-primary)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  mr: 1,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{ color: "white", fontWeight: "bold" }}
                >
                  {!isEdit ? <RiCheckDoubleFill /> : 1}
                </Typography>
              </Box>
              <Typography
                variant="body1"
                sx={{ color: "#333", whiteSpace: "nowrap" }}
              >
                Khai báo
              </Typography>
              <Box>
                <Divider
                  sx={{
                    width: "134px",
                    mx: 2,
                    borderColor: "#bdbdbd",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  orientation="horizontal"
                  variant="middle"
                  flexItem
                />
              </Box>
            </Box>

            {/* Step 2 */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  bgcolor: `${!isEdit ? "var(--color-primary)" : "#B0BEC5"}`, // Grey for inactive step
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  mr: 1,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{ color: "white", fontWeight: "bold" }}
                >
                  2
                </Typography>
              </Box>
              <Typography
                variant="body1"
                sx={{ color: "#777", whiteSpace: "nowrap" }}
              >
                Xem khai báo
              </Typography>
            </Box>
          </Box>

          {/* Close Icon on the far right */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              visibility: "hidden",
            }}
          >
            <IconButton
              sx={{
                color: "grey.700",
                "&:hover": {
                  color: "grey.900",
                },
              }}
            >
              <IoMdClose
                style={{ width: closeIconWidth, height: closeIconWidth }}
              />
            </IconButton>
          </Box>
        </Box>

        <Box p={3}>
          {/* 1. Thông tin lao động */}
          <Section title="1. Thông tin lao động">
            <Grid container spacing={2}>
              {[
                // "Tổng số lao động",
                // "Người làm công tác ATVSLĐ",
                // "Người làm công tác y tế",
                // "Lao động nữ",
                // "Lao động làm việc trong điều kiện độc hại",
                // "Lao động là người chưa thành niên",
                // "Lao động dưới 15 tuổi",
                // "Lao động người khuyết tật",
                // "Lao động người cao tuổi",
                { label: "Tổng số lao động", key: "tongSoLaoDong" },
                {
                  label: "Người làm công tác ATVSLĐ",
                  key: "nguoiLamCongTacATVSLD",
                },
                { label: "Người làm công tác y tế", key: "nguoiLamCongTacYTe" },
                { label: "Lao động nữ", key: "laoDongNu" },
                {
                  label: "Lao động làm việc trong điều kiện độc hại",
                  key: "laoDongLamViecDieuKienDocHai",
                },
                {
                  label: "Lao động là người chưa thành niên",
                  key: "laoDongChuaThanhNien",
                },
                { label: "Lao động dưới 15 tuổi", key: "laoDongDuoi15Tuoi" },
                {
                  label: "Lao động người khuyết tật",
                  key: "laoDongNguoiKhuyetTat",
                },
                {
                  label: "Lao động người cao tuổi",
                  key: "laoDongNguoiCaoTuoi",
                },
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField
                    fullWidth
                    label={label.label}
                    type="number"
                    value={
                      ThongTinLaoDong[
                        label.key as keyof typeof ThongTinLaoDong
                      ] as NumericOrStringField
                    }
                    // onChange={(e) =>
                    //   handleThongTinLaoDongChange(
                    //     "thongTinLaoDong",
                    //     label.key,
                    //     e.target.value
                    //   )
                    // }
                  />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 2. Thông tin tai nạn lao động */}
          <Section title="2. Thông tin tai nạn lao động">
            <Grid container spacing={2}>
              {[
                // "Tổng số vụ TNLĐ",
                // "Số vụ có người chết",
                // "Số người bị TNLĐ",
                // "Số người chết vì TNLĐ",
                // "Tổng chi phí cho TNLĐ",
                // "Số ngày công vì TNLĐ",
                { label: "Tổng số vụ TNLĐ", key: "tongSoVuTNLĐ" },
                { label: "Số vụ có người chết", key: "soVuCoNguoiBiTNLĐ" },
                { label: "Số người bị TNLĐ", key: "soNguoiBiTNLĐ" },
                { label: "Số người chết vì TNLĐ", key: "soNguoiChetViTNLĐ" },
                { label: "Tổng chi phí cho TNLĐ", key: "tongChiPhiChoTNLĐ" },
                { label: "Số ngày công vì TNLĐ", key: "soNgayCongViTNLĐ" },
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField
                    fullWidth
                    label={label.label}
                    type="number"
                    value={
                      ThongTinTaiNanLaoDong[
                        label.key as keyof typeof ThongTinTaiNanLaoDong
                      ] as NumericOrStringField
                    }
                    // onChange={(e) =>
                    //   handleThongTinTaiNanLaoDongChange(
                    //     "thongTinTaiNanLaoDong",
                    //     label.key,
                    //     e.target.value
                    //   )
                    // }
                  />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 3. Bệnh nghề nghiệp */}
          <Section title="3. Bệnh nghề nghiệp" hidden={true}>
            <Grid container spacing={2}>
              {[
                // "Tổng số người bị BNN tới thời điểm BC",
                // "Số người mắc mới BNN",
                // "Số ngày công nghỉ phép về BNN",
                // "Số người phải nghỉ trước tuổi hưu vì BNN",
                // "Tổng chi phí BNN phát sinh trong năm",
                {
                  label: "Tổng số người bị BNN tới thời điểm BC",
                  key: "tongSoNguoiBNNToiThoiDiemBC",
                },
                { label: "Số người mắc mới BNN", key: "soNguoiMacMoiBNN" },
                {
                  label: "Số ngày công nghỉ phép về BNN",
                  key: "soNgayCongNghiPhepVeBNN",
                },
                {
                  label: "Số người phải nghỉ trước tuổi hưu vì BNN",
                  key: "soNguoiPhaiNghiTruocTuoiHuuBNN",
                },
                {
                  label: "Tổng chi phí BNN phát sinh trong năm",
                  key: "tongChiPhiBNNPhatSinhTrongNam",
                },
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField
                    sx={{ width: "100%" }}
                    fullWidth
                    label={label.label}
                    type="number"
                    value={
                      BenhNgheNghiep[
                        label.key as keyof typeof BenhNgheNghiep
                      ] as NumericOrStringField
                    }
                    // onChange={(e) =>
                    //   handleBenhNgheNghiepChange(
                    //     "benhNgheNghiep",
                    //     label.key,
                    //     e.target.value
                    //   )
                    // }
                    InputProps={{
                      endAdornment:
                        label.label.includes("chi phí") ||
                        label.label.includes("BNN phát sinh") ? (
                          <span style={styleMillionSx}>Triệu đồng</span>
                        ) : null,
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 4. Kết quả phân loại sức khỏe */}
          <Section title="4. Kết quả phân loại sức khoẻ của người lao động">
            <Grid container spacing={2}>
              {[
                // "Loại I (Người)",
                // "Loại II (Người)",
                // "Loại III (Người)",
                // "Loại IV (Người)",
                // "Loại V (Người)",

                { label: "Loại I (Người)", key: "loaiI" },
                { label: "Loại II (Người)", key: "loaiII" },
                { label: "Loại III (Người)", key: "loaiIII" },
                { label: "Loại IV (Người)", key: "loaiIV" },
                { label: "Loại V (Người)", key: "loaiV" },
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField
                    fullWidth
                    label={label.label}
                    type="number"
                    value={
                      KetQuaPhanLoaiSucKhoe[
                        label.key as keyof typeof KetQuaPhanLoaiSucKhoe
                      ] as NumericOrStringField
                    }
                    // onChange={(e) =>
                    //   handleKetQuaPhanLoaiSucKhoeChange(
                    //     "ketQuaPhanLoaiSucKhoe",
                    //     label.key,
                    //     e.target.value
                    //   )
                    // }
                  />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 5. Huấn luyện về vệ sinh an toàn lao động */}
          <Section
            title="5. Huấn luyện về vệ sinh an toàn lao động"
            hidden={true}
          >
            <Grid container spacing={2}>
              {[
                // "Nhóm 1: SL huấn luyện/SL hiện có (người/người)",
                // "Nhóm 2: SL huấn luyện/SL hiện có (người/người)",
                // "Nhóm 3: SL huấn luyện/SL hiện có (người/người)",
                // "Trong đó: Tự huấn luyện",
                // "Thuê tổ chức cung cấp dịch vụ huấn luyện",
                // "Nhóm 4: SL huấn luyện/SL hiện có (người/người)",
                // "Nhóm 5: SL huấn luyện/SL hiện có (người/người)",
                // "Nhóm 6: SL huấn luyện/SL hiện có (người/người)",

                {
                  label: "Nhóm 1: SL huấn luyện/SL hiện có (người/người)",
                  key: "nhom1",
                },
                {
                  label: "Nhóm 2: SL huấn luyện/SL hiện có (người/người)",
                  key: "nhom2",
                },
                {
                  label: "Nhóm 3: SL huấn luyện/SL hiện có (người/người)",
                  key: "nhom3",
                },
                { label: "Trong đó: Tự huấn luyện", key: "tuHuanLuyen" },
                {
                  label: "Thuê tổ chức cung cấp dịch vụ huấn luyện",
                  key: "thueToChucCungCapDichVuHuanLuyen",
                },
                {
                  label: "Nhóm 4: SL huấn luyện/SL hiện có (người/người)",
                  key: "nhom4",
                },
                {
                  label: "Nhóm 5: SL huấn luyện/SL hiện có (người/người)",
                  key: "nhom5",
                },
                {
                  label: "Nhóm 6: SL huấn luyện/SL hiện có (người/người)",
                  key: "nhom6",
                },
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField
                    fullWidth
                    label={label.label}
                    value={
                      HuanLuyenVeVeSinhAnToanLaoDong[
                        label.key as keyof typeof HuanLuyenVeVeSinhAnToanLaoDong
                      ] as NumericOrStringField
                    }
                    // onChange={(e) =>
                    //   handleKetQuaHuanLuyenChange(
                    //     "ketQuaHuanLuyen",
                    //     label.key,
                    //     e.target.value
                    //   )
                    // }
                  />
                </Grid>
              ))}

              <Grid size={4}>
                <TextField
                  fullWidth
                  label="Tổng chi phí huấn luyện"
                  type="number"
                  InputProps={{
                    endAdornment: (
                      <span style={styleMillionSx}>Triệu đồng</span>
                    ),
                  }}
                />
              </Grid>
            </Grid>
          </Section>

          {/* 6. Máy, thiết bị, vật tư có yêu cầu nghiêm ngặt về ATVSLĐ */}
          <Section title="6. Máy, thiết bị, vật tư có yêu cầu nghiêm ngặt về ATVSLĐ">
            <Grid container spacing={2}>
              {[
                // "Tổng số",
                // "Máy có yêu cầu nghiêm ngặt về ATVSLĐ đang sử dụng",
                // "Số đã được kiểm định",
                // "Số chưa được kiểm định",
                // "Số đã được khai báo",
                // "Số chưa được khai báo",

                { label: "Tổng số", key: "tongSo" },
                {
                  label: "Máy có yêu cầu nghiêm ngặt về ATVSLĐ đang sử dụng",
                  key: "mayCoYeuCauNghiemNgatDangSuDung",
                },
                { label: "Số đã được kiểm định", key: "soDaDuocKiemDinh" },
                { label: "Số chưa được kiểm định", key: "soChuaDuocKiemDinh" },
                { label: "Số đã được khai báo", key: "soDaDuocKhaiBao" },
                { label: "Số chưa được khai báo", key: "soChuaDuocKhaiBao" },
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField
                    fullWidth
                    label={label.label}
                    type="number"
                    value={
                      MayThietBiVatTuNghiemNgatATVSLD[
                        label.key as keyof typeof MayThietBiVatTuNghiemNgatATVSLD
                      ] as NumericOrStringField
                    }
                    // onChange={(e) =>
                    //   handleMayThietBiVatTuNghiemNgatATVSLDChange(
                    //     "mayThietBiVatTuNghiemNgatATVSLD",
                    //     label.key,
                    //     e.target.value
                    //   )
                    // }
                  />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 7. Thời gian làm việc, thời gian nghỉ ngơi */}
          <Section title="7. Thời gian làm việc, thời gian nghỉ ngơi">
            <Grid container spacing={2}>
              {[
                // "Tổng số người làm thêm trong năm (người)",
                // "Tổng số giờ làm thêm trong năm (người)",
                // "Số giờ làm thêm cao nhất trong 1 tháng (người)",

                {
                  label: "Tổng số người làm thêm trong năm (người)",
                  key: "tongSoNguoiLamThemTrongNam",
                },
                {
                  label: "Tổng số giờ làm thêm trong năm (người)",
                  key: "tongSoGioLamThemTrongNam",
                },
                {
                  label: "Số giờ làm thêm cao nhất trong 1 tháng (người)",
                  key: "soGioLamThemCaoNhatTrong1Thang",
                },
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField
                    fullWidth
                    label={label.label}
                    type="number"
                    value={
                      ThoiGianLamViecThoiGianNghiNgoi[
                        label.key as keyof typeof ThoiGianLamViecThoiGianNghiNgoi
                      ] as NumericOrStringField
                    }
                    // onChange={(e) =>
                    //   handleThoiGianLamViecThoiGianNghiNgoiChange(
                    //     "thoiGianLamViecThoiGianNghiNgoi",
                    //     label.key,
                    //     e.target.value
                    //   )
                    // }
                  />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 8. Bồi dưỡng chống độc hại bằng hiện vật */}
          <Section
            title="8. Bồi dưỡng chống độc hại bằng hiện vật"
            hidden={true}
          >
            <Grid container spacing={2}>
              <Grid size={4}>
                <TextField
                  fullWidth
                  label="Tổng số người"
                  type="number"
                  value={BoiDuongChongDocHaiBangHienVat as NumericOrStringField}
                  // onChange={(e) =>
                  //   handleBoiDungChongDoanHaiBangHienVatChange(
                  //     "boiDungChongDoanHaiBangHienVat",
                  //     "tongSoNguoi",
                  //     e.target.value
                  //   )
                  // }
                />
              </Grid>
              <Grid size={4}>
                <TextField
                  fullWidth
                  label="Tổng chi phí quy định tại điểm 10"
                  type="number"
                  value={BoiDuongChongDocHaiBangHienVat}
                  InputProps={{
                    endAdornment: (
                      <span style={styleMillionSx}>Triệu đồng</span>
                    ),
                  }}
                />
              </Grid>
            </Grid>
          </Section>

          {/* 9. Tình hình quan trắc môi trường */}
          <Section title="9. Tình hình quan trắc môi trường" hidden={true}>
            <Grid container spacing={2}>
              <Grid size={4}>
                <TextField
                  fullWidth
                  label="Số mẫu quan trắc môi trường lao động (Mẫu)"
                  type="number"
                />
              </Grid>

              <Grid size={4}>
                <TextField
                  fullWidth
                  label="Số mẫu không đạt tiêu chuẩn (Mẫu)"
                  type="number"
                />
              </Grid>

              <Grid size={4}></Grid>

              {[
                "Mẫu nhiệt độ không đạt (Mẫu/Mẫu)",
                "Mẫu độ ẩm không đạt (Mẫu/Mẫu)",
                "Mẫu tốc độ gió không đạt (Mẫu/Mẫu)",

                "Mẫu ánh sáng không đạt (Mẫu/Mẫu)",
                "Mẫu tiếng ồn không đạt (Mẫu/Mẫu)",
                "Mẫu bụi không đạt (Mẫu/Mẫu)",

                "Mẫu rung không đạt (Mẫu/Mẫu)",
                "Mẫu hơi khí độc không đạt (Mẫu/Mẫu)",
                "Mẫu phóng xạ không đạt (Mẫu/Mẫu)",

                "Mẫu điện từ trường không đạt (Mẫu/Mẫu)",
                "Mẫu khác không đạt (Mẫu/Mẫu)",
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField fullWidth label={label} />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 10. Chi phí thực hiện kế hoạch ATVSLĐ */}
          <Section title="10. Chi phí thực hiện kế hoạch ATVSLĐ" hidden={true}>
            <Grid container spacing={2}>
              {[
                "Các biện pháp kỹ thuật an toàn",
                "Các biện pháp kỹ thuật vệ sinh",
                "Trang bị phương tiện bảo vệ cá nhân",
                "Chăm sóc sức khỏe người lao động",
                "Tuyên truyền huấn luyện",
                "Đánh giá nguy cơ rủi ro về ATVSLĐ",
                "Chi khác",
              ].map((label, index) => (
                <Grid size={4} key={index}>
                  <TextField
                    fullWidth
                    type="number"
                    label={label}
                    InputProps={{
                      endAdornment: (
                        <span style={styleMillionSx}>Triệu đồng</span>
                      ),
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 11. Tổ chức cung cấp dịch vụ */}
          <Section title="11. Tổ chức cung cấp dịch vụ">
            <Grid container spacing={2}>
              <Grid size={20}>
                <TextField
                  fullWidth
                  label="Tên tổ chức dịch vụ ATVSLĐ được thuê"
                />
              </Grid>
              <Grid size={20}>
                <TextField
                  fullWidth
                  label="Tên tổ chức dịch vụ y tế được thuê"
                />
              </Grid>
            </Grid>
          </Section>

          {/* 12. Thời điểm tổ chức tiến hành đánh giá định kỳ nguy cơ rủi ro về ATVSLĐ */}
          <Section title="12. Thời điểm tổ chức tiến hành đánh giá định kỳ nguy cơ rủi ro về ATVSLĐ">
            <Grid container spacing={2}>
              <Grid size={4}>
                <TextField
                  fullWidth
                  label="Tháng / Năm"
                  placeholder="MM/YYYY"
                />
              </Grid>
            </Grid>
          </Section>
        </Box>
      </Box>
    </>
  );
};

function Section({
  title,
  hidden = false,
  children,
}: {
  title: string;
  hidden?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Box mb={2}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexDirection: "row",
          mb: 2,
        }}
      >
        <Typography variant="h6" fontWeight={600}>
          {title}
        </Typography>
        {hidden && (
          <Typography mt={2} textAlign={"right"} color="error">
            *** Lưu ý: nhập số tiền theo đơn vị Triệu đồng
          </Typography>
        )}
      </Box>
      {children}
      <Divider sx={{ mt: 3 }} />
    </Box>
  );
}

export default ReportDetail;
