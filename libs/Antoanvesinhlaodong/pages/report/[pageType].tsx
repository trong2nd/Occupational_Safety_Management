import {
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useState, useEffect } from "react";

import { IoMdClose } from "react-icons/io";
import { RiCheckDoubleFill } from "react-icons/ri";
import { BaoCaoATVSLD } from "@libs/Antoanvesinhlaodong/components/WordViewer/BaocaoATVSLD";

import {
  ReportDetailModel,
  ThongTinLaoDong,
  ThongTinTaiNanLaoDong,
  KetQuaPhanLoaiSucKhoe,
  HuanLuyenVeVeSinhAnToanLaoDong,
  MayThietBiVatTuNghiemNgatATVSLD,
  ThoiGianLamViecThoiGianNghiNgoi,
  TinhHinhQuanTracMoiTruong,
  ChiPhiThucHienKeHoachATVSLD,
  NumericOrStringField,
} from "@libs/shared/core/models/mock/report/report-detail.model";
import {
  boxHeaderSxIn,
  boxHeaderSxOut,
  buttonNewAddSx,
  typographyHeaderSx,
} from "@libs/Antoanvesinhlaodong/components/User/Header/Header";
import FractionInput from "@libs/Antoanvesinhlaodong/components/Report/Fraction/Fraction";

import NumberFormattedInput from "@libs/Antoanvesinhlaodong/components/Report/NumberFomattedInput/NumberFotmattedInput";
import ReportService from "@libs/Antoanvesinhlaodong/services/ReportService";
import {
  // FieldCase,
  // FieldType,
  NotificationDialogProps,
} from "@libs/Antoanvesinhlaodong/components/Dialog/NotificationDialog";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs, { Dayjs } from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useNotificationDialog } from "@libs/Antoanvesinhlaodong/Context/ReportDialogContext";
import NotificationDialog from "@libs/Antoanvesinhlaodong/components/Dialog/NotificationDialog";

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

export const styleMillionSx = {
  marginLeft: 5,
  color: "#919EAB",
  fontWeight: 400,
  fontSize: 12,
  lineHeight: "16px",
  whiteSpace: "nowrap",
};

export const buttonNewSaveSx = {
  height: "37px",
  fontSize: "14px",
  fontWeight: "bold",
  lineHeight: "24px",
  borderRadius: "8px",
  textTransform: "none",
  backgroundColor: "white",
  color: "var(--color-primary)",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  border: "1px solid var(--color-primary)",
};

interface Label {
  label: string;
  key: string;
}

const ReportDetail = () => {
  const pageType = useParams();

  const router = useRouter();

  const [id, setId] = useState<string>();

  const [reportData, setReportData] = useState<ReportDetailModel>(
    new ReportDetailModel()
  );

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [errors, setErrors] = useState<{
    [key: string]: string;
  }>({});

  // const [type, setType] = useState<FieldType>("success");

  // const [reportCase, setReportCase] = useState<FieldCase>("Create_Success");

  // const [message, setMessage] = useState<string>("");

  const [open, setOpen] = useState<boolean>(false);

  const { showNotification } = useNotificationDialog();

  const [notiProps, setNotiProps] = useState<NotificationDialogProps>({
    open: open,
    onClose: () => {},
    type: "success",
    caseType: "Create_Success",
    message: "",
  });

  const isEdit = pageType?.pageType === "edit";
  const isView = pageType?.pageType === "view";
  const isViewDeclare = pageType?.pageType === "viewdeclare";

  const query = useSearchParams();

  useEffect(() => {
    const fetchReportData = async () => {
      // console.log("query", JSON.stringify(reportData));
      setLoading(true);
      setError(null);

      const reportId = query.get("id");
      if (!reportId) {
        setError("Không tìm thấy ID báo cáo");
        setLoading(false);
        return;
      }

      setId(reportId);

      // Kiểm tra localStorage trước
      const storedData = localStorage.getItem("reportData");
      if (storedData) {
        // console.log("storedData", storedData);
        try {
          const parsedData = JSON.parse(storedData);
          setReportData(new ReportDetailModel(parsedData));
          setLoading(false);
          return;
        } catch (e) {
          console.error("Lỗi khi parse localStorage:", e);
        }
      }

      // Nếu không có trong localStorage, gọi API
      try {
        console.log("reportId", reportId);
        const response = await ReportService.getDetail(reportId);
        if (response && response.detail) {
          const reportModel = ReportDetailModel.fromDto_Test(response.detail);
          setReportData(reportModel);
          localStorage.setItem(
            "reportData",
            JSON.stringify(reportModel.toPlainObject())
          );
        } else {
          setError("Không thể tải dữ liệu báo cáo");
        }
      } catch (err) {
        console.error("Lỗi khi lấy báo cáo:", err);
        setError("Lỗi khi tải dữ liệu báo cáo");
      } finally {
        setLoading(false);
      }
    };

    fetchReportData();
  }, [query]);

  useEffect(() => {
    // console.log("Notification state:", notiProps);
    if (notiProps.open) {
      setTimeout(() => {
        setNotiProps((prev) => ({ ...prev, open: false }));
      }, 3000);
    }
  }, [notiProps, showNotification]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    // tong so lao dong
    const newErrors: { [key: string]: string } = {};

    const fields = reportData.thongTinLaoDong;
    const total = Number(fields.tongSoLaoDong?.value || 0);

    const checkFields: { key: keyof ThongTinLaoDong; label: string }[] = [
      { key: "laoDongNu", label: "Lao động nữ" },
      { key: "nguoiLamCongTacATVSLD", label: "Người làm công tác ATVSLĐ" },
      { key: "nguoiLamCongTacYTe", label: "Người làm công tác y tế" },
      {
        key: "laoDongLamViecDieuKienDocHai",
        label: "Lao động điều kiện độc hại",
      },
      { key: "laoDongChuaThanhNien", label: "Lao động chưa thành niên" },
      { key: "laoDongDuoi15Tuoi", label: "Lao động dưới 15 tuổi" },
      { key: "laoDongNguoiKhuyetTat", label: "Lao động khuyết tật" },
      { key: "laoDongNguoiCaoTuoi", label: "Lao động cao tuổi" },
    ];

    checkFields.forEach(({ key, label }) => {
      const value = Number(fields[key]?.value || 0);
      if (value > total) {
        newErrors[key] = `${label} không được lớn hơn tổng số lao động`;
      }
    });
    // tai nạn

    const taiNan = reportData.thongTinTaiNanLaoDong;

    const errorsTaiNan: { [key: string]: string } = {};

    const soNguoiBiTNLĐ = Number(taiNan.soNguoiBiTNLĐ?.value || 0);
    const soNguoiChet = Number(taiNan.soNguoiChetViTNLĐ?.value || 0);

    const tongSoVuTNLĐ = Number(taiNan.tongSoVuTNLĐ?.value || 0);
    const soVuCoNguoiChet = Number(taiNan.soVuCoNguoiBiTNLĐ?.value || 0);

    if (soNguoiChet > soNguoiBiTNLĐ) {
      errorsTaiNan["soNguoiChetViTNLĐ"] =
        "Số người chết không được vượt quá số người bị TNLĐ";
    }

    if (soVuCoNguoiChet > tongSoVuTNLĐ) {
      errorsTaiNan["soVuCoNguoiBiTNLĐ"] =
        "Số vụ có người chết không được vượt quá tổng số vụ TNLĐ";
    }

    // huấn luyện

    const hl = reportData.huanLuyenVeVeSinhAnToanLaoDong;

    const errorsHuanLuyen: { [key: string]: string } = {};

    // Parse nhóm 3
    const nhom3Value =
      hl.nhom3 instanceof NumericOrStringField
        ? hl.nhom3.value
        : hl.nhom3 || "";

    // console.log(nhom3Value);

    let numerator3;
    if (typeof nhom3Value === "string") {
      const numerator3Str = nhom3Value.split("/")[0];
      numerator3 = Number(numerator3Str);
    } else {
      numerator3 = hl.nhom3.numerator;
    }
    // console.log(numerator3);
    // Parse tự huấn luyện & thuê tổ chức
    const tuHuanLuyen = Number(hl.tuHuanLuyen || 0);
    const thueToChuc = Number(hl.thueToChucCungCapDichVuHuanLuyen || 0);

    // Validation
    if (numerator3 !== tuHuanLuyen + thueToChuc) {
      errorsHuanLuyen[
        "nhom3"
      ] = `Tử số của nhóm 3 phải bằng tổng của tự huấn luyện (${tuHuanLuyen}) và thuê tổ chức (${thueToChuc})`;
    }

    // Máy thiết bị
    const mtb = reportData.mayThietBiVatTuNghiemNgatATVSLD;
    const errorsMtb: { [key: string]: string } = {};

    // Chuyển về number (có fallback nếu undefined)
    const tongSo = Number(mtb.tongSo?.value || 0);
    const mayDangSuDung = Number(
      mtb.mayCoYeuCauNghiemNgatDangSuDung?.value || 0
    );
    const soDaKiemDinh = Number(mtb.soDaDuocKiemDinh?.value || 0);
    const soDaKhaiBao = Number(mtb.soDaDuocKhaiBao?.value || 0);

    // 1. Đang sử dụng <= Tổng số
    if (mayDangSuDung > tongSo) {
      errorsMtb["mayCoYeuCauNghiemNgatDangSuDung"] =
        "Số máy đang sử dụng không được lớn hơn tổng số máy";
    }

    // 2. Đã kiểm định <= đang sử dụng
    if (soDaKiemDinh > mayDangSuDung) {
      errorsMtb["soDaDuocKiemDinh"] =
        "Số máy đã được kiểm định không được lớn hơn số đang sử dụng";
    }

    // 3. Đã khai báo <= đang sử dụng
    if (soDaKhaiBao > mayDangSuDung) {
      errorsMtb["soDaDuocKhaiBao"] =
        "Số máy đã được khai báo không được lớn hơn số đang sử dụng";
    }

    const qtm = reportData.tinhHinhQuanTracMoiTruong;
    const errorsQuanTrac: { [key: string]: string } = {};

    const soKhongDat = Number(qtm.soMauKhongDatTieuChuan?.value || 0);

    // Danh sách các key có dạng phân số
    const fractionKeys: (keyof TinhHinhQuanTracMoiTruong)[] = [
      "mauNhietDoKhongDat",
      "mauDoAmKhongDat",
      "mauTocDoGioKhongDat",
      "mauAnhSangKhongDat",
      "mauTiengOnKhongDat",
      "mauBuiKhongDat",
      "mauRungKhongDat",
      "mauKhiDocKhongDat",
      "mauPhongXaKhongDat",
      "mauDienTuTruongKhongDat",
      "mauKhacKhongDat",
    ];

    // Tổng tử số của tất cả mẫu
    let tongTuSo = 0;

    fractionKeys.forEach((key) => {
      const raw = qtm[key as keyof TinhHinhQuanTracMoiTruong];

      let rawString = "";

      if (raw instanceof NumericOrStringField) {
        rawString = raw.value?.toString() || "";
      } else if (
        typeof raw === "object" &&
        raw !== null &&
        "numerator" in raw &&
        "denominator" in raw
      ) {
        rawString = `${raw.numerator}/${raw.denominator}`;
      }

      const numerator = Number(rawString.split("/")[0]) || 0;
      tongTuSo += numerator;
    });

    if (tongTuSo !== soKhongDat) {
      errorsQuanTrac[
        "soMauKhongDatTieuChuan"
      ] = `Tổng số mẫu không đạt tiêu chuẩn (${soKhongDat}) phải bằng tổng tử số của các mẫu quan trắc (${tongTuSo})`;
    }

    const allErrors = {
      ...newErrors,
      ...errorsTaiNan,
      ...errorsHuanLuyen,
      ...errorsMtb,
      ...errorsQuanTrac,
    };

    if (Object.keys(allErrors).length > 0) {
      console.log(allErrors);
      setErrors(allErrors);
      return;
    }

    const reportDetailModel = Object.assign(
      new ReportDetailModel(),
      reportData
    );

    const plainObject = reportDetailModel.toPlainObject();

    localStorage.setItem("reportData", JSON.stringify(plainObject));

    router.push("/dashboard/reports/viewdeclare?id=" + id);
  };

  const handleCancel = () => {
    setOpen(false);
    setNotiProps((prev) => ({ ...prev, open: false }));
    router.push("/dashboard/reports");
  };

  const handlComplete = async () => {
    const data = localStorage.getItem("reportData");
    if (data) {
      const reportModel = new ReportDetailModel(JSON.parse(data));

      const dto = reportModel.toDto();

      const response = await ReportService.submit(id as string, dto);

      // console.log("Response:", response);
      // const response = true;

      showNotification({
        type: response ? "success" : "error",
        caseType: response ? "Create_Success" : "Fail",
        message: response
          ? "Báo cáo được hàn thành."
          : "Báo cáo hoành thành thất bại.",
      });
      setTimeout(() => {
        setNotiProps((prev) => ({ ...prev, open: false }));
      }, 3000);
      setTimeout(() => {
        router.push("/dashboard/reports");
      }, 3000);
    }
    router.push("/dashboard/reports");
  };

  const handleSave = async () => {
    const data = localStorage.getItem("reportData");
    if (data) {
      const reportModel = new ReportDetailModel(JSON.parse(data));

      const dto = reportModel.toDto();

      const response = await ReportService.update(id as string, dto);

      // console.log("Response:", response);

      setNotiProps({
        open: true,
        onClose: () => {
          setOpen(false);
        },
        type: Boolean(response) ? "success" : "error",
        caseType: Boolean(response) ? "Create_Success" : "Fail",
        message: Boolean(response)
          ? "Báo cáo được lưu thành công."
          : "Báo cáo lưu thất bại.",
      });
    }
  };

  const handleDownload = async () => {
    const response = await ReportService.export(id as string);

    setNotiProps({
      open: true,
      onClose: () => {
        setOpen(false);
      },
      type: Boolean(response) ? "success" : "error",
      caseType: Boolean(response) ? "Create_Success" : "Fail",
      message: Boolean(response)
        ? "Đã tải file word thành công."
        : "Đã tải file word thất bại.",
    });
  };

  const validateNhom3 = (
    nhom3: { numerator: number; denominator: number },
    tuHuanLuyen: string,
    thueToChuc: string
  ) => {
    const tuHuanLuyenNum = Number(tuHuanLuyen) || 0;
    const thueToChucNum = Number(thueToChuc) || 0;
    const totalTrained = tuHuanLuyenNum + thueToChucNum;
    if (nhom3.numerator > totalTrained && totalTrained > 0) {
      return `Số lượng huấn luyện (tử số) không được vượt quá tổng số người được huấn luyện (${totalTrained})`;
    }
    if (nhom3.numerator === 0 && totalTrained > 0) {
      return "Vui lòng nhập số lượng huấn luyện lớn hơn 0";
    }
    return "";
  };

  if (isEdit)
    return (
      <>
        <Box sx={layoutSx}>
          {/* Button top */}
          <Box sx={layoutHeaderButtonSx}>
            <Box></Box>

            <Box sx={{ display: "flex", gap: "8px" }}>
              <Button
                sx={buttonCancelSx}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  setNotiProps((prev) => ({ ...prev, open: false }));
                  localStorage.removeItem("reportData");
                  router.push("/dashboard/reports");
                }}
              >
                Hủy bỏ
              </Button>
              <Button
                sx={buttonNextSx}
                onClick={(e) => {
                  handleSubmit(e);
                }}
              >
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
                  {
                    label: "Người làm công tác y tế",
                    key: "nguoiLamCongTacYTe",
                  },
                  { label: "Lao động nữ", key: "laoDongNu" },
                  {
                    label: "Lao động làm việc trong điều kiện độc hại",
                    key: "laoDongLamViecDieuKienDocHai",
                  },
                  {
                    label: "Lao động là người chưa thành niên",
                    key: "laoDongChuaThanhNien",
                  },
                  {
                    label: "Lao động dưới 15 tuổi",
                    key: "laoDongDuoi15Tuoi",
                  },
                  {
                    label: "Lao động người khuyết tật",
                    key: "laoDongNguoiKhuyetTat",
                  },
                  {
                    label: "Lao động người cao tuổi",
                    key: "laoDongNguoiCaoTuoi",
                  },
                ].map((label: Label, index) => (
                  <Grid size={4} key={index}>
                    <TextField
                      fullWidth
                      label={label.label}
                      type="number"
                      error={Boolean(errors?.[label.key])}
                      helperText={errors?.[label.key] || ""}
                      value={
                        reportData?.thongTinLaoDong?.[
                          label.key as keyof ThongTinLaoDong
                        ]?.value || ""
                      }
                      onChange={(e) =>
                        setReportData((prevData: ReportDetailModel) => {
                          if (!prevData) return prevData;
                          const newData = {
                            ...prevData,
                            thongTinLaoDong: {
                              ...prevData.thongTinLaoDong,
                              [label.key]: {
                                ...prevData.thongTinLaoDong[
                                  label.key as keyof ThongTinLaoDong
                                ],
                                value: e.target.value || "",
                              },
                            },
                          };

                          return new ReportDetailModel(newData);
                        })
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
                  {
                    label: "Số người chết vì TNLĐ",
                    key: "soNguoiChetViTNLĐ",
                  },
                  {
                    label: "Tổng chi phí cho TNLĐ",
                    key: "tongChiPhiChoTNLĐ",
                  },
                  { label: "Số ngày công vì TNLĐ", key: "soNgayCongViTNLĐ" },
                ].map((label, index) => (
                  <Grid size={4} key={index}>
                    {label.key === "tongChiPhiChoTNLĐ" ? (
                      <NumberFormattedInput
                        label={label.label}
                        value={
                          Number(
                            (
                              reportData.thongTinTaiNanLaoDong?.[
                                label.key as keyof ThongTinTaiNanLaoDong
                              ] as NumericOrStringField
                            )?.value
                          ) || null
                        }
                        onChange={(newValue) => {
                          setReportData((prevData: ReportDetailModel) => {
                            const newSection = {
                              ...prevData.thongTinTaiNanLaoDong,
                              [label.key]: new NumericOrStringField(
                                newValue ?? 0
                              ),
                            };
                            return new ReportDetailModel({
                              ...prevData,
                              thongTinTaiNanLaoDong: newSection,
                            });
                          });
                        }}
                      />
                    ) : (
                      <TextField
                        fullWidth
                        label={label.label}
                        type="number"
                        value={
                          reportData?.thongTinTaiNanLaoDong?.[
                            label.key as keyof ThongTinTaiNanLaoDong
                          ]?.value || ""
                        }
                        error={Boolean(errors?.[label.key])}
                        helperText={errors?.[label.key]}
                        onChange={(e) =>
                          setReportData((prevData: ReportDetailModel) => {
                            if (!prevData) return prevData;
                            const newData = {
                              ...prevData,
                              thongTinTaiNanLaoDong: {
                                ...prevData.thongTinTaiNanLaoDong,
                                [label.key]: {
                                  ...prevData.thongTinTaiNanLaoDong[
                                    label.key as keyof ThongTinTaiNanLaoDong
                                  ],
                                  value: e.target.value || "",
                                },
                              },
                            };
                            return new ReportDetailModel(newData);
                          })
                        }
                      />
                    )}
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
                ].map((item) => {
                  const isCostField =
                    item.key === "tongChiPhiBNNPhatSinhTrongNam";

                  return (
                    <Grid size={4} key={item.key}>
                      {isCostField ? (
                        <NumberFormattedInput
                          label={item.label}
                          value={
                            Number(
                              reportData.benhNgheNghiep[item.key]?.value || ""
                            ) || null
                          }
                          onChange={(newValue) => {
                            setReportData((prevData: ReportDetailModel) => {
                              const newBenhNgheNghiep = {
                                ...prevData.benhNgheNghiep,
                              };
                              newBenhNgheNghiep[item.key] =
                                new NumericOrStringField(newValue ?? 0);

                              return Object.assign({}, prevData, {
                                benhNgheNghiep: newBenhNgheNghiep,
                              });
                            });
                          }}
                        />
                      ) : (
                        <TextField
                          sx={{ width: "100%" }}
                          fullWidth
                          label={item.label}
                          type="number"
                          value={
                            reportData.benhNgheNghiep[item.key]?.value || ""
                          }
                          onChange={(e) =>
                            setReportData((prevData: ReportDetailModel) => {
                              if (!prevData) return prevData;

                              const newBenhNgheNghiep = {
                                ...prevData.benhNgheNghiep,
                              };

                              newBenhNgheNghiep[item.key] =
                                new NumericOrStringField(e.target.value);

                              return new ReportDetailModel({
                                ...prevData,
                                benhNgheNghiep: newBenhNgheNghiep,
                              });
                            })
                          }
                          InputProps={{
                            endAdornment:
                              item.label.includes("chi phí") ||
                              item.label.includes("BNN phát sinh") ? (
                                <InputAdornment
                                  position="end"
                                  sx={styleMillionSx}
                                >
                                  Triệu đồng
                                </InputAdornment>
                              ) : null,
                          }}
                        />
                      )}
                    </Grid>
                  );
                })}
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
                ].map((label, index) => (
                  <Grid size={4} key={index}>
                    <TextField
                      fullWidth
                      label={label.label}
                      type="number"
                      value={
                        reportData?.ketQuaPhanLoaiSucKhoe[
                          label.key as keyof KetQuaPhanLoaiSucKhoe
                        ]?.value || ""
                      }
                      onChange={(e) =>
                        setReportData((prevData: ReportDetailModel) => {
                          if (!prevData) return prevData;
                          const newData = {
                            ...prevData,
                            ketQuaPhanLoaiSucKhoe: {
                              ...prevData.ketQuaPhanLoaiSucKhoe,
                              [label.key]: {
                                ...prevData.ketQuaPhanLoaiSucKhoe[
                                  label.key as keyof KetQuaPhanLoaiSucKhoe
                                ],
                                value: e.target.value,
                              },
                            },
                          };
                          return new ReportDetailModel(newData);
                        })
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
                  ].map((item, index) => (
                    <Grid size={4} key={index}>
                      {[
                        "nhom1",
                        "nhom2",
                        "nhom3",
                        "nhom4",
                        "nhom5",
                        "nhom6",
                      ].includes(item.key) ? (
                        <FractionInput
                          label={item.label}
                          value={
                            (reportData?.huanLuyenVeVeSinhAnToanLaoDong[
                              item.key as keyof HuanLuyenVeVeSinhAnToanLaoDong
                            ] as {
                              numerator: number;
                              denominator: number;
                            }) || {
                              numerator: 0,
                              denominator: 0,
                            }
                          }
                          onChange={(value) =>
                            setReportData((prevData: ReportDetailModel) => {
                              if (!prevData) return prevData;

                              const newData = {
                                ...prevData,
                                huanLuyenVeVeSinhAnToanLaoDong: {
                                  ...prevData.huanLuyenVeVeSinhAnToanLaoDong,
                                  [item.key]: {
                                    numerator: value.numerator ?? 0,
                                    denominator: value.denominator ?? 0,
                                  },
                                },
                              };
                              if (item.key === "nhom3") {
                                const error = validateNhom3(
                                  value,
                                  prevData.huanLuyenVeVeSinhAnToanLaoDong
                                    .tuHuanLuyen,
                                  prevData.huanLuyenVeVeSinhAnToanLaoDong
                                    .thueToChucCungCapDichVuHuanLuyen
                                );
                                setErrors((prev) => ({
                                  ...prev,
                                  nhom3: error,
                                }));
                              }
                              return new ReportDetailModel(newData);
                            })
                          }
                          error={Boolean(errors[item.key])}
                          helperText={errors[item.key]}
                        />
                      ) : (
                        <TextField
                          fullWidth
                          label={item.label}
                          value={
                            Number(
                              reportData?.huanLuyenVeVeSinhAnToanLaoDong?.[
                                item.key as keyof HuanLuyenVeVeSinhAnToanLaoDong
                              ]
                            ) || ""
                          }
                          onChange={(e) =>
                            setReportData((prevData: ReportDetailModel) => {
                              if (!prevData) return prevData;
                              const newData = {
                                ...prevData,
                                huanLuyenVeVeSinhAnToanLaoDong: {
                                  ...prevData.huanLuyenVeVeSinhAnToanLaoDong,
                                  [item.key]: e.target.value || "",
                                },
                              };
                              return new ReportDetailModel(newData);
                            })
                          }
                        />
                      )}
                    </Grid>
                  ))}
                </Grid>

                <Grid size={4}>
                  <NumberFormattedInput
                    label="Tổng chi phí huấn luyện"
                    value={
                      Number(
                        reportData?.huanLuyenVeVeSinhAnToanLaoDong
                          .tongChiPhiHuanLuyen?.value
                      ) || null
                    }
                    onChange={(newValue) => {
                      setReportData((prevData: ReportDetailModel) => {
                        if (!prevData) return prevData;
                        const newData = {
                          ...prevData,
                          huanLuyenVeVeSinhAnToanLaoDong: {
                            ...prevData.huanLuyenVeVeSinhAnToanLaoDong,
                            tongChiPhiHuanLuyen: new NumericOrStringField(
                              newValue || ""
                            ),
                          },
                        };

                        console.log(
                          newData.huanLuyenVeVeSinhAnToanLaoDong
                            .tongChiPhiHuanLuyen.value
                        );
                        return new ReportDetailModel(newData);
                      });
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
                  {
                    label: "Số chưa được kiểm định",
                    key: "soChuaDuocKiemDinh",
                  },
                  { label: "Số đã được khai báo", key: "soDaDuocKhaiBao" },
                  {
                    label: "Số chưa được khai báo",
                    key: "soChuaDuocKhaiBao",
                  },
                ].map((label, index) => (
                  <Grid size={4} key={index}>
                    <TextField
                      fullWidth
                      label={label.label}
                      type="number"
                      error={Boolean(errors?.[label.key])}
                      helperText={errors?.[label.key] || ""}
                      value={
                        reportData?.mayThietBiVatTuNghiemNgatATVSLD[
                          label.key as keyof MayThietBiVatTuNghiemNgatATVSLD
                        ]?.value || ""
                      }
                      onChange={(e) =>
                        setReportData((prevData: ReportDetailModel) => {
                          if (!prevData) return prevData;
                          const newData = {
                            ...prevData,
                            mayThietBiVatTuNghiemNgatATVSLD: {
                              ...prevData.mayThietBiVatTuNghiemNgatATVSLD,
                              [label.key]: {
                                ...prevData.mayThietBiVatTuNghiemNgatATVSLD[
                                  label.key as keyof MayThietBiVatTuNghiemNgatATVSLD
                                ],
                                value: e.target.value,
                              },
                            },
                          };
                          return new ReportDetailModel(newData);
                        })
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
                ].map((label, index) => (
                  <Grid size={4} key={index}>
                    <TextField
                      fullWidth
                      label={label.label}
                      type="number"
                      value={
                        reportData?.thoiGianLamViecThoiGianNghiNgoi[
                          label.key as keyof ThoiGianLamViecThoiGianNghiNgoi
                        ]?.value || ""
                      }
                      onChange={(e) =>
                        setReportData((prevData: ReportDetailModel) => {
                          if (!prevData) return prevData;
                          const newData = {
                            ...prevData,
                            thoiGianLamViecThoiGianNghiNgoi: {
                              ...prevData.thoiGianLamViecThoiGianNghiNgoi,
                              [label.key]: {
                                ...prevData.thoiGianLamViecThoiGianNghiNgoi[
                                  label.key as keyof ThoiGianLamViecThoiGianNghiNgoi
                                ],
                                value: e.target.value,
                              },
                            },
                          };
                          return new ReportDetailModel(newData);
                        })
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
                <Grid size={4}>
                  <TextField
                    fullWidth
                    label="Tổng số người"
                    type="number"
                    value={
                      reportData?.boiDuongChongDocHaiBangHienVat.tongSoNguoi
                        ?.value
                    }
                    onChange={(e) =>
                      setReportData((prevData: ReportDetailModel) => {
                        if (!prevData) return prevData;
                        const newData = {
                          ...prevData,
                          boiDuongChongDocHaiBangHienVat: {
                            ...prevData.boiDuongChongDocHaiBangHienVat,
                            tongSoNguoi: new NumericOrStringField(
                              e.target.value
                            ),
                          },
                        };

                        return new ReportDetailModel(newData);
                      })
                    }
                  />
                </Grid>
                <Grid size={4}>
                  <NumberFormattedInput
                    label="Tổng chi phí quy định tại điểm 10"
                    value={
                      Number(
                        reportData?.boiDuongChongDocHaiBangHienVat
                          .tongChiPhiQuyDinhTaiDiem10?.value || ""
                      ) || null
                    }
                    onChange={(value: number | null) =>
                      setReportData((prevData: ReportDetailModel) => {
                        if (!prevData) return prevData;
                        const newData = {
                          ...prevData,
                          boiDuongChongDocHaiBangHienVat: {
                            ...prevData.boiDuongChongDocHaiBangHienVat,
                            tongChiPhiQuyDinhTaiDiem10:
                              value === null
                                ? new NumericOrStringField("")
                                : new NumericOrStringField(value.toString()),
                          },
                        };
                        return new ReportDetailModel(newData);
                      })
                    }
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
                    value={
                      reportData?.tinhHinhQuanTracMoiTruong
                        .soMauQuanTracMoiTruongLaoDong.value || ""
                    }
                    onChange={(e) =>
                      setReportData((prevData: ReportDetailModel) => {
                        if (!prevData) return prevData;
                        const newData = {
                          ...prevData,
                          tinhHinhQuanTracMoiTruong: {
                            ...prevData.tinhHinhQuanTracMoiTruong,
                            soMauQuanTracMoiTruongLaoDong:
                              new NumericOrStringField(e.target.value),
                          },
                        };
                        return new ReportDetailModel(newData);
                      })
                    }
                  />
                </Grid>
                <Grid size={4}>
                  <TextField
                    fullWidth
                    label="Số mẫu không đạt tiêu chuẩn (Mẫu)"
                    type="number"
                    error={Boolean(errors?.soMauKhongDatTieuChuan)}
                    helperText={errors?.soMauKhongDatTieuChuan || ""}
                    value={
                      reportData?.tinhHinhQuanTracMoiTruong
                        .soMauKhongDatTieuChuan.value || ""
                    }
                    onChange={(e) =>
                      setReportData((prevData: ReportDetailModel) => {
                        if (!prevData) return prevData;
                        const newData = {
                          ...prevData,
                          tinhHinhQuanTracMoiTruong: {
                            ...prevData.tinhHinhQuanTracMoiTruong,
                            soMauKhongDatTieuChuan: new NumericOrStringField(
                              e.target.value
                            ),
                          },
                        };

                        return new ReportDetailModel(newData);
                      })
                    }
                  />
                </Grid>
                <Grid size={4}></Grid>

                <Grid container spacing={2}>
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
                    {
                      label: "Mẫu bụi không đạt (Mẫu/Mẫu)",
                      key: "mauBuiKhongDat",
                    },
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
                  ].map((item) => {
                    return (
                      <Grid size={4} key={item.key}>
                        <FractionInput
                          label={item.label}
                          value={
                            (reportData?.tinhHinhQuanTracMoiTruong[
                              item.key as keyof TinhHinhQuanTracMoiTruong
                            ] as {
                              numerator: number;
                              denominator: number;
                            }) || {
                              numerator: 0,
                              denominator: 0,
                            }
                          }
                          onChange={(val) =>
                            setReportData((prevData: ReportDetailModel) => {
                              if (!prevData) return prevData;

                              const current =
                                prevData.tinhHinhQuanTracMoiTruong;

                              const updated = {
                                ...current,
                                [item.key]: {
                                  numerator: val.numerator ?? 0,
                                  denominator: val.denominator ?? 0,
                                },
                              };

                              // console.log(updated.mauTocDoGioKhongDat);

                              return new ReportDetailModel({
                                ...prevData,
                                tinhHinhQuanTracMoiTruong: updated,
                              });
                            })
                          }
                        />
                      </Grid>
                    );
                  })}
                </Grid>
              </Grid>
            </Section>

            {/* 10. Chi phí thực hiện kế hoạch ATVSLĐ */}
            <Section
              title="10. Chi phí thực hiện kế hoạch ATVSLĐ"
              hidden={true}
            >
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
                    key: "chamSocSucKhoeNguoiLaoDong",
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
                  <Grid size={4} key={item.key}>
                    <NumberFormattedInput
                      label={item.label}
                      value={
                        Number(
                          reportData.chiPhiThucHienKeHoachATVSLD[item.key]
                            ?.value || 0
                        ) || null
                      }
                      onChange={(newValue) => {
                        setReportData((prevData: ReportDetailModel) => {
                          const newChiPhi = {
                            ...prevData.chiPhiThucHienKeHoachATVSLD,
                          };
                          newChiPhi[
                            item.key as keyof ChiPhiThucHienKeHoachATVSLD
                          ] = new NumericOrStringField(newValue || 0);

                          const newData = {
                            ...prevData,
                            chiPhiThucHienKeHoachATVSLD: newChiPhi,
                          };

                          console.log(
                            newData.chiPhiThucHienKeHoachATVSLD
                              .cacBienPhapKyThuatAnToan?.value
                          );
                          return new ReportDetailModel(newData);
                        });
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
                    value={
                      reportData?.toChucCungCapDichVu
                        .tenToChucDichVuATVSLDDuocThue || ""
                    }
                    onChange={(e) =>
                      setReportData((prevData: ReportDetailModel) => {
                        if (!prevData) return prevData;
                        const newData = {
                          ...prevData,
                          toChucCungCapDichVu: {
                            ...prevData.toChucCungCapDichVu,
                            tenToChucDichVuATVSLDDuocThue: e.target.value,
                          },
                        };
                        return new ReportDetailModel(newData);
                      })
                    }
                  />
                </Grid>
                <Grid size={20}>
                  <TextField
                    fullWidth
                    label="Tên tổ chức dịch vụ y tế được thuê"
                    value={
                      reportData?.toChucCungCapDichVu
                        .tenToChucDichVuYTeDuocThue || ""
                    }
                    onChange={(e) =>
                      setReportData((prevData: ReportDetailModel) => {
                        if (!prevData) return prevData;
                        const newData = {
                          ...prevData,
                          toChucCungCapDichVu: {
                            ...prevData.toChucCungCapDichVu,
                            tenToChucDichVuYTeDuocThue: e.target.value,
                          },
                        };
                        return new ReportDetailModel(newData);
                      })
                    }
                  />
                </Grid>
              </Grid>
            </Section>

            {/* 12. Thời điểm tổ chức tiến hành đánh giá định kỳ nguy cơ rủi ro về ATVSLĐ */}
            <Section title="12. Thời điểm tổ chức tiến hành đánh giá định kỳ nguy cơ rủi ro về ATVSLĐ">
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <Grid container spacing={2}>
                  <Grid size={4}>
                    <DatePicker
                      views={["year", "month"]}
                      label="Tháng / Năm"
                      value={
                        reportData.thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD
                          ? dayjs(
                              reportData.thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD
                            )
                          : null
                      }
                      format="MM/YYYY"
                      onChange={(newValue) => {
                        if (newValue) {
                          const selectedDate = (newValue as Dayjs).toDate();
                          setReportData((prevData) => {
                            return new ReportDetailModel({
                              ...prevData,
                              thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD:
                                selectedDate,
                            });
                          });
                        } else {
                          setReportData((prevData) => {
                            return new ReportDetailModel({
                              ...prevData,
                              thoiDiemDanhGiaDinhKyNguyCoRuiRoATVSLD:
                                new Date(),
                            });
                          });
                        }
                      }}
                      maxDate={dayjs(new Date())}
                      enableAccessibleFieldDOMStructure={false}
                      slotProps={{
                        textField: { fullWidth: true },
                      }}
                    />
                  </Grid>
                </Grid>
              </LocalizationProvider>
            </Section>
          </Box>
        </Box>
      </>
    );

  if (isViewDeclare || isView)
    return (
      <>
        <Box
          sx={{
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            width: "100%",
          }}
        >
          {/* Header */}
          <Box sx={boxHeaderSxOut}>
            <Typography sx={typographyHeaderSx}>Báo cáo ATVSLĐ</Typography>

            <Box sx={boxHeaderSxIn}>
              <>
                {!isView && (
                  <Button
                    onClick={() => {
                      router.back();
                    }}
                    variant="contained"
                    sx={buttonNewSaveSx}
                  >
                    Trở về
                  </Button>
                )}
                <Button
                  // sx={{
                  //   height: "36px",
                  //   fontSize: "14px",
                  //   fontWeight: "bold",
                  //   lineHeight: "24px",
                  //   borderRadius: "8px",
                  //   textTransform: "none",
                  //   whiteSpace: "nowrap",
                  //   overflow: "hidden",
                  //   textOverflow: "ellipsis",
                  //   marginRight: "10px",
                  //   corlor: "#919EAB",
                  //   border: "1px solid var(--color-primary)",
                  // }}
                  sx={{ ...buttonNewSaveSx }}
                  onClick={() => {
                    handleCancel();
                  }}
                >
                  Hủy bỏ
                </Button>
                <Tooltip title="Báo cáo sẽ tải lần lưu mới nhất" arrow>
                  <Button
                    onClick={handleDownload}
                    variant="contained"
                    sx={buttonNewSaveSx}
                  >
                    Tải báo cáo
                  </Button>
                </Tooltip>

                {!isView && (
                  <>
                    <Button
                      onClick={() => {
                        handleSave();
                      }}
                      variant="contained"
                      sx={buttonNewSaveSx}
                    >
                      Lưu
                    </Button>

                    <Button
                      onClick={() => {
                        handlComplete();
                      }}
                      variant="contained"
                      sx={buttonNewAddSx}
                    >
                      Hoàn thành
                    </Button>
                  </>
                )}
              </>
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <Box sx={{ width: closeIconWidth }} />

            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              {/* Step 1 */}
              {!isView && (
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
              )}
              {/* Step 2 */}
              {!isView && (
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      bgcolor: `${
                        !isEdit ? "var(--color-primary)" : "#B0BEC5"
                      }`, // Grey for inactive step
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
                      {!isEdit && !isViewDeclare ? <RiCheckDoubleFill /> : 2}
                    </Typography>
                  </Box>
                  <Typography
                    variant="body1"
                    sx={{ color: "#777", whiteSpace: "nowrap" }}
                  >
                    Xem khai báo
                  </Typography>
                </Box>
              )}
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
          {/* <BaoCaoATVSLD
            data={JSON.parse(localStorage.getItem("reportData") as string)}
          /> */}
          {loading ? (
            <Typography textAlign={"center"}>Đang tải dữ liệu...</Typography>
          ) : error ? (
            <Typography color="error">{error}</Typography>
          ) : reportData ? (
            <BaoCaoATVSLD
              data={JSON.parse(localStorage.getItem("reportData") as string)}
            />
          ) : (
            <Typography textAlign={"center"}>
              Không có dữ liệu để hiển thị
            </Typography>
          )}
        </Box>
        <NotificationDialog {...notiProps} />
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
