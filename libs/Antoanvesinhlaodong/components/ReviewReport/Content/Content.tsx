"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  IconButton,
  MenuItem,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
} from "@mui/material";
import { fieldSx, tableCellSx } from "../../Roles/content/Content";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useRouter } from "next/navigation";
import { ReportStatus } from "@libs/shared/core/enums/report-status.enum";
import { Cancel, CheckCircle, Visibility } from "@mui/icons-material";
import ReportService from "@libs/Antoanvesinhlaodong/services/ReportService";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { ReportFilterModel } from "@libs/shared/core/models/report/report-filter.model";
import { tableCellHeadSx } from "../../ReportConfig/Content/Content";
import { useAuth } from "@libs/Antoanvesinhlaodong/Context/AuthContext";
import { ReportEveryModel } from "@libs/shared/core/models/report/report-every.mode";
import LoadingScreen from "../../Dialog/LoadingScreen";
import { PeriodReport } from "@libs/shared/core/enums/period-report.enum";
import NotificationDialog, {
  NotificationDialogProps,
} from "../../Dialog/NotificationDialog";

// Responsive column widths
const widthTableHead = {
  operation: { xs: 80, sm: 88 }, // Responsive widths for different screen sizes
  status: { xs: 120, sm: 162 },
  nameDepartment: { xs: 200, sm: 400 },
  startTime: { xs: 120, sm: 162 },
  endTime: { xs: 120, sm: 162 },
  periodReport: { xs: 100, sm: 120 },
  dayUpdate: { xs: 120, sm: 170 },
  userEdit: { xs: 120, sm: 188 },
};

interface ContentProps {
  year: Date;
}

const Content: React.FC<ContentProps> = ({ year }) => {
  const router = useRouter();
  const { isLoading } = useAuth();

  const [status, setStatus] = useState<ReportStatus | undefined>(undefined);
  const [nameDepartmentSearch, setNameDepartmentSearch] = useState<string>("");
  const [startTimeSearch, setStartTimeSearch] = useState<Date | null>(null);
  const [endTimeSearch, setEndTimeSearch] = useState<Date | null>(null);
  const [periodReportSearch, setPeriodReportSearch] = useState<string>("");
  const [dayUpdateSearch, setDayUpdateSearch] = useState<Date | null>(null);
  const [userEditSearch, setUserEditSearch] = useState<string>("");
  const [notificationDialogProps, setNotificationDialogProps] =
    useState<NotificationDialogProps>({
      open: false,
      onClose: () =>
        setNotificationDialogProps((prev) => ({ ...prev, open: false })),
      type: "success",
      caseType: "Create_Success",
      message: "",
    });

  const [page, setPage] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);
  const [reports, setReports] = useState<PageResponse<ReportEveryModel>>({
    items: [],
    page: 1,
    limit: 10,
    totalPages: 0,
    totalItems: 0,
  });

  const search = async (filter: ReportFilterModel) => {
    try {
      const response = await ReportService.search(filter);
      setReports(response);
    } catch (error) {
      console.error("Failed to search user", error);
      setReports({
        items: [],
        page: 1,
        limit: 10,
        totalPages: 0,
        totalItems: 0,
      });
    }
  };

  useEffect(() => {
    setPage(0);
  }, [
    year,
    status,
    nameDepartmentSearch,
    startTimeSearch,
    endTimeSearch,
    periodReportSearch,
    dayUpdateSearch,
    userEditSearch,
  ]);

  useEffect(() => {
    const filter: ReportFilterModel = {
      page: page + 1,
      limit: limit,
      year: year.getFullYear().toString(),
      departmentId: undefined,
      departmentName: nameDepartmentSearch || undefined,
      period: (periodReportSearch as PeriodReport) || undefined,
      startDate: startTimeSearch || undefined,
      endDate: endTimeSearch || undefined,
      updatedDate: dayUpdateSearch || undefined,
      updatedBy: userEditSearch || undefined,
      status: status || undefined,
    };
    search(filter);
  }, [
    page,
    limit,
    year,
    nameDepartmentSearch,
    startTimeSearch,
    endTimeSearch,
    periodReportSearch,
    dayUpdateSearch,
    userEditSearch,
    status,
  ]);

  const handleViewReportView =
    (id: string, departmentId: string) =>
    async (event: React.MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      router.push(
        `/dashboard/reviewreport/view?id=${id}&departmentId=${departmentId}`
      );
    };

  const handleApprove = async (id: string) => {
    try {
      const response = await ReportService.approve(id);
      if (response) {
        const filter: ReportFilterModel = {
          page: 1,
          limit: 10,
          year: year.getFullYear().toString(),
        };
        search(filter);
        setNotificationDialogProps({
          open: true,
          onClose: () =>
            setNotificationDialogProps((prev) => ({ ...prev, open: false })),
          type: "success",
          caseType: "Update_Success",
          message: "Duyệt thành công",
        });
      }
    } catch (error) {
      console.error("Failed to approve report", error);
      setNotificationDialogProps({
        open: true,
        onClose: () =>
          setNotificationDialogProps((prev) => ({ ...prev, open: false })),
        type: "error",
        caseType: "Fail",
        message: "Duyệt thất bại",
      });
    } finally {
      setTimeout(() => {
        setNotificationDialogProps((prev) => ({ ...prev, open: false }));
      }, 3000);
    }
  };

  const handleReject = async (id: string) => {
    try {
      const response = await ReportService.reject(id);
      if (response) {
        const filter: ReportFilterModel = {
          page: 1,
          limit: 10,
          year: year.getFullYear().toString(),
        };
        search(filter);
        setNotificationDialogProps({
          open: true,
          onClose: () =>
            setNotificationDialogProps((prev) => ({ ...prev, open: false })),
          type: "success",
          caseType: "Update_Success",
          message: "Từ chối thành công",
        });
      }
    } catch (error) {
      console.error("Failed to reject report", error);
      setNotificationDialogProps({
        open: true,
        onClose: () =>
          setNotificationDialogProps((prev) => ({ ...prev, open: false })),
        type: "error",
        caseType: "Fail",
        message: "Từ chối thất bại",
      });
    } finally {
      setTimeout(() => {
        setNotificationDialogProps((prev) => ({ ...prev, open: false }));
      }, 3000);
    }
  };

  return (
    <LoadingScreen isLoading={isLoading}>
      <Box
        sx={{
          width: "100%",
          maxWidth: "100%",
          height: "calc(100vh - 120px)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxSizing: "border-box",
          padding: "0 16px",
        }}
      >
        <TableContainer
          sx={{
            maxHeight: "800px",
            overflowY: "auto",
            overflowX: "auto",
            width: "100%",
            maxWidth: "100%",
            border: "1px solid #e0e0e0",
            height: "100vh",
          }}
        >
          <Table
            stickyHeader
            sx={{
              tableLayout: "auto",
              minWidth: "100%",
              backgroundcolor: "#F4F6F8",
            }}
          >
            <TableHead sx={{ backgroundColor: "#F4F6F8" }}>
              <TableRow sx={{ height: 56 }}>
                <TableCell
                  sx={{
                    ...tableCellHeadSx,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    width: widthTableHead.operation,
                    backgroundColor: "#F4F6F8",
                  }}
                >
                  Thao tác
                </TableCell>
                <TableCell
                  sx={{
                    ...tableCellHeadSx,
                    width: widthTableHead.status,
                    backgroundColor: "#F4F6F8",
                  }}
                >
                  Trạng thái
                </TableCell>
                <TableCell
                  sx={{
                    ...tableCellHeadSx,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    width: widthTableHead.nameDepartment,
                    backgroundColor: "#F4F6F8",
                  }}
                >
                  Tên doanh nghiệp
                </TableCell>
                <TableCell
                  sx={{
                    ...tableCellHeadSx,
                    width: widthTableHead.startTime,
                    backgroundColor: "#F4F6F8",
                  }}
                >
                  Ngày bắt đầu
                </TableCell>
                <TableCell
                  sx={{
                    ...tableCellHeadSx,
                    width: widthTableHead.endTime,
                    backgroundColor: "#F4F6F8",
                  }}
                >
                  Ngày kết thúc
                </TableCell>
                <TableCell
                  sx={{
                    ...tableCellHeadSx,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    width: widthTableHead.periodReport,
                    backgroundColor: "#F4F6F8",
                  }}
                >
                  Kỳ báo cáo
                </TableCell>
                <TableCell
                  sx={{
                    ...tableCellHeadSx,
                    width: widthTableHead.dayUpdate,
                    backgroundColor: "#F4F6F8",
                  }}
                >
                  Ngày cập nhật
                </TableCell>
                <TableCell
                  sx={{
                    ...tableCellHeadSx,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    width: widthTableHead.userEdit,
                    backgroundColor: "#F4F6F8",
                  }}
                >
                  Người chỉnh sửa
                </TableCell>
              </TableRow>
              <TableRow sx={{ height: 56, backgroundColor: "#F4F6F8" }}>
                <TableCell
                  sx={{ ...tableCellHeadSx, backgroundColor: "#F4F6F8" }}
                ></TableCell>
                <TableCell
                  sx={{ ...tableCellHeadSx, backgroundColor: "#F4F6F8" }}
                >
                  <TextField
                    fullWidth
                    select
                    label="Trạng thái"
                    value={status || ""}
                    onChange={(e) =>
                      setStatus(e.target.value as ReportStatus | undefined)
                    }
                    size="small"
                    sx={{
                      maxWidth: widthTableHead.status,
                      backgroundColor: "#ffffff",
                    }}
                  >
                    <MenuItem value="">Tất cả</MenuItem>
                    {Object.entries(ReportStatus).map(([key, value]) => (
                      <MenuItem key={key} value={value}>
                        {value}
                      </MenuItem>
                    ))}
                  </TextField>
                </TableCell>
                <TableCell
                  sx={{ ...tableCellHeadSx, backgroundColor: "#F4F6F8" }}
                >
                  <TextField
                    fullWidth
                    size="small"
                    sx={{
                      ...fieldSx,
                      backgroundColor: "#ffffff",
                      maxWidth: widthTableHead.nameDepartment,
                    }}
                    value={nameDepartmentSearch}
                    onChange={(e) => setNameDepartmentSearch(e.target.value)}
                    FormHelperTextProps={{ sx: { marginBottom: -1 } }}
                  />
                </TableCell>
                <TableCell
                  sx={{ ...tableCellHeadSx, backgroundColor: "#F4F6F8" }}
                >
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      value={startTimeSearch}
                      onChange={(newValue) => {
                        if (newValue) setStartTimeSearch(newValue as Date);
                      }}
                      sx={{
                        ...fieldSx,
                        backgroundColor: "#ffffff",
                        maxWidth: widthTableHead.startTime,
                      }}
                      format="dd/MM/yyyy"
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          size: "small",
                          ...fieldSx,
                        },
                      }}
                    />
                  </LocalizationProvider>
                </TableCell>
                <TableCell
                  sx={{ ...tableCellHeadSx, backgroundColor: "#F4F6F8" }}
                >
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      value={endTimeSearch}
                      onChange={(newValue) => {
                        if (newValue) setEndTimeSearch(newValue as Date);
                      }}
                      sx={{
                        ...fieldSx,
                        backgroundColor: "#ffffff",
                        maxWidth: widthTableHead.endTime,
                      }}
                      format="dd/MM/yyyy"
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          size: "small",
                          ...fieldSx,
                        },
                      }}
                    />
                  </LocalizationProvider>
                </TableCell>
                <TableCell
                  sx={{ ...tableCellHeadSx, backgroundColor: "#F4F6F8" }}
                >
                  <TextField
                    fullWidth
                    select
                    size="small"
                    sx={{
                      ...fieldSx,
                      backgroundColor: "#ffffff",
                      maxWidth: widthTableHead.periodReport,
                    }}
                    value={periodReportSearch}
                    onChange={(e) => setPeriodReportSearch(e.target.value)}
                    FormHelperTextProps={{ sx: { marginBottom: -1 } }}
                  >
                    <MenuItem value=""></MenuItem>
                    <MenuItem value="Cả năm">Cả năm</MenuItem>
                  </TextField>
                </TableCell>
                <TableCell
                  sx={{ ...tableCellHeadSx, backgroundColor: "#F4F6F8" }}
                >
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      value={dayUpdateSearch}
                      onChange={(newValue) => {
                        if (newValue) setDayUpdateSearch(newValue as Date);
                      }}
                      sx={{
                        ...fieldSx,
                        backgroundColor: "#ffffff",
                        maxWidth: widthTableHead.dayUpdate,
                      }}
                      maxDate={new Date()}
                      format="dd/MM/yyyy"
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          size: "small",
                          ...fieldSx,
                        },
                      }}
                    />
                  </LocalizationProvider>
                </TableCell>
                <TableCell
                  sx={{ ...tableCellHeadSx, backgroundColor: "#F4F6F8" }}
                >
                  <TextField
                    fullWidth
                    size="small"
                    sx={{
                      ...fieldSx,
                      backgroundColor: "#ffffff",
                      maxWidth: widthTableHead.userEdit,
                    }}
                    value={userEditSearch}
                    onChange={(e) => setUserEditSearch(e.target.value)}
                    FormHelperTextProps={{ sx: { marginBottom: -1 } }}
                  />
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reports?.items?.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} sx={{ textAlign: "center" }}>
                    Chưa có báo cáo
                  </TableCell>
                </TableRow>
              )}
              {reports?.items?.map((row) => (
                <TableRow key={row.id}>
                  <TableCell
                    sx={{
                      ...tableCellSx,
                      padding: "8px",
                      "&:hover": { color: "var(--color-primary)" },
                    }}
                  >
                    <Stack direction="row">
                      <IconButton
                        size="small"
                        sx={{
                          ...tableCellSx,
                          color: "#919EABCC",
                          width: 34,
                          height: 34,
                          cursor: "pointer",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          "&:hover": { color: "var(--color-primary)" },
                        }}
                        onClick={handleViewReportView(
                          row.id,
                          row?.department?.id
                        )}
                      >
                        <Visibility />
                      </IconButton>
                      {row.status === ReportStatus.REVIEW && (
                        <>
                          <IconButton
                            color="success"
                            onClick={() => handleApprove(row.id)}
                          >
                            <CheckCircle />
                          </IconButton>
                          <IconButton
                            color="error"
                            onClick={() => handleReject(row.id)}
                          >
                            <Cancel />
                          </IconButton>
                        </>
                      )}
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ ...tableCellSx }}>{row.status}</TableCell>
                  <TableCell sx={{ ...tableCellSx }}>
                    {row?.department?.name}
                  </TableCell>
                  <TableCell sx={{ ...tableCellSx }}>
                    {row?.reportConfig?.startDate
                      ? new Date(row.reportConfig.startDate).toLocaleDateString(
                          "vi-VN"
                        )
                      : "--"}
                  </TableCell>
                  <TableCell sx={{ ...tableCellSx }}>
                    {row?.reportConfig?.endDate
                      ? new Date(row.reportConfig.endDate).toLocaleDateString(
                          "vi-VN"
                        )
                      : "--"}
                  </TableCell>
                  <TableCell sx={{ ...tableCellSx }}>
                    {row?.reportConfig?.period}
                  </TableCell>
                  <TableCell sx={{ ...tableCellSx }}>
                    {row?.updatedDate
                      ? new Date(row.updatedDate).toLocaleDateString("vi-VN")
                      : "--"}
                  </TableCell>
                  <TableCell sx={{ ...tableCellSx }}>
                    {row?.updatedBy}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            mt: 2,
          }}
        >
          <TablePagination
            component="div"
            count={reports?.totalItems || 0}
            page={page}
            rowsPerPage={limit}
            onPageChange={(_, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => setLimit(Number(e.target.value))}
            rowsPerPageOptions={[5, 10, 25, 50]}
            labelRowsPerPage="Số hàng mỗi trang"
          />
        </Box>
      </Box>
      <NotificationDialog {...notificationDialogProps} />
    </LoadingScreen>
  );
};

export default Content;
