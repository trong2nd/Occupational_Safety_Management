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
import React, { useState } from "react";
import { boxSx, fieldSx, tableCellSx } from "../../Roles/content/Content";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { ReportModel } from "@libs/shared/core/models/fake/reportconfig/report.model";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import CreateIcon from "@mui/icons-material/Create";
import { useRouter } from "next/navigation";
import ReportConfigDialog from "../Dialog/ReportConfigDialog";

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
const Content = () => {
  const router = useRouter();
  const [openDialog, setOpenDialog] = useState(false);
  const [yearReportSearch, setYearReportSearch] = useState<string>("");
  const [nameReportSearch, setNameReportSearch] = useState<string>("");
  const [periodReportSearch, setPeriodReportSearch] = useState<string>("");
  const [startTimeSearch, setStartTimeSearch] = useState<Date | null>(null);
  const [endTimeSearch, setEndTimeSearch] = useState<Date | null>(null);
  const [activeSearch, setActiveSearch] = useState<boolean | null>(null);

  const [reports, setReports] = useState<PageResponse<ReportModel>>({
    items: [
      {
        id: "1",
        year: new Date("2024-01-01"),
        name: "Báo cáo ATVSLD",
        period: "Cả năm",
        startTime: new Date("2024-01-01"),
        endTime: new Date("2024-12-31"),
        active: true,
      },
      {
        id: "2",
        year: new Date("2024-01-01"),
        name: "Báo cáo tài chính quý 1",
        period: "Quý 1",
        startTime: new Date("2024-01-01"),
        endTime: new Date("2024-03-31"),
        active: false,
      },
      {
        id: "3",
        year: new Date("2023-01-01"),
        name: "Báo cáo môi trường",
        period: "6 tháng đầu năm",
        startTime: new Date("2023-01-01"),
        endTime: new Date("2023-06-30"),
        active: true,
      },
      {
        id: "4",
        year: new Date("2022-01-01"),
        name: "Báo cáo nhân sự",
        period: "Cả năm",
        startTime: new Date("2022-01-01"),
        endTime: new Date("2022-12-31"),
        active: false,
      },
      {
        id: "5",
        year: new Date("2023-01-01"),
        name: "Báo cáo phát triển bền vững",
        period: "Quý 2",
        startTime: new Date("2023-04-01"),
        endTime: new Date("2023-06-30"),
        active: true,
      },
      {
        id: "6",
        year: new Date("2024-01-01"),
        name: "Báo cáo sản xuất",
        period: "Quý 3",
        startTime: new Date("2024-07-01"),
        endTime: new Date("2024-09-30"),
        active: true,
      },
      {
        id: "7",
        year: new Date("2022-01-01"),
        name: "Báo cáo bảo trì thiết bị",
        period: "6 tháng cuối năm",
        startTime: new Date("2022-07-01"),
        endTime: new Date("2022-12-31"),
        active: false,
      },
      {
        id: "8",
        year: new Date("2023-01-01"),
        name: "Báo cáo đánh giá nội bộ",
        period: "Quý 4",
        startTime: new Date("2023-10-01"),
        endTime: new Date("2023-12-31"),
        active: true,
      },
      {
        id: "9",
        year: new Date("2024-01-01"),
        name: "Báo cáo an ninh thông tin",
        period: "Cả năm",
        startTime: new Date("2024-01-01"),
        endTime: new Date("2024-12-31"),
        active: false,
      },
      {
        id: "10",
        year: new Date("2023-01-01"),
        name: "Báo cáo tiêu chuẩn chất lượng",
        period: "Quý 1",
        startTime: new Date("2023-01-01"),
        endTime: new Date("2023-03-31"),
        active: true,
      },
    ],
    page: 1,
    limit: 10,
    totalPages: 2,
    totalItems: 15,
  });

  const handleStatus = async (id: string) => {
    // console.log(id);
    setReports((prevPage) => ({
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

    // await UserService.active(id);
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
                    onChange={(e) => setYearReportSearch(e.target.value)}
                    value={yearReportSearch}
                    sx={fieldSx}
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
                    sx={fieldSx}
                    value={nameReportSearch}
                    onChange={(e) => setNameReportSearch(e.target.value)}
                    // error={Boolean(errors.reportname)}
                    // helperText={errors.reportname}
                    FormHelperTextProps={{ sx: { marginBottom: -1 } }}
                  >
                    <MenuItem value="">{/* <em></em> */}</MenuItem>
                    <MenuItem value="rm1">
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
                    sx={fieldSx}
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
                      sx={fieldSx}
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
                {/* Thời gian kết thúc */}
                <TableCell sx={tableCellHeadSx} width={widthTableHead.endTime}>
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      value={endTimeSearch}
                      onChange={(newValue) => {
                        if (newValue) setEndTimeSearch(newValue as Date);
                      }}
                      sx={fieldSx}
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

                <TableCell sx={tableCellHeadSx} width={widthTableHead.status}>
                  <Autocomplete
                    disablePortal
                    options={["Active", "Inactive"]}
                    value={
                      activeSearch === true
                        ? "Active"
                        : activeSearch === false
                        ? "Inactive"
                        : null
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
                  />
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {reports?.items?.map((row) => {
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
                      {row.year.getFullYear()}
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
                      {row.startTime.getDate()}
                    </TableCell>

                    {/* Column endTime */}
                    <TableCell sx={tableCellSx} width={widthTableHead.endTime}>
                      {row.endTime.getDate()}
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
            count={0}
            page={0} // Use the page prop directly for controlling the current page
            onPageChange={(_, newPage) => {
              console.log(newPage);
            }}
            rowsPerPage={10}
            // onRowsPerPageChange={(e) => {
            //   setRowsPerPage(parseInt(e.target.value, 10));
            //   setPage(0); // Reset page to 0 when rowsPerPage changes
            // }}

            rowsPerPageOptions={[5, 10, 25, 50]}
            labelRowsPerPage="Số hàng mỗi trang"
          />
        </Box>

        <ReportConfigDialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          onCreateSuccess={() => {}}
        />
      </Box>
    </>
  );
};

export default Content;
