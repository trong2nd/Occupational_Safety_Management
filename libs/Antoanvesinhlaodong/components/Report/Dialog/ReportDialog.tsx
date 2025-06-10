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
import { ReportModel } from "@libs/shared/core/models/fake/report/report.model";
import React from "react";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useRouter, useSearchParams } from "next/navigation";
const dialogTitleSx = {
  fontWeight: 600,
  fontSize: "20px",
  lineHeight: "24px",
  color: "#212B36",
  m: 0,
  p: 2,
};

interface ReportDialogProps {
  open: boolean;
  onClose: () => void;
  onCreateSuccess: (newReport: ReportModel) => void;
}
const ReportDialog: React.FC<ReportDialogProps> = ({ open, onClose }) => {
  const router = useRouter();

  const searchParams = useSearchParams();

  const isCreate = searchParams.get("add") !== null;
  const isEdit = searchParams.get("edit") !== null;

  const [reportName, setReportName] = useState<string>("");
  const [year, setYear] = useState<Date>(new Date());
  const [period, setPeriod] = useState<string>("");
  const [startDate, setStartDate] = useState<Date>(new Date());
  const [endDate, setEndDate] = useState<Date>(new Date());
  const [status, setStatus] = useState<string>("Active");

  const [errors, setErrors] = useState<{
    reportname?: string;
    year?: string;
    period?: string;
  }>({});

  useEffect(() => {
    if (open) {
      setReportName("");
      setPeriod("");
      setErrors({}); // Clear any previous errors
    }
  }, [open]);

  const handleDialogClose = () => {
    router.push("/dashboard/reports");
    setReportName("");
    setPeriod("");

    onClose();
  };

  const handleSave = async () => {
    const newErrors: {
      reportname?: string;
      year?: string;
      period?: string;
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

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (isEdit) console.log("Edit");
    if (isCreate) console.log("Create");

    // const newReport: ReportModel = {
    //   reportname: reportName,
    //   year: year,
    //   period: period,
    // };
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
                  FormHelperTextProps={{ sx: { marginBottom: -1 } }}
                >
                  <MenuItem value="rm1">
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
                    views={["year"]} // Add this line to specify only year view
                    format="yyyy" // Change the format to display only the year
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        size: "small",
                        error: Boolean(errors.year),
                        helperText: errors.year,
                        required: true,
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
                  FormHelperTextProps={{ sx: { marginBottom: -1 } }}
                >
                  <MenuItem value="rp1">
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
                    maxDate={new Date()}
                    format="dd/MM/yyyy"
                    slotProps={{
                      textField: { fullWidth: true, size: "small" },
                    }}

                    //   disabled={isView}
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
                    maxDate={new Date()}
                    format="dd/MM/yyyy"
                    slotProps={{
                      textField: { fullWidth: true, size: "small" },
                    }}

                    //   disabled={isView}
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
    </>
  );
};

export default ReportDialog;
