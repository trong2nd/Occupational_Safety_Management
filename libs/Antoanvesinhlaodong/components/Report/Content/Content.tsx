"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  IconButton,
  // MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  // TextField,
} from "@mui/material";

import { boxSx, tableCellSx } from "../../Roles/content/Content";

// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useRouter } from "next/navigation";
import { ReportStatus } from "@libs/shared/core/enums/report-status.enum";

import { Edit, Visibility } from "@mui/icons-material";

import ReportService from "@libs/Antoanvesinhlaodong/services/ReportService";

import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { ReportFilterModel } from "@libs/shared/core/models/report/report-filter.model";

import { tableCellHeadSx } from "../../ReportConfig/Content/Content";

import { useAuth } from "@libs/Antoanvesinhlaodong/Context/AuthContext";
import { ReportEveryModel } from "@libs/shared/core/models/report/report-every.mode";
import LoadingScreen from "../../Dialog/LoadingScreen";
import { isNextEndDateOfBussinessDay, isTodayWithinRangeRaw } from "@/utils";
import { ReportDetailModel } from "@libs/shared/core/models/mock/report/report-detail.model";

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

interface ContentProps {
  year: Date;
}
const Content: React.FC<ContentProps> = ({ year }) => {
  const router = useRouter();

  const { user, isLoading } = useAuth();

  // const [status, setStatus] = useState<ReportStatus>(ReportStatus.WAITING);
  // const [nameDepartmentSearch, setNameDepartmentSearch] = useState<string>("");
  // const [startTimeSearch, setStartTimeSearch] = useState<Date | null>(null);
  // const [endTimeSearch, setEndTimeSearch] = useState<Date | null>(null);
  // const [periodReportSearch, setPeriodReportSearch] = useState<string>("");
  // const [dayUpdateSearch, setDayUpdateSearch] = useState<Date | null>(null);
  // const [userEditSearch, setUserEditSearch] = useState<string>("");

  const [reports, setReports] = useState<PageResponse<ReportEveryModel>>({
    items: [],
    page: 1,
    limit: 10,
    totalPages: 0,
    totalItems: 0,
  });

  useEffect(() => {
    const storedYear = localStorage.getItem("year");

    if (storedYear && storedYear !== "null") {
      const year = JSON.parse(storedYear);
      const date = new Date(`${year}-01-01T00:00:00`);
      const yearString = date.getFullYear().toString();
      // console.log("Using year from local storage:", yearString);

      if (user?.departmentId)
        search(new ReportFilterModel(user?.departmentId as string, yearString));
    } else {
      // console.log("No year found in local storage");

      if (user?.departmentId)
        search(
          new ReportFilterModel(
            user?.departmentId as string,
            year.getFullYear().toString()
          )
        );
    }
  }, [year, user?.departmentId]);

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

  const getReportById = async (id: string) => {
    try {
      const response = await ReportService.getDetail(id);
      return response;
    } catch (error) {
      console.error("Failed to get user", error);
      return null;
    }
  };

  const handleViewReport =
    (id: string) => async (event: React.MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();

      const report = await getReportById(id);

      if (!report) {
        console.error("Failed to get report with id:", id);
        return;
      }

      const planObject = ReportDetailModel.fromDto_Test(
        report.detail
      ).toPlainObject();

      localStorage.setItem("reportData", JSON.stringify(planObject));
      router.push(`/dashboard/reports/viewdeclare?id=${id}&review=true`);
    };

  const handleEditReport =
    (id: string) => (event: React.MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      router.push(`/dashboard/reports/edit?id=${id}`);
    };

  return (
    <>
      <LoadingScreen isLoading={isLoading}>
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

                  <TableCell
                    sx={tableCellHeadSx}
                    width={widthTableHead.endTime}
                  >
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

                {/* <TableRow sx={{ height: 56 }}>
                  <TableCell
                    sx={{ ...tableCellHeadSx }}
                    width={widthTableHead.operation}
                  ></TableCell>

                  <TableCell sx={tableCellHeadSx} width={widthTableHead.status}>
                    <TextField
                      fullWidth
                      select
                      label="Trạng thái"
                      value={status}
                      onChange={(e) =>
                        setStatus(e.target.value as ReportStatus)
                      }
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
                      disabled={true}
                    ></TextField>
                  </TableCell>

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
                            disabled: true,
                          },
                        }}
                      />
                    </LocalizationProvider>
                  </TableCell>

                  <TableCell
                    sx={tableCellHeadSx}
                    width={widthTableHead.endTime}
                  >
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
                            disabled: true,
                          },
                        }}
                      />
                    </LocalizationProvider>
                  </TableCell>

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
                      FormHelperTextProps={{ sx: { marginBottom: -1 } }}
                      disabled={true}
                    >
                      <MenuItem value=""></MenuItem>
                      <MenuItem value="Cả năm">
                        <em>Cả năm</em>
                      </MenuItem>
                    </TextField>
                  </TableCell>

                  <TableCell
                    sx={tableCellHeadSx}
                    width={widthTableHead.endTime}
                  >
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
                        disabled={true}
                      />
                    </LocalizationProvider>
                  </TableCell>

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
                      disabled={true}
                    ></TextField>
                  </TableCell>
                </TableRow> */}
              </TableHead>

              <TableBody>
                {/* Chưa có báo cáo */}
                {reports?.items?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={10} sx={{ textAlign: "center" }}>
                      Chưa có báo cáo
                    </TableCell>
                  </TableRow>
                )}

                {/* Chưa  đến ngày báo  cáo */}
                {reports?.items?.map((row) => {
                  const isAfterDepartmentCreate = !isNextEndDateOfBussinessDay(
                    row.department.createdAt,
                    row.reportConfig.endDate
                  );

                  const active = row.reportConfig.active;

                  const expired = isTodayWithinRangeRaw(
                    row.reportConfig.startDate.toString(),
                    row.reportConfig.endDate.toString()
                  );

                  const isComplete = row.status === ReportStatus.COMPLETED;
                  // console.log(expired);

                  return (
                    <React.Fragment key={row.id}>
                      {isAfterDepartmentCreate && active ? (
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
                            {expired && !isComplete ? (
                              <IconButton
                                size="small"
                                sx={{
                                  ...tableCellSx,
                                  color: "#919EABCC",
                                  width: 34,
                                  height: 34,
                                  cursor: "pointer",
                                  "&:hover": {
                                    color: "var(--color-primary)",
                                  },
                                }}
                                onClick={handleEditReport(row.id)}
                              >
                                <Edit />
                              </IconButton>
                            ) : (
                              <></>
                            )}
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
                            {row.department.name}
                          </TableCell>

                          <TableCell
                            sx={tableCellSx}
                            width={widthTableHead.startTime}
                          >
                            {row?.reportConfig?.startDate
                              ? new Date(
                                  row.reportConfig.startDate
                                ).toLocaleDateString("vi-VN")
                              : "--"}
                          </TableCell>

                          <TableCell
                            sx={tableCellSx}
                            width={widthTableHead.endTime}
                          >
                            {row?.reportConfig?.endDate
                              ? new Date(
                                  row.reportConfig.endDate
                                ).toLocaleDateString("vi-VN")
                              : "--"}
                          </TableCell>

                          <TableCell
                            sx={tableCellSx}
                            width={widthTableHead.periodReport}
                          >
                            {row?.reportConfig?.period}
                          </TableCell>

                          <TableCell
                            sx={tableCellSx}
                            width={widthTableHead.dayUpdate}
                          >
                            {row?.updatedDate
                              ? new Date(row.updatedDate).toLocaleDateString(
                                  "vi-VN"
                                )
                              : "--"}
                          </TableCell>

                          <TableCell
                            sx={tableCellSx}
                            width={widthTableHead.userEdit}
                          >
                            {row?.updatedBy}
                          </TableCell>
                        </TableRow>
                      ) : (
                        <></>
                      )}
                    </React.Fragment>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </LoadingScreen>
    </>
  );
};

export default Content;
