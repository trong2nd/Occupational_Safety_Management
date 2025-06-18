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
  ReportDetail as ReportDetailClass,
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

const ReportDetail = () => {
  const pageType = useParams();
  const query = useSearchParams();

  // State to hold the ReportDetailClass instance
  const [reportData, setReportData] = useState<ReportDetailClass>(
    new ReportDetailClass()
  );

  const isEdit = pageType?.pageType === "edit";

  useEffect(() => {
    const id = query.get("id");
    if (id) {
      // In a real app, you'd fetch data here using the ID
      // For demonstration, let's just log it and potentially load dummy data
      console.log("Loading report with ID:", id);
      // Example: Load initial data (e.g., from an API call result)
      const dummyLoadedData = {
        thongTinLaoDong: {
          tongSoLaoDong: "150",
          laoDongNu: "75",
        },
        chiPhiThucHienKeHoachATVSLD: {
          cacBienPhapKyThuatAnToan: "10.5", // in millions
          chiKhac: "2.1",
        },
        thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD: {
          thangNam: "06/2024",
        },
      };
      setReportData(new ReportDetailClass(dummyLoadedData));
    }
  }, [query]); // Depend on query to re-run if ID changes

  // Generic handler for numeric/string fields within sections
  const handleNumericFieldChange = useCallback(
    (
      sectionKey: keyof ReportDetailClass,
      fieldKey: string, // Use string for fieldKey as it comes from map function
      value: string
    ) => {
      setReportData((prevData: ReportDetailClass) => {
        const newData = { ...prevData }; // Shallow copy the main object
        const section: Section = newData[sectionKey];

        if (section && section[fieldKey] instanceof NumericOrStringField) {
          (section[fieldKey] as NumericOrStringField).setValue(value);
        } else if (section && typeof section[fieldKey] === "string") {
          // Fallback for string fields that were mistakenly typed as NumericOrStringField earlier
          section[fieldKey] = value;
        }
        return new ReportDetailClass(newData); // Create a new class instance to trigger re-render
      });
    },
    []
  );

  // Generic handler for plain string fields within sections
  const handleStringFieldChange = useCallback(
    (
      sectionKey: keyof ReportDetailClass,
      fieldKey: string, // Use string for fieldKey as it comes from map function
      value: string
    ) => {
      setReportData((prevData: ReportDetailClass) => {
        const newData = { ...prevData };
        const section: Section = newData[sectionKey];

        if (section) {
          section[fieldKey] = value;
        }
        return new ReportDetailClass(newData);
      });
    },
    []
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const plainData = reportData.toPlainObject();
    console.log("Submitting data:", plainData);
    // Here you would typically send plainData to your API
    alert("Data submitted! Check console for plain object.");
  };

  return (
    <>
      <Box sx={layoutSx} component="form" onSubmit={handleSubmit}>
        {/* Button top */}
        <Box sx={layoutHeaderButtonSx}>
          <Box></Box>

          <Box sx={{ display: "flex", gap: "8px" }}>
            <Button sx={buttonCancelSx}>Hủy bỏ</Button>
            <Button type="submit" sx={buttonNextSx}>
              Tiếp tục
            </Button>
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
              ].map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.key}>
                  <TextField
                    fullWidth
                    label={item.label}
                    type="number"
                    value={
                      (
                        reportData.thongTinLaoDong[
                          item.key as keyof ThongTinLaoDong
                        ] as NumericOrStringField
                      )?.value || ""
                    }
                    onChange={(e) =>
                      handleNumericFieldChange(
                        "thongTinLaoDong",
                        item.key,
                        e.target.value
                      )
                    }
                  />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 2. Thông tin tai nạn lao động */}
          <Section title="2. Thông tin tai nạn lao động">
            <Grid container spacing={2}>
              {[
                { label: "Tổng số vụ TNLĐ", key: "tongSoVuTNLĐ" },
                { label: "Số vụ có người chết", key: "soVuCoNguoiBiTNLĐ" },
                { label: "Số người bị TNLĐ", key: "soNguoiBiTNLĐ" },
                { label: "Số người chết vì TNLĐ", key: "soNguoiChetViTNLĐ" },
                { label: "Tổng chi phí cho TNLĐ", key: "tongChiPhiChoTNLĐ" },
                { label: "Số ngày công vì TNLĐ", key: "soNgayCongViTNLĐ" },
              ].map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.key}>
                  <TextField
                    fullWidth
                    label={item.label}
                    type="number"
                    value={
                      (
                        reportData.thongTinTaiNanLaoDong[
                          item.key as keyof ThongTinTaiNanLaoDong
                        ] as NumericOrStringField
                      )?.value || ""
                    }
                    onChange={(e) =>
                      handleNumericFieldChange(
                        "thongTinTaiNanLaoDong",
                        item.key,
                        e.target.value
                      )
                    }
                    InputProps={{
                      endAdornment: item.label.includes("chi phí") ? (
                        <span style={styleMillionSx}>Triệu đồng</span>
                      ) : null,
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 3. Bệnh nghề nghiệp */}
          <Section title="3. Bệnh nghề nghiệp" hidden={true}>
            <Grid container spacing={2}>
              {[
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
              ].map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.key}>
                  <TextField
                    fullWidth
                    label={item.label}
                    type="number"
                    value={
                      (
                        reportData.benhNgheNghiep[
                          item.key as keyof BenhNgheNghiep
                        ] as NumericOrStringField
                      )?.value || ""
                    }
                    onChange={(e) =>
                      handleNumericFieldChange(
                        "benhNgheNghiep",
                        item.key,
                        e.target.value
                      )
                    }
                    InputProps={{
                      endAdornment:
                        item.label.includes("chi phí") ||
                        item.label.includes("BNN phát sinh") ? (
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
                { label: "Loại I (Người)", key: "loaiI" },
                { label: "Loại II (Người)", key: "loaiII" },
                { label: "Loại III (Người)", key: "loaiIII" },
                { label: "Loại IV (Người)", key: "loaiIV" },
                { label: "Loại V (Người)", key: "loaiV" },
              ].map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.key}>
                  <TextField
                    fullWidth
                    label={item.label}
                    type="number"
                    value={
                      (
                        reportData.ketQuaPhanLoaiSucKhoe[
                          item.key as keyof KetQuaPhanLoaiSucKhoe
                        ] as NumericOrStringField
                      )?.value || ""
                    }
                    onChange={(e) =>
                      handleNumericFieldChange(
                        "ketQuaPhanLoaiSucKhoe",
                        item.key,
                        e.target.value
                      )
                    }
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
              ].map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.key}>
                  <TextField
                    fullWidth
                    label={item.label}
                    value={
                      reportData.huanLuyenVeVeSinhAnToanLaoDong[
                        item.key as keyof HuanLuyenVeVeSinhAnToanLaoDong
                      ] || ""
                    }
                    onChange={(e) =>
                      handleStringFieldChange(
                        "huanLuyenVeVeSinhAnToanLaoDong",
                        item.key,
                        e.target.value
                      )
                    }
                  />
                </Grid>
              ))}

              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Tổng chi phí huấn luyện"
                  type="number"
                  value={
                    reportData.huanLuyenVeVeSinhAnToanLaoDong
                      .tongChiPhiHuanLuyen.value || ""
                  }
                  onChange={(e) =>
                    handleNumericFieldChange(
                      "huanLuyenVeVeSinhAnToanLaoDong",
                      "tongChiPhiHuanLuyen",
                      e.target.value
                    )
                  }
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
                { label: "Tổng số", key: "tongSo" },
                {
                  label: "Máy có yêu cầu nghiêm ngặt về ATVSLĐ đang sử dụng",
                  key: "mayCoYeuCauNghiemNgatDangSuDung",
                },
                { label: "Số đã được kiểm định", key: "soDaDuocKiemDinh" },
                { label: "Số chưa được kiểm định", key: "soChuaDuocKiemDinh" },
                { label: "Số đã được khai báo", key: "soDaDuocKhaiBao" },
                { label: "Số chưa được khai báo", key: "soChuaDuocKhaiBao" },
              ].map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.key}>
                  <TextField
                    fullWidth
                    label={item.label}
                    type="number"
                    value={
                      (
                        reportData.mayThietBiVatTuNghiemNgatATVSLD[
                          item.key as keyof MayThietBiVatTuNghiemNgatATVSLD
                        ] as NumericOrStringField
                      )?.value || ""
                    }
                    onChange={(e) =>
                      handleNumericFieldChange(
                        "mayThietBiVatTuNghiemNgatATVSLD",
                        item.key,
                        e.target.value
                      )
                    }
                  />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 7. Thời gian làm việc, thời gian nghỉ ngơi */}
          <Section title="7. Thời gian làm việc, thời gian nghỉ ngơi">
            <Grid container spacing={2}>
              {[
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
              ].map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.key}>
                  <TextField
                    fullWidth
                    label={item.label}
                    type="number"
                    value={
                      (
                        reportData.thoiGianLamViecThoiGianNghiNgoi[
                          item.key as keyof ThoiGianLamViecThoiGianNghiNgoi
                        ] as NumericOrStringField
                      )?.value || ""
                    }
                    onChange={(e) =>
                      handleNumericFieldChange(
                        "thoiGianLamViecThoiGianNghiNgoi",
                        item.key,
                        e.target.value
                      )
                    }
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
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Tổng số người"
                  type="number"
                  value={
                    reportData.boiDuongChongDocHaiBangHienVat.tongSoNguoi
                      .value || ""
                  }
                  onChange={(e) =>
                    handleNumericFieldChange(
                      "boiDuongChongDocHaiBangHienVat",
                      "tongSoNguoi",
                      e.target.value
                    )
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Tổng chi phí quy định tại điểm 10"
                  type="number"
                  value={
                    reportData.boiDuongChongDocHaiBangHienVat
                      .tongChiPhiQuyDinhTaiDiem10.value || ""
                  }
                  onChange={(e) =>
                    handleNumericFieldChange(
                      "boiDuongChongDocHaiBangHienVat",
                      "tongChiPhiQuyDinhTaiDiem10",
                      e.target.value
                    )
                  }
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
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Số mẫu quan trắc môi trường lao động (Mẫu)"
                  type="number"
                  value={
                    reportData.tinhHinhQuanTracMoiTruong
                      .soMauQuanTracMoiTruongLaoDong.value || ""
                  }
                  onChange={(e) =>
                    handleNumericFieldChange(
                      "tinhHinhQuanTracMoiTruong",
                      "soMauQuanTracMoiTruongLaoDong",
                      e.target.value
                    )
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Số mẫu không đạt tiêu chuẩn (Mẫu)"
                  type="number"
                  value={
                    reportData.tinhHinhQuanTracMoiTruong.soMauKhongDatTieuChuan
                      .value || ""
                  }
                  onChange={(e) =>
                    handleNumericFieldChange(
                      "tinhHinhQuanTracMoiTruong",
                      "soMauKhongDatTieuChuan",
                      e.target.value
                    )
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}></Grid>{" "}
              {/* Empty Grid for layout */}
              {[
                {
                  label: "Mẫu nhiệt độ không đạt (Mẫu/Mẫu)",
                  key: "mauNhietDoKhongDat",
                },
                {
                  label: "Mẫu độ ẩm không đạt (Mẫu/Mẫu)",
                  key: "mauDoAmKhongDat",
                },
                {
                  label: "Mẫu tốc độ gió không đạt (Mẫu/Mẫu)",
                  key: "mauTocDoGioKhongDat",
                },
                {
                  label: "Mẫu ánh sáng không đạt (Mẫu/Mẫu)",
                  key: "mauAnhSangKhongDat",
                },
                {
                  label: "Mẫu tiếng ồn không đạt (Mẫu/Mẫu)",
                  key: "mauTiengOnKhongDat",
                },
                { label: "Mẫu bụi không đạt (Mẫu/Mẫu)", key: "mauBuiKhongDat" },
                {
                  label: "Mẫu rung không đạt (Mẫu/Mẫu)",
                  key: "mauRungKhongDat",
                },
                {
                  label: "Mẫu hơi khí độc không đạt (Mẫu/Mẫu)",
                  key: "mauKhiDocKhongDat",
                },
                {
                  label: "Mẫu phóng xạ không đạt (Mẫu/Mẫu)",
                  key: "mauPhongXaKhongDat",
                },
                {
                  label: "Mẫu điện từ trường không đạt (Mẫu/Mẫu)",
                  key: "mauDienTuTruongKhongDat",
                },
                {
                  label: "Mẫu khác không đạt (Mẫu/Mẫu)",
                  key: "mauKhacKhongDat",
                },
              ].map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.key}>
                  <TextField
                    fullWidth
                    label={item.label}
                    value={
                      reportData.tinhHinhQuanTracMoiTruong[
                        item.key as keyof TinhHinhQuanTracMoiTruong
                      ] || ""
                    }
                    onChange={(e) =>
                      handleStringFieldChange(
                        "tinhHinhQuanTracMoiTruong",
                        item.key,
                        e.target.value
                      )
                    }
                  />
                </Grid>
              ))}
            </Grid>
          </Section>

          {/* 10. Chi phí thực hiện kế hoạch ATVSLĐ */}
          <Section title="10. Chi phí thực hiện kế hoạch ATVSLĐ" hidden={true}>
            <Grid container spacing={2}>
              {[
                {
                  label: "Các biện pháp kỹ thuật an toàn",
                  key: "cacBienPhapKyThuatAnToan",
                },
                {
                  label: "Các biện pháp kỹ thuật vệ sinh",
                  key: "cacBienPhapKyThuatVeSinh",
                },
                {
                  label: "Trang bị phương tiện bảo vệ cá nhân",
                  key: "trangBiPhuongTienBaoVeCaNhan",
                },
                {
                  label: "Chăm sóc sức khỏe người lao động",
                  key: "chamSacSucKhoeNguoiLaoDong",
                },
                {
                  label: "Tuyên truyền huấn luyện",
                  key: "tuyenTruyenHuanLuyen",
                },
                {
                  label: "Đánh giá nguy cơ rủi ro về ATVSLĐ",
                  key: "danhGiaNguyCoRuiRoVeATVSLD",
                },
                { label: "Chi khác", key: "chiKhac" },
              ].map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.key}>
                  <TextField
                    fullWidth
                    type="number"
                    label={item.label}
                    value={
                      (
                        reportData.chiPhiThucHienKeHoachATVSLD[
                          item.key as keyof ChiPhiThucHienKeHoachATVSLD
                        ] as NumericOrStringField
                      )?.value || ""
                    }
                    onChange={(e) =>
                      handleNumericFieldChange(
                        "chiPhiThucHienKeHoachATVSLD",
                        item.key,
                        e.target.value
                      )
                    }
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
              <Grid item xs={12} sm={6} md={6}>
                {" "}
                {/* Adjusted size for better fit */}
                <TextField
                  fullWidth
                  label="Tên tổ chức dịch vụ ATVSLĐ được thuê"
                  value={
                    reportData.toChucCungCapDichVu
                      .tenToChucDichVuATVSLDDuocThue || ""
                  }
                  onChange={(e) =>
                    handleStringFieldChange(
                      "toChucCungCapDichVu",
                      "tenToChucDichVuATVSLDDuocThue",
                      e.target.value
                    )
                  }
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                {" "}
                {/* Adjusted size for better fit */}
                <TextField
                  fullWidth
                  label="Tên tổ chức dịch vụ y tế được thuê"
                  value={
                    reportData.toChucCungCapDichVu.tenToChucDichVuYTeDuocThue ||
                    ""
                  }
                  onChange={(e) =>
                    handleStringFieldChange(
                      "toChucCungCapDichVu",
                      "tenToChucDichVuYTeDuocThue",
                      e.target.value
                    )
                  }
                />
              </Grid>
            </Grid>
          </Section>

          {/* 12. Thời điểm tổ chức tiến hành đánh giá định kỳ nguy cơ rủi ro về ATVSLĐ */}
          <Section title="12. Thời điểm tổ chức tiến hành đánh giá định kỳ nguy cơ rủi ro về ATVSLĐ">
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Tháng / Năm"
                  placeholder="MM/YYYY"
                  value={
                    reportData.thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD
                      .thangNam || ""
                  }
                  onChange={(e) =>
                    handleStringFieldChange(
                      "thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD",
                      "thangNam",
                      e.target.value
                    )
                  }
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
