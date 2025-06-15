"use client";
import React, { useState } from "react";
import {
  Box,
  IconButton,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
} from "@mui/material";

import { boxSx, fieldSx, tableCellSx } from "../../Roles/content/Content";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
// import { ReportModel } from "@libs/shared/core/models/fake/reportconfig/report.model";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { useRouter } from "next/navigation";
import { tableCellHeadSx } from "../../ReportConfig/Content/Content";
import { ReportStatus } from "@libs/shared/core/models/fake/enums/report-status.enum";
import { v4 as uuidv4 } from "uuid";
import { ReportModel } from "@libs/shared/core/models/fake/report/report.model";
import { Edit, Visibility } from "@mui/icons-material";

const widthTableHead = {
  operation: 88,
  status: 162,
  nameDepartment: 400,
  startTime: 162,
  endTime: 162,
  periodReport: 120,
  dayUpdate: 170,
  userEdit: 188,
};
const Content = () => {
  const router = useRouter();

  const [status, setStatus] = useState<ReportStatus>(
    ReportStatus.PENDING_REPORT
  );
  const [nameDepartmentSearch, setNameDepartmentSearch] = useState<string>("");
  const [startTimeSearch, setStartTimeSearch] = useState<Date | null>(null);
  const [endTimeSearch, setEndTimeSearch] = useState<Date | null>(null);
  const [periodReportSearch, setPeriodReportSearch] = useState<string>("");
  const [dayUpdateSearch, setDayUpdateSearch] = useState<Date | null>(null);
  const [userEditSearch, setUserEditSearch] = useState<string>("");

  const reportData: ReportModel[] = Array.from({ length: 15 }, (_, i) => ({
    id: uuidv4(),
    name: `Báo cáo ATVSLĐ`,
    status: Object.values(ReportStatus)[i % 3], // luân phiên giữa 3 trạng thái
    startTime: new Date(2025, 5, 1 + i),
    endTime: new Date(2025, 5, 10 + i),
    period: `Cả năm`,
    dayUpdate: new Date(),
    userEdit: `user-${i + 1}`,
  }));
  const [reports, setReports] = useState<PageResponse<ReportModel>>({
    items: reportData,
    page: 1,
    limit: 10,
    totalPages: 22,
    totalItems: reportData.length,
  });

  const handleViewReport =
    (id: string) => (event: React.MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      router.push(`/dashboard/reports?view&id=${id}`);
    };

  const handleEditReport =
    (id: string) => (event: React.MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      router.push(`/dashboard/reports?edit&id=${id}`);
    };

  return (
    <>
      <Box sx={boxSx}>
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: "#F4F6F8" }}>
              <TableRow sx={{ height: 56 }}>
                <TableCell
                  sx={{
                    ...tableCellHeadSx,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                  width={widthTableHead.operation}
                  // padding="checkbox"
                >
                  Thao tác
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.status}>
                  Trạng thái
                </TableCell>

                <TableCell
                  sx={{
                    ...tableCellHeadSx,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                  width={widthTableHead.nameDepartment}
                >
                  Tên doanh nghiệp
                </TableCell>

                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.startTime}
                >
                  Ngày bắt đầu
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.endTime}>
                  Ngày kết thúc
                </TableCell>

                <TableCell
                  sx={{
                    ...tableCellHeadSx,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                  width={widthTableHead.periodReport}
                >
                  Kỳ báo cáo
                </TableCell>

                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.dayUpdate}
                >
                  Ngày cập nhật
                </TableCell>

                <TableCell
                  sx={{
                    ...tableCellHeadSx,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                  width={widthTableHead.userEdit}
                >
                  Người chỉnh sửa
                </TableCell>
              </TableRow>

              <TableRow sx={{ height: 56 }}>
                {/* Thao tác */}
                <TableCell
                  sx={{ ...tableCellHeadSx }}
                  width={widthTableHead.operation}
                ></TableCell>

                {/*Trạng thái */}
                <TableCell sx={tableCellHeadSx} width={widthTableHead.status}>
                  <TextField
                    fullWidth
                    select
                    label="Trạng thái"
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ReportStatus)}
                    size="small"
                    sx={{
                      width: widthTableHead.status,
                      backgroundColor: "#ffffff",
                    }}
                  >
                    {Object.entries(ReportStatus).map(([key, value]) => (
                      <MenuItem key={key} value={value}>
                        {value}
                      </MenuItem>
                    ))}
                  </TextField>
                </TableCell>

                {/* Tên báo cáo */}
                <TableCell
                  sx={{ ...tableCellHeadSx }}
                  width={widthTableHead.nameDepartment}
                >
                  <TextField
                    fullWidth
                    size="small"
                    sx={{ ...fieldSx, backgroundColor: "#ffffff" }}
                    value={nameDepartmentSearch}
                    onChange={(e) => setNameDepartmentSearch(e.target.value)}
                    FormHelperTextProps={{ sx: { marginBottom: -1 } }}
                  ></TextField>
                </TableCell>

                {/* Thời gian bắt đầu  */}
                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.startTime}
                >
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      value={startTimeSearch}
                      onChange={(newValue) => {
                        if (newValue) setStartTimeSearch(newValue as Date);
                      }}
                      sx={{ ...fieldSx, backgroundColor: "#ffffff" }}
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
                {/* Thời gian kết thúc */}
                <TableCell sx={tableCellHeadSx} width={widthTableHead.endTime}>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      value={endTimeSearch}
                      onChange={(newValue) => {
                        if (newValue) setEndTimeSearch(newValue as Date);
                      }}
                      sx={{ ...fieldSx, backgroundColor: "#ffffff" }}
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

                {/* Kỳ báo cáo */}
                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.periodReport}
                >
                  <TextField
                    fullWidth
                    select
                    size="small"
                    sx={{
                      ...fieldSx,
                      backgroundColor: "#ffffff",
                      width: widthTableHead.periodReport,
                    }}
                    value={periodReportSearch}
                    onChange={(e) => setPeriodReportSearch(e.target.value)}
                    // error={Boolean(errors.period)}
                    // helperText={errors.period}
                    FormHelperTextProps={{ sx: { marginBottom: -1 } }}
                  >
                    <MenuItem value=""></MenuItem>
                    <MenuItem value="rp1">
                      <em>Cả năm</em>
                    </MenuItem>
                  </TextField>
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.endTime}>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      value={dayUpdateSearch}
                      onChange={(newValue) => {
                        if (newValue) setDayUpdateSearch(newValue as Date);
                      }}
                      sx={{ ...fieldSx, backgroundColor: "#ffffff" }}
                      maxDate={new Date()}
                      format="dd/MM/yyyy"
                      slotProps={{
                        textField: {
                          fullWidth: true,
                          size: "small",
                          ...fieldSx,
                        },
                      }}

                      //   disabled={isView}
                    />
                  </LocalizationProvider>
                </TableCell>

                {/* Người chỉnh sửa */}
                <TableCell
                  sx={{ ...tableCellHeadSx }}
                  width={widthTableHead.userEdit}
                >
                  <TextField
                    fullWidth
                    size="small"
                    sx={{ ...fieldSx, backgroundColor: "#ffffff" }}
                    value={userEditSearch}
                    onChange={(e) => setUserEditSearch(e.target.value)}
                    FormHelperTextProps={{ sx: { marginBottom: -1 } }}
                  ></TextField>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {reports?.items?.map((row) => {
                return (
                  <TableRow key={row.id}>
                    <TableCell
                      width={widthTableHead.operation}
                      sx={{
                        ...tableCellSx,
                        padding: "8px",
                      }}
                    >
                      <IconButton
                        size="small"
                        sx={{
                          ...tableCellSx,
                          color: "#919EABCC",
                          width: 34,
                          height: 34,
                          cursor: "pointer",
                          "&:hover": { color: "var(--color-primary)" },
                        }}
                        onClick={handleViewReport(row.id)}
                      >
                        <Visibility />
                      </IconButton>
                      <IconButton
                        size="small"
                        sx={{
                          ...tableCellSx,
                          color: "#919EABCC",
                          width: 34,
                          height: 34,
                          cursor: "pointer",
                          "&:hover": { color: "var(--color-primary)" },
                        }}
                        onClick={handleEditReport(row.id)}
                      >
                        <Edit />
                      </IconButton>
                    </TableCell>

                    <TableCell
                      sx={{
                        ...tableCellSx,
                      }}
                      width={widthTableHead.status}
                    >
                      {row.status}
                    </TableCell>

                    <TableCell
                      sx={tableCellSx}
                      width={widthTableHead.nameDepartment}
                    >
                      {row.name}
                    </TableCell>

                    <TableCell
                      sx={tableCellSx}
                      width={widthTableHead.startTime}
                    >
                      {row.startTime?.toLocaleDateString("vi-VN")}
                    </TableCell>

                    <TableCell sx={tableCellSx} width={widthTableHead.endTime}>
                      {row.endTime?.toLocaleDateString("vi-VN")}
                    </TableCell>

                    <TableCell
                      sx={tableCellSx}
                      width={widthTableHead.periodReport}
                    >
                      {row.period}
                    </TableCell>

                    <TableCell
                      sx={tableCellSx}
                      width={widthTableHead.dayUpdate}
                    >
                      {row.dayUpdate?.toLocaleDateString("vi-VN")}
                    </TableCell>

                    <TableCell sx={tableCellSx} width={widthTableHead.userEdit}>
                      {row.userEdit}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
          }}
        >
          <TablePagination
            component="div"
            count={reports?.totalItems || 0}
            page={reports.page}
            onPageChange={(_, newPage) => {
              console.log(newPage);
              setReports((prev) => ({ ...prev, page: newPage }));
            }}
            rowsPerPage={10}
            onRowsPerPageChange={(e) => {
              setReports((prev) => ({
                ...prev,
                limit: Number(e.target.value),
              }));
              setReports((prev) => ({ ...prev, page: 0 }));
            }}
            rowsPerPageOptions={[5, 10, 25, 50]}
            labelRowsPerPage="Số hàng mỗi trang"
          />
        </Box>

        {/* <ReportConfigDialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          onCreateSuccess={() => {}}
        /> */}
      </Box>
    </>
  );
};

export default Content;
