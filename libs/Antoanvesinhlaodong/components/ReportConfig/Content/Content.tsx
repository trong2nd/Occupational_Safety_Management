"use client";
import {
  Autocomplete,
  Box,
  // Button,
  MenuItem,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { boxSx, fieldSx, tableCellSx } from "../../Roles/content/Content";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import CreateIcon from "@mui/icons-material/Create";
import { useRouter } from "next/navigation";
import ReportConfigDialog from "../Dialog/ReportConfigDialog";
import ReportConfigService from "@libs/Antoanvesinhlaodong/services/ReportConfigService";
import { ReportConfigFilterModel } from "@libs/shared/core/models/report-config/report-config-filter.model";
import { ReportConfigModel } from "@libs/shared/core/models/report-config/report-config.model";
import { PeriodReport } from "@libs/shared/core/enums/period-report.enum";

import { formatInTimeZone } from "date-fns-tz";
import { set } from "lodash";

export const tableCellHeadSx = {
  fontSize: "14px",
  fontWeight: "bold",
  color: "#637381",
  lineheight: "20px",
  margin: "5px",
};
const widthTableHead = {
  operation: 93,
  yearReport: 115,
  nameReport: 300,
  periodReport: 180,
  startTime: 200,
  endTime: 200,
  status: 125,
};

interface ContentProps {
  refreshFlag: boolean;
  setRefreshFlag: React.Dispatch<React.SetStateAction<boolean>>;
}

const Content: React.FC<ContentProps> = ({ refreshFlag, setRefreshFlag }) => {
  const router = useRouter();

  const [page, setPage] = useState<number>(0); // 0-based index
  const [limit, setLimit] = useState<number>(10);

  const [openDialog, setOpenDialog] = useState(false);
  const [yearReportSearch, setYearReportSearch] = useState<number | "">("");

  const [nameReportSearch, setNameReportSearch] = useState<string>("");
  const [periodReportSearch, setPeriodReportSearch] = useState<PeriodReport>(
    PeriodReport.ALL_YEAR
  );

  const [startTimeSearch, setStartTimeSearch] = useState<Date | null>(null);
  const [endTimeSearch, setEndTimeSearch] = useState<Date | null>(null);

  const [activeSearch, setActiveSearch] = useState<boolean | null>(null);

  const [reportconfig, setReportConfig] = useState<
    PageResponse<ReportConfigModel>
  >({
    items: [],
    page: 1,
    limit: 10,
    totalPages: 1,
    totalItems: 0,
  });

  const search = async (filter: ReportConfigFilterModel) => {
    try {
      const response = await ReportConfigService.search(filter);

      setReportConfig(response);
      setPage(response.page - 1);
    } catch (error) {
      console.error("Failed to search user", error);
      setReportConfig({
        items: [],
        page: 1,
        limit: 10,
        totalPages: 1,
        totalItems: 0,
      });
    }
  };

  useEffect(() => {
    search({ page: 1, limit: 10 });
  }, []);

  // Reload khi thêm
  useEffect(() => {
    search({ page: 1, limit: 10 });
  }, [refreshFlag]);

  useEffect(() => {
    const searchParams: ReportConfigFilterModel = {};

    const vietnamTimeZone = "Asia/Ho_Chi_Minh";

    if (yearReportSearch !== "") {
      searchParams.year = yearReportSearch as number;
    }

    if (nameReportSearch) {
      searchParams.name = nameReportSearch || "Báo cáo ATVSLD";
    }

    if (periodReportSearch) {
      searchParams.period = periodReportSearch || PeriodReport.ALL_YEAR;
    }

    if (startTimeSearch) {
      searchParams.startDate = formatInTimeZone(
        startTimeSearch, // Đây vẫn là Date object từ state
        vietnamTimeZone,
        "yyyy-MM-dd'T'HH:mm:ssXXX" // Định dạng chuỗi có offset +07:00
      );
    }

    if (endTimeSearch) {
      searchParams.endDate = formatInTimeZone(
        endTimeSearch,
        vietnamTimeZone,
        "yyyy-MM-dd'T'HH:mm:ssXXX"
      );
    }

    if (activeSearch !== undefined) {
      searchParams.active = activeSearch ?? undefined;
    }

    // Luôn truyền page và limit nếu cần phân trang
    searchParams.page = page + 1;
    searchParams.limit = limit;

    search(searchParams);
  }, [
    yearReportSearch,
    nameReportSearch,
    periodReportSearch,
    startTimeSearch,
    endTimeSearch,
    activeSearch,
    page,
    limit,
  ]);

  const handleStatus = async (id: string) => {
    // console.log(id);
    setReportConfig((prevPage) => ({
      ...prevPage,
      items: prevPage.items.map((report) => {
        if (report.id === id) {
          return {
            ...report,
            active: !report.active,
          };
        }
        return report;
      }),
    }));

    await ReportConfigService.active(id);
  };

  return (
    <>
      <Box sx={boxSx}>
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: "#F4F6F8" }}>
              <TableRow sx={{ height: 56 }}>
                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.operation}
                  // padding="checkbox"
                >
                  Thao tác
                </TableCell>

                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.yearReport}
                >
                  Năm báo cáo
                </TableCell>

                <TableCell
                  sx={{ ...tableCellHeadSx }}
                  width={widthTableHead.nameReport}
                >
                  Tên báo cáo
                </TableCell>

                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.periodReport}
                >
                  Kỳ báo cáo
                </TableCell>

                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.startTime}
                >
                  Thời gian bắt đầu
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.endTime}>
                  Thời gian kết thúc
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.status}>
                  Trạng thái
                </TableCell>
              </TableRow>

              <TableRow sx={{ height: 56 }}>
                {/* Thao tác */}
                <TableCell
                  sx={{ ...tableCellHeadSx }}
                  width={widthTableHead.operation}
                ></TableCell>

                {/* Năm báo cáo */}
                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.yearReport}
                >
                  <TextField
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === "") {
                        setYearReportSearch("");
                      } else if (!isNaN(Number(val))) {
                        setYearReportSearch(Number(val));
                      }
                    }}
                    value={yearReportSearch}
                    sx={{ fieldSx, backgroundcolor: "#ffffff" }}
                    size="small"
                    fullWidth
                  />
                </TableCell>
                {/* Tên báo cáo */}
                <TableCell
                  sx={{ ...tableCellHeadSx }}
                  width={widthTableHead.nameReport}
                >
                  <TextField
                    fullWidth
                    select
                    size="small"
                    sx={{ fieldSx, backgroundcolor: "#ffffff" }}
                    value={nameReportSearch}
                    onChange={(e) => setNameReportSearch(e.target.value)}
                    FormHelperTextProps={{ sx: { marginBottom: -1 } }}
                  >
                    <MenuItem value="">Tên báo cáo</MenuItem>
                    <MenuItem value="Báo cáo ATVSLD">
                      <em>Báo cáo ATVSLD</em>
                    </MenuItem>
                  </TextField>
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
                    sx={{ fieldSx, backgroundcolor: "#ffffff" }}
                    value={periodReportSearch}
                    onChange={(e) =>
                      setPeriodReportSearch(e.target.value as PeriodReport)
                    }
                    FormHelperTextProps={{ sx: { marginBottom: -1 } }}
                  >
                    <MenuItem value="">Kỳ báo cáo</MenuItem>
                    <MenuItem value="Cả năm">
                      <em>Cả năm</em>
                    </MenuItem>
                  </TextField>
                </TableCell>

                {/* Thời gian bắt đầu  */}
                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.startTime}
                >
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      value={startTimeSearch}
                      onChange={(newValue) =>
                        setStartTimeSearch(newValue as Date)
                      }
                      sx={fieldSx}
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
                      onChange={(newValue) =>
                        setEndTimeSearch(newValue as Date)
                      }
                      sx={fieldSx}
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

                <TableCell sx={tableCellHeadSx} width={widthTableHead.status}>
                  {/* <Autocomplete
                    disablePortal
                    options={["Active", "Inactive"]}
                    value={
                      activeSearch === true
                        ? "Active"
                        : activeSearch === false
                        ? "Inactive"
                        : undefined // hoặc "", tránh dùng null
                    }
                    onChange={(_, newValue) => {
                      if (newValue === "Active") {
                        setActiveSearch(true);
                      } else if (newValue === "Inactive") {
                        setActiveSearch(false);
                      } else {
                        setActiveSearch(null);
                      }
                    }}
                    sx={{
                      width: "100%", // vẫn chiếm toàn bộ TableCell
                      "& .MuiInputBase-root": {
                        width: "100%",
                        minWidth: 120, // đảm bảo độ rộng tối thiểu không thay đổi
                      },
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        size="small"
                        fullWidth
                        placeholder="Trạng thái"
                        sx={{
                          ...fieldSx,
                          "& .MuiInputBase-input": {
                            textOverflow: "ellipsis",
                          },
                        }}
                      />
                    )}
                    isOptionEqualToValue={(option, value) => option === value}
                  /> */}

                  <Autocomplete
                    disablePortal
                    options={["Active", "Inactive"]}
                    value={
                      activeSearch === true
                        ? "Active"
                        : activeSearch === false
                        ? "Inactive"
                        : "" // Change undefined to "" for consistent controlled behavior
                    }
                    onChange={(_, newValue) => {
                      if (newValue === "Active") {
                        setActiveSearch(true);
                      } else if (newValue === "Inactive") {
                        setActiveSearch(false);
                      } else {
                        setActiveSearch(null); // Still set to null, but Autocomplete handles "" as unselected controlled
                      }
                    }}
                    sx={{
                      width: "100%",
                      "& .MuiInputBase-root": {
                        width: "100%",
                        minWidth: 120,
                      },
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        size="small"
                        fullWidth
                        placeholder="Trạng thái"
                        sx={{
                          ...fieldSx,
                          "& .MuiInputBase-input": {
                            textOverflow: "ellipsis",
                          },
                        }}
                      />
                    )}
                    isOptionEqualToValue={(option, value) => option === value}
                  />
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reportconfig?.items?.map((row) => {
                return (
                  // Column edit
                  <TableRow key={row.id}>
                    <TableCell
                      sx={{
                        ...tableCellSx,
                        color: "#919EABCC",
                        width: 34,
                        height: 34,
                        cursor: "pointer",
                        "&:hover": { color: "var(--color-primary)" },
                      }}
                      onClick={() => {
                        router.push(
                          "/dashboard/reportconfiguration?edit&id=" + row.id
                        );

                        setOpenDialog(true);
                      }}
                      width={widthTableHead.operation}
                    >
                      <CreateIcon />
                    </TableCell>
                    {/* Column years */}
                    <TableCell
                      sx={tableCellSx}
                      width={widthTableHead.yearReport}
                    >
                      {row.year}
                    </TableCell>
                    {/* column name */}
                    <TableCell
                      sx={tableCellSx}
                      width={widthTableHead.nameReport}
                    >
                      {row.name}
                    </TableCell>
                    {/* Column period */}
                    <TableCell
                      sx={tableCellSx}
                      width={widthTableHead.periodReport}
                    >
                      {row.period}
                    </TableCell>

                    {/* Column startTime */}
                    <TableCell
                      sx={tableCellSx}
                      width={widthTableHead.startTime}
                    >
                      {new Date(row.startDate).toLocaleDateString("vi-VN")}
                    </TableCell>

                    {/* Column endTime */}
                    <TableCell sx={tableCellSx} width={widthTableHead.endTime}>
                      {new Date(row.endDate).toLocaleDateString("vi-VN")}
                    </TableCell>

                    <TableCell sx={tableCellSx} width={widthTableHead.status}>
                      <Switch
                        checked={row.active}
                        onChange={() => {
                          handleStatus(row.id);
                        }}
                      />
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
            count={reportconfig?.totalItems || 0}
            page={page}
            onPageChange={(_, newPage) => {
              setPage(newPage);
            }}
            rowsPerPage={limit}
            onRowsPerPageChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(0);
            }}
            rowsPerPageOptions={[5, 10, 25, 50]}
            labelRowsPerPage="Số hàng mỗi trang"
          />
        </Box>

        <ReportConfigDialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          onCreateSuccess={() => {
            setRefreshFlag((f) => !f);
          }}
        />
      </Box>
    </>
  );
};

export default Content;
