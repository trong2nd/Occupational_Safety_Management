"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Checkbox,
  Switch,
  IconButton,
  Paper,
  TablePagination,
  Autocomplete,
  AlertColor,
} from "@mui/material";
import { useRouter } from "next/navigation"; // hoặc 'next/router' nếu dùng App Router cũ
import PublishIcon from "@mui/icons-material/Publish";
import { Add, Edit, Visibility } from "@mui/icons-material";
import LogoBG from "@images/lgo_trongdong.jpg";
import PopUp from "../Form/Popup/PopUp";
import { DepartmentModel } from "@libs/shared/core/models/department/department.model";
import { DepartmentService } from "@libs/Antoanvesinhlaodong/services/DepartmentService";
import { BusinessType } from "@libs/shared/core/enums/business-type,enum";
import { hcmDistricts, hcmWards } from "@address/address";
import { DepartmentFilterModel } from "@libs/shared/core/models/department/department-filter.model";
import NotificationDialog from "@libs/components/Dialog/ImportExportDialog";

// Define TypeScript types for company data
const typographySx = {
  fontSize: "14px",
  fontWeight: "600",
  color: "#637381",
  lineHeight: "20px",
};

const inputSx = {
  width: "154px",
  height: "40px",
  borderRadius: "4px",
  backgroundColor: "#FFFFFF",
  marginTop: "10px",
};

const boxSxMain = {
  backgroundImage: `url(${LogoBG.src})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
};

const boxHeaderSxOut = {
  width: "100%",
  overflow: "hidden",
  backgroundColor: "var(--text-primary)",
  borderRadius: "8px",
  boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
  p: 2,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  mb: 2,
  flexWrap: "wrap",
};

const boxHeaderSxIn = {
  textTransform: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 1,
  marginRight: 2,
};

const typographyHeaderSx = {
  fontSize: "18px",
  fontWeight: "bold",
  lineHeight: "28px",
  color: "#212B36",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  mb: 2,
  marginLeft: 2,
};

const buttonExportListSx = {
  fontSize: "14px",
  fontWeight: "bold",
  lineHeight: "24px",
  color: "var(--color-primary)",
  textTransform: "none",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
};

const buttonAddFromFileSx = {
  height: "37px",
  fontSize: "14px",
  fontWeight: "bold",
  lineHeight: "24px",
  color: "var(--color-primary)",
  border: "1px solid var(--color-primary)",
  borderRadius: "8px",
  textTransform: "none",
  flexShrink: 1,
  minWidth: 0,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
};

const buttonNewAddSx = {
  height: "37px",
  fontSize: "14px",
  fontWeight: "bold",
  lineHeight: "24px",
  borderRadius: "8px",
  textTransform: "none",
  backgroundColor: "var(--color-primary)",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
};

const boxSeacrhSx = {
  width: "100%",
  maxWidth: "100%",
  backgroundColor: "#F4F6F8",
  display: "flex",
  alignItems: "flex-start", // để label phía trên input
  boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
  padding: 2,
  gap: 2,
  overflow: "hidden",
};

const boxInputLabbelSx = {
  display: "grid",
  gridTemplateColumns: "40px repeat(8, 1fr)",
  backgroundColor: "#F4F6F8",
  padding: 1,
  gap: 2,
  alignItems: "center",
};

const boxTableSx = {
  width: "100%",
  height: "h-full",
  backgroundColor: "var(--text-primary)",
  borderBottomLeftRadius: "8px",
  borderBottomRightRadius: "8px",
  boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
  mb: "20px",
};

const boxPagination = {
  backgroundColor: "var(--text-primary)",
  borderRadius: "8px",
  boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "flex-end",
};

const tableBodySx = {
  display: "grid",
  gridTemplateColumns: "50px repeat(8, 1fr)",
  width: "100%",
  padding: "8px 16px",
  "&:hover": {
    backgroundColor: "#F4F6F9",
  },
};

interface CompanyListPageProps {
  setStep: React.Dispatch<
    React.SetStateAction<"manage" | "container" | "confirm" | "edit">
  >;
}

const CompanyListPage: React.FC<CompanyListPageProps> = ({ setStep }) => {
  const router = useRouter();
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [data, setData] = useState<DepartmentModel[]>([]);
  const [page, setPage] = React.useState<number>(0);
  const [businessType, setBusinessType] = useState<BusinessType>();

  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [selectedWard, setSelectedWard] = useState<string | null>(null);
  const [selectedBussinessName, setSelectedBussinessName] =
    useState<string>("");
  const [selectBussinessTaxCode, setSelectBussinessTaxCode] =
    useState<string>("");
  const [businessField, setBusinessField] = useState<string>("");
  // Lấy ra mảng phường/xã nếu đã chọn quận, ngược lại mảng rỗng
  const wardOptions: string[] =
    selectedDistrict && hcmWards[selectedDistrict]
      ? hcmWards[selectedDistrict]
      : [];

  const [title, setTitle] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [severity, setSeverity] = useState<string>("info");

  const contentTitle = "Thông báo";

  const messages = {
    importSuccess: "Nhập file thành công",
    importError: "Nhập file thất bại",
    exportSuccess: "Xuất file thông báo",
    exportError: "Xuất file thất bại",
  };

  const severityType = {
    success: "success",
    error: "error",
    info: "info",
    warning: "warning",
  };

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const fetchData = async () => {
    const res = await DepartmentService.search();
    // console.log(res);
    if (res) {
      setData(res.items || []);
      setPage(0);
    }
  };

  useEffect(() => {
    router.push("/dashboard/department");
    fetchData();
  }, []);

  // Pagination logic - slice the data
  const paginatedData = data.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  // Function to handle pagination
  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    setPage(newPage);

    const start = newPage * rowsPerPage;
    const end = start + rowsPerPage;
    const visibleIds = data.slice(start, end).map((item) => item.id);

    setSelectedIds((prev) => prev.filter((id) => visibleIds.includes(id)));
  };

  // Function to handle rows per page
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset to first page when rows per page changes
  };

  // Function to handle checkbox selection
  const handleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // Function to handle checkbox selection
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(data.map((item) => item.id));
    } else {
      setSelectedIds([]);
    }
  };

  // Function to handle status toggle
  const handleToggleStatus = async (id: string) => {
    const res = await DepartmentService.activate(id);
    if (!res) return;

    setData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item
      )
    );
  };

  // Function to handle file upload
  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const res = await DepartmentService.import(file);

      if (res) {
        console.log(res);

        setTitle(contentTitle);
        setMessage(res ? messages.importSuccess : messages.importError);
        setSeverity(res ? severityType.success : severityType.error);
        handleOpen();

        fetchData();
      } else {
        setTitle(contentTitle);
        setMessage(messages.importError);
        setSeverity(severityType.error);
        handleOpen();
      }
    }
  };

  const handleExportList = async () => {
    try {
      await DepartmentService.exportExcel(selectedIds);

      setTitle(contentTitle);
      setMessage(messages.exportSuccess);
      setSeverity(severityType.success);
      handleOpen();
    } catch (error) {
      console.error("Export failed:", error);
      setTitle(contentTitle);
      setMessage(messages.exportError);
      setSeverity(severityType.error);
      handleOpen();
    }
  };

  useEffect(() => {
    const isAllFilterEmpty =
      !selectedDistrict &&
      !selectedWard &&
      !selectedBussinessName &&
      !selectBussinessTaxCode &&
      !businessType &&
      !businessField;

    const loadData = async () => {
      if (isAllFilterEmpty) {
        await fetchData(); // Load tất cả nếu filter trống
      } else {
        const departmentfilter = new DepartmentFilterModel(
          page,
          rowsPerPage,
          selectBussinessTaxCode,
          selectedBussinessName,
          businessType || undefined,
          businessField,
          selectedDistrict || undefined,
          selectedWard || undefined
        );
        const res = await DepartmentService.search(departmentfilter);
        setData(res.items || []);
        setPage(0);
      }
    };

    loadData();
  }, [
    selectedDistrict,
    selectedWard,
    selectedBussinessName,
    selectBussinessTaxCode,
    businessType,
    businessField,
  ]);

  return (
    <Box p={2} width="100vw" height="100vh" overflow="auto" sx={boxSxMain}>
      <Box sx={boxHeaderSxOut}>
        <Typography sx={typographyHeaderSx}>Danh sách doanh nghiệp</Typography>

        <Box sx={boxHeaderSxIn}>
          <Button onClick={handleExportList} sx={buttonExportListSx}>
            Xuất danh sách
          </Button>

          <Button
            variant="outlined"
            component="label"
            startIcon={<PublishIcon />}
            sx={buttonAddFromFileSx}
          >
            Thêm từ file
            <input type="file" hidden onChange={handleFileChange} />
          </Button>

          <Button
            onClick={() => {
              router.push(`/dashboard/department?add`);
              setStep("container");
            }}
            variant="contained"
            startIcon={<Add />}
            sx={buttonNewAddSx}
          >
            Thêm mới
          </Button>
        </Box>
      </Box>

      {/* Search */}
      <Box sx={boxSeacrhSx}>
        {/* Inputs with labels */}
        <Box sx={boxInputLabbelSx}>
          {/* Checbox */}
          <Box>
            <Checkbox
              checked={selectedIds.length === 0 ? false : true}
              onChange={handleSelectAll}
              sx={{ width: "30x", height: "30px" }}
            />
            <Checkbox sx={{ visibility: "hidden" }} />
          </Box>

          {/* Tên doanh nghiệp */}
          <Box>
            <Typography sx={typographySx}>Tên doanh nghiệp</Typography>
            <TextField
              onChange={(e) => setSelectedBussinessName(e.target.value)}
              sx={inputSx}
              size="small"
              fullWidth
            />
          </Box>

          {/* Mã số thuế */}
          <Box>
            <Typography sx={typographySx}>Mã số thuế</Typography>
            <TextField
              sx={inputSx}
              size="small"
              fullWidth
              onChange={(e) => setSelectBussinessTaxCode(e.target.value)}
            />
          </Box>

          {/* Loại hình kinh doanh */}
          <Box>
            <Typography sx={typographySx}>Loại hình kinh doanh</Typography>
            <FormControl sx={inputSx} size="small" fullWidth>
              <Select
                value={businessType ?? ""}
                onChange={(e) =>
                  setBusinessType(e.target.value as BusinessType)
                }
              >
                {Object.entries(BusinessType).map(([key, value]) => (
                  <MenuItem key={key} value={value}>
                    {value}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          {/* Ngành nghề kinh doanh */}
          <Box>
            <Typography sx={typographySx}>Ngành nghề kinh doanh</Typography>
            <TextField
              sx={inputSx}
              size="small"
              fullWidth
              onChange={(e) => setBusinessField(e.target.value)}
            />
          </Box>

          <Box>
            <Typography sx={typographySx}>Quận/ huyện</Typography>
            <FormControl sx={inputSx} fullWidth>
              <Autocomplete
                size="small"
                options={hcmDistricts}
                value={selectedDistrict || ""}
                onChange={(_, value) => {
                  setSelectedDistrict(value);
                  setSelectedWard(null); // reset phường khi đổi quận
                }}
                onInputChange={(_, inputValue) => {
                  setSelectedDistrict(inputValue);
                }}
                renderInput={(params) => (
                  <TextField {...params} placeholder="Chọn quận/huyện" />
                )}
              />
            </FormControl>
          </Box>

          <Box>
            <Typography sx={typographySx}>Phường/ xã</Typography>
            <FormControl sx={inputSx} fullWidth>
              <Autocomplete
                size="small"
                options={wardOptions}
                value={selectedWard || ""}
                onChange={(_, value) => setSelectedWard(value)}
                onInputChange={(_, inputValue) => setSelectedWard(inputValue)}
                disabled={!selectedDistrict}
                renderInput={(params) => (
                  <TextField {...params} placeholder="Chọn phường/xã" />
                )}
              />
            </FormControl>
          </Box>

          {/* Trạng thái */}
          <Box>
            <Typography sx={typographySx}>Trạng thái</Typography>
            <TextField sx={{ visibility: "hidden" }} size="small" fullWidth />
          </Box>

          {/* Thao tác */}
          <Box>
            <Typography sx={typographySx}>Thao tác</Typography>
            <TextField sx={{ visibility: "hidden" }} size="small" fullWidth />
          </Box>
        </Box>
      </Box>
      <Box sx={boxTableSx}>
        <TableContainer
          component={Paper}
          sx={{ width: "100%", height: "630px" }}
        >
          <Table>
            <TableBody>
              {paginatedData.map((row) => (
                <TableRow key={row.id} sx={tableBodySx}>
                  <TableCell>
                    <Checkbox
                      sx={{ width: "24px", height: "24px" }}
                      checked={selectedIds.includes(row.id)}
                      onChange={() => handleSelect(row.id)}
                    />
                  </TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.taxForm}</TableCell>
                  <TableCell>{row.businessType}</TableCell>
                  <TableCell>{row.businessMain}</TableCell>
                  <TableCell>{row.district}</TableCell>
                  <TableCell>{row.ward}</TableCell>

                  <TableCell>
                    <Switch
                      checked={row.active}
                      onChange={() => handleToggleStatus(row.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton
                      onClick={() => {
                        router.push(`/dashboard/department?view&id=${row.id}`);
                        setStep("container");
                      }}
                    >
                      <Visibility />
                    </IconButton>
                    <IconButton
                      onClick={() => {
                        router.push(`/dashboard/department?edit&id=${row.id}`);
                        setStep("container");
                      }}
                    >
                      <Edit />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={boxPagination}>
          {/* <Box>
            <Button
              sx={typographySx}
              variant="outlined"
              onClick={() => {
                setSelectedDistrict("");
                setSelectedWard("");
                setBusinessType(undefined);
                setBusinessField("");
                setSelectBussinessTaxCode("");
                setSelectedBussinessName("");
              }}
            >
              Xoá lọc
            </Button>
            <TextField sx={{ visibility: "hidden" }} size="small" fullWidth />
          </Box> */}

          <TablePagination
            component="div"
            count={data.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="Số hàng mỗi trang"
            rowsPerPageOptions={[5, 10, 20, 50]}
          />
        </Box>
      </Box>
      <PopUp
        setSelectedIds={setSelectedIds}
        selectedIds={selectedIds}
        onDeleted={() => fetchData()}
      />

      <NotificationDialog
        open={open}
        onClose={handleClose}
        title={title}
        message={message}
        severity={severity as AlertColor}
      />
    </Box>
  );
};
export default CompanyListPage;
