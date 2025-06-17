"use client";

import { useEffect, useState } from "react";
import {
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Button,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import React from "react";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useRouter, useSearchParams } from "next/navigation";
import { ReportConfigModel } from "@libs/shared/core/models/report-config/report-config.model";
// import { CreateReportConfigModel } from "@libs/shared/core/models/report-config/create-report-config.model";
import ReportConfigService from "@libs/Antoanvesinhlaodong/services/ReportConfigService";
import { PeriodReport } from "@libs/shared/core/enums/period-report.enum";
import NotificationDialog, {
  FieldCase,
  FieldType,
} from "../../Dialog/NotificationDialog";
// import ReportService from "@libs/Antoanvesinhlaodong/services/ReportConfigService";

const dialogTitleSx = {
  fontWeight: 600,
  fontSize: "20px",
  lineHeight: "24px",
  color: "#212B36",
  m: 0,
  p: 2,
};

interface ReportConfigDialogProps {
  open: boolean;
  onClose: () => void;
  onCreateSuccess: (newReport: ReportConfigModel) => void;
}
const ReportConfigDialog: React.FC<ReportConfigDialogProps> = ({
  open,
  onClose,
  onCreateSuccess,
}) => {
  const router = useRouter();

  const searchParams = useSearchParams();

  const id = searchParams.get("id");

  const isCreate = searchParams.get("add") !== null;
  const isEdit = searchParams.get("edit") !== null;

  const [reportName, setReportName] = useState<string>("");
  const [year, setYear] = useState<Date | null>(null);

  const [period, setPeriod] = useState<string>("");
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [status, setStatus] = useState<string>("Active");

  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [type, setType] = useState<FieldType>("success");
  const [FieldCase, setCase] = useState<FieldCase>("Create_Success");
  const [message, setMessage] = useState<string>("");

  const notificationDialogProps = {
    open: openDialog,
    onClose: () => setOpenDialog(false),
    type: type,
    caseType: FieldCase,
    message: message,
  };

  const [errors, setErrors] = useState<{
    reportname?: string;
    year?: string;
    period?: string;
    startDate?: string;
  }>({});
  useEffect(() => {
    if (openDialog) {
      setTimeout(() => {
        setOpenDialog(false);
      }, 3000);
    }
  }, [openDialog]);

  useEffect(() => {
    if (isEdit && open && id) {
      console.log("Edit");
      getReport(id!);
    }
    if (isCreate && open) {
      console.log("Create");
      setReportName("");
      setPeriod("");
      setErrors({}); // Clear any previous errors
    }
  }, [open, isCreate, isEdit, id]);

  useEffect(() => {
    if (reportName.trim()) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        reportname: "",
      }));
    }
  }, [reportName]);

  useEffect(() => {
    if (period.trim()) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        period: "",
      }));
    }
  }, [period]);

  useEffect(() => {
    if (!year) return;

    if (isCreate) {
      const delayDebounce = setTimeout(async () => {
        const isYearExist = await ReportConfigService.checkYear(
          Number(year?.getFullYear())
        );

        const notice = isYearExist ? "Năm đã tồn tại" : "";

        setErrors((prev) => ({ ...prev, year: notice }));
      }, 500);

      return () => clearTimeout(delayDebounce);
    }
  }, [year]);

  useEffect(() => {
    if (startDate > endDate) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        startDate: "Ngày bắt đầu phải trước ngày kết thúc",
      }));
    } else {
      setErrors((prevErrors) => ({
        ...prevErrors,
        startDate: "",
      }));
    }
  }, [startDate, endDate]);

  const getReport = async (id: string) => {
    try {
      const response = await ReportConfigService.getById(id);

      console.log(response);
      setReportName(response.name);
      setYear(new Date(response.year));
      setPeriod(response.period);
      setStartDate(new Date(response.startDate));
      setEndDate(new Date(response.endDate));
      setStatus(response.active ? "Active" : "Inactive");
    } catch (error) {
      console.error("Failed to get report with id:", error);

      setReportName("Báo cáo ATVSLD");
      setYear(new Date("2025"));
      setPeriod("Cả năm");
      setStartDate(new Date("2024-01-01"));
      setEndDate(new Date("2024-12-31"));
      setStatus("Active");
    }
  };

  const handleDialogClose = () => {
    router.push("/dashboard/reportconfiguration");
    setReportName("");
    setPeriod("");
    setYear(null);
    setStartDate(new Date());
    setEndDate(new Date());
    setErrors({});

    onClose();
  };

  const handleSave = async () => {
    const newErrors: {
      reportname?: string;
      year?: string;
      period?: string;
      startDate?: string;
    } = {};

    if (!reportName) {
      newErrors.reportname = "Report name không được trống";
    }

    if (!year) {
      newErrors.year = "Year không được trống";
    }

    if (!period) {
      newErrors.period = "Period  không được trống";
    }

    if (startDate > endDate) {
      newErrors.startDate = "Ngày bắt đầu phải trước ngày kết thúc";
    }

    if (!isEdit) {
      if (!year || year === null) {
        newErrors.year = "Year không được trống";
      } else {
        const isYearExist = await ReportConfigService.checkYear(
          Number(year?.getFullYear())
        );

        const notice = isYearExist ? "Năm đã tồn tại" : "";

        if (notice) {
          newErrors.year = notice;
        }
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (isCreate) {
      const response = await ReportConfigService.create({
        name: reportName,
        year: `${year?.getFullYear() ?? 0}`,
        period: period as PeriodReport,
        startDate: startDate,
        endDate: endDate,
        active: status === "Active" ? true : false,
      });
      console.log(response);

      onCreateSuccess(response);

      handleDialogClose();

      setCase("Create_Success");
      setType("success");
      setMessage("Thêm cấu hình báo cáo thành công");
      setOpenDialog(true);
    }

    if (isEdit) {
      const response = await ReportConfigService.update(id!, {
        startDate: startDate,
        endDate: endDate,
        active: status === "Active" ? true : false,
      });

      console.log(response);

      onCreateSuccess(response);

      handleDialogClose();

      setCase("Update_Success");
      setType("success");
      setMessage("Chỉnh sửa cấu hình báo cáo thành công");
      setOpenDialog(true);
    }
  };

  return (
    <>
      <Dialog open={open}>
        <DialogTitle sx={dialogTitleSx}>
          {isCreate ? "Thêm mới" : "Chỉnh sửa"}
        </DialogTitle>
        <DialogContent>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid size={12}>
                <TextField
                  fullWidth
                  label="Report Name"
                  required
                  select
                  size="small"
                  value={reportName}
                  onChange={(e) => setReportName(e.target.value)}
                  error={Boolean(errors.reportname)}
                  helperText={errors.reportname}
                  FormHelperTextProps={{ sx: { marginBottom: -2 } }}
                  disabled={isEdit}
                >
                  <MenuItem value="Báo cáo ATVSLD">
                    <em>Báo cáo ATVSLD</em>
                  </MenuItem>
                </TextField>
              </Grid>

              <Grid size={6}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    label="Year"
                    value={year}
                    onChange={(newValue) => {
                      if (newValue) setYear(newValue as Date);
                    }}
                    maxDate={new Date()}
                    views={["year"]}
                    format="yyyy"
                    disabled={isEdit}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        size: "small",
                        error: Boolean(errors.year),
                        helperText: errors.year,
                        required: true,
                        sx: { marginBottom: -2 },
                      },
                    }}
                  />
                </LocalizationProvider>
              </Grid>

              <Grid size={6}>
                <TextField
                  fullWidth
                  select
                  required
                  value={period}
                  label="Reporting period"
                  size="small"
                  onChange={(e) => setPeriod(e.target.value)}
                  error={Boolean(errors.period)}
                  helperText={errors.period}
                  FormHelperTextProps={{ sx: { marginBottom: -2 } }}
                  disabled={isEdit}
                >
                  <MenuItem value="Cả năm">
                    <em>Cả năm</em>
                  </MenuItem>
                </TextField>
              </Grid>

              <Grid size={6}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    label="Start Date"
                    value={startDate}
                    onChange={(newValue) => {
                      if (newValue) setStartDate(newValue as Date);
                    }}
                    // maxDate={endDate}
                    format="dd/MM/yyyy"
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        size: "small",

                        error: Boolean(errors.startDate),
                        helperText: errors.startDate,
                        required: true,
                        sx: { marginBottom: -2 },
                      },
                    }}
                  />
                </LocalizationProvider>
              </Grid>

              <Grid size={6}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    label="Finish Date"
                    value={endDate}
                    onChange={(newValue) => {
                      if (newValue) setEndDate(newValue as Date);
                    }}
                    // minDate={startDate}
                    format="dd/MM/yyyy"
                    slotProps={{
                      textField: { fullWidth: true, size: "small" },
                    }}
                    // disabled={isView}
                  />
                </LocalizationProvider>
              </Grid>

              <Grid size={12}>
                <FormControl fullWidth>
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={status}
                    label="Status"
                    onChange={(e) => setStatus(e.target.value)}
                  >
                    <MenuItem value="Active">Active</MenuItem>
                    <MenuItem value="Inactive">Inactive</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </LocalizationProvider>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleDialogClose}
            sx={{ textTransform: "none", color: "var(--color-primary)" }}
          >
            Hủy
          </Button>
          <Button
            variant="contained"
            onClick={handleSave}
            sx={{
              textTransform: "none",
              backgroundColor: "var(--color-primary)",
            }}
          >
            Lưu
          </Button>
        </DialogActions>
      </Dialog>
      <NotificationDialog {...notificationDialogProps} />
    </>
  );
};

export default ReportConfigDialog;
