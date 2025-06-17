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
  TableHead,
} from "@mui/material";
import { useRouter } from "next/navigation";
import PublishIcon from "@mui/icons-material/Publish";
import { Add, Edit, Visibility } from "@mui/icons-material";
import LogoBG from "@images/lgo_trongdong.jpg";
import PopUp from "@libs/components/Department/Form/Popup/PopUp";
import { DepartmentModel } from "@libs/shared/core/models/department/department.model";
import { DepartmentService } from "@libs/Antoanvesinhlaodong/services/DepartmentService";
import { BusinessType } from "@libs/shared/core/enums/business-type,enum";
import { hcmDistricts, hcmWards } from "@address/address";
import { DepartmentFilterModel } from "@libs/shared/core/models/department/department-filter.model";
import NotificationDialog from "@libs/components/Dialog/ImportExportDialog";
import { tableCellHeadSx } from "../../Roles/content/Content";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { RoleType } from "@libs/shared/core/enums/role-type.enum";

import { useAuth } from "@libs/Antoanvesinhlaodong/Context/AuthContext";

import Cookies from "js-cookie";
import LoadingScreen from "../../Dialog/LoadingScreen";
// Styles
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
  width: "100%",
  height: "100%",
  padding: "8px 16px",
  "&:hover": {
    backgroundColor: "#F4F6F9",
  },
};

const tableWidthSx = {
  checkBox: 44,
  name: 150,
  status: 94,
};

const ManageDepartment = () => {
  const router = useRouter();

  const { hasPermission, isLoading } = useAuth();

  const [departmentPage, setDepartmentPage] = useState<
    PageResponse<DepartmentModel>
  >({
    items: [],
    page: 0, // 0-indexed for frontend
    limit: 10,
    totalPages: 0,
    totalItems: 0,
  });

  // State để kích hoạt tìm kiếm
  const [triggerSearch, setTriggerSearch] = useState(false);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [businessType, setBusinessType] = useState<BusinessType>();
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [selectedWard, setSelectedWard] = useState<string | null>(null);
  const [selectedBussinessName, setSelectedBussinessName] =
    useState<string>("");
  const [selectBussinessTaxCode, setSelectBussinessTaxCode] =
    useState<string>("");
  const [businessField, setBusinessField] = useState<string>("");

  const wardOptions: string[] =
    selectedDistrict && hcmWards[selectedDistrict]
      ? hcmWards[selectedDistrict]
      : [];

  const [title, setTitle] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [severity, setSeverity] = useState<string>("info");

  const contentTitle = "Thông báo";
  const messages = {
    importSuccess: "Nhập file thành công",
    importError: "Nhập file thất bại",
    exportSuccess: "Xuất file thành công",
    exportError: "Xuất file thất bại",
  };

  const severityType = {
    success: "success",
    error: "error",
    info: "info",
    warning: "warning",
  };

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // Fetch data function
  const fetchData = async (filter: DepartmentFilterModel) => {
    const res = await DepartmentService.search(filter);
    if (res) {
      setDepartmentPage(res);
    }
  };

  const loutOut = () => {
    Cookies.remove("accessToken");

    Cookies.remove("refresh_token");

    router.push("/login");
  };

  useEffect(() => {
    // loutOut();
    if (
      Cookies.get("accessToken") !== undefined &&
      Cookies.get("accessToken") !== null
    ) {
      // console.log("token axios 2 ", Cookies.get("accessToken"));
      fetchData(new DepartmentFilterModel(1, 10));
    } else {
      loutOut();
    }
  }, []);

  // Xử lý tìm kiếm khi triggerSearch hoặc phân trang thay đổi
  useEffect(() => {
    if (triggerSearch) {
      console.log(departmentPage.page);
      const filter = new DepartmentFilterModel(
        departmentPage.page + 1, // 1-indexed for backend
        departmentPage.limit,
        selectBussinessTaxCode,
        selectedBussinessName,
        businessType || undefined,
        businessField,
        selectedDistrict || undefined,
        selectedWard || undefined
      );
      fetchData(filter);
      setTriggerSearch(false); // Reset trigger
    }
  }, [
    triggerSearch,
    departmentPage.page,
    departmentPage.limit,
    selectBussinessTaxCode,
    selectedBussinessName,
    businessType,
    businessField,
    selectedDistrict,
    selectedWard,
    fetchData,
  ]);

  // Handle pagination
  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    console.log(newPage);
    setDepartmentPage((prev) => ({ ...prev, page: newPage }));
    setTriggerSearch(true);
  };

  // Handle rows per page
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setDepartmentPage((prev) => ({
      ...prev,
      page: 0,
      limit: parseInt(event.target.value),
    }));
    setTriggerSearch(true);
  };

  // Handle checkbox selection
  const handleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // Handle select all
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(departmentPage.items.map((item) => item.id));
    } else {
      setSelectedIds([]);
    }
  };

  // Handle status toggle
  const handleToggleStatus = async (id: string) => {
    if (!hasPermission(RoleType.ADMIN_G_DEPARTMENT_UPDATE)) {
      setTitle("Thông báo");
      setMessage("Bạn không có quyền thay đổi trạng thái");
      setSeverity(severityType.error);
      handleOpen();
      return;
    }
    const res = await DepartmentService.activate(id);
    if (!res) return;
    setDepartmentPage((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item
      ),
    }));
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!hasPermission(RoleType.ADMIN_G_DEPARTMENT_CREATE)) {
      setTitle("Thông báo");
      setMessage("Bạn không có quyền nhập file");
      setSeverity(severityType.error);
      handleOpen();
      return;
    }
    const files = event.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const res = await DepartmentService.import(file);
      if (res) {
        setTitle(contentTitle);
        setMessage(messages.importSuccess);
        setSeverity(severityType.success);
        handleOpen();
        const filter = new DepartmentFilterModel(
          departmentPage.page + 1,
          departmentPage.limit,
          selectBussinessTaxCode,
          selectedBussinessName,
          businessType || undefined,
          businessField,
          selectedDistrict || undefined,
          selectedWard || undefined
        );
        fetchData(filter);
      } else {
        setTitle(contentTitle);
        setMessage(messages.importError);
        setSeverity(severityType.error);
        handleOpen();
      }
    }
  };

  const handleExportList = async () => {
    if (!hasPermission(RoleType.ADMIN_G_DEPARTMENT_VIEW)) {
      setTitle("Thông báo");
      setMessage("Bạn không có quyền xuất danh sách");
      setSeverity(severityType.error);
      handleOpen();
      return;
    }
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

  return (
    <LoadingScreen isLoading={isLoading}>
      <Box p={2} width="100%" height="100vh" overflow="auto" sx={boxSxMain}>
        <Box sx={boxHeaderSxOut}>
          <Typography sx={typographyHeaderSx}>
            Danh sách doanh nghiệp
          </Typography>
          <Box sx={boxHeaderSxIn}>
            {hasPermission(RoleType.ADMIN_G_DEPARTMENT_VIEW) && (
              <Button onClick={handleExportList} sx={buttonExportListSx}>
                Xuất danh sách
              </Button>
            )}
            {hasPermission(RoleType.ADMIN_G_DEPARTMENT_CREATE) && (
              <Button
                variant="outlined"
                component="label"
                startIcon={<PublishIcon />}
                sx={buttonAddFromFileSx}
              >
                Thêm từ file
                <input type="file" hidden onChange={handleFileChange} />
              </Button>
            )}
            {hasPermission(RoleType.ADMIN_G_DEPARTMENT_CREATE) && (
              <Button
                onClick={() => router.push(`/dashboard/departments?add=true`)}
                variant="contained"
                startIcon={<Add />}
                sx={buttonNewAddSx}
              >
                Thêm mới
              </Button>
            )}
          </Box>
        </Box>

        {/* Search */}
        <Box sx={boxTableSx}>
          <TableContainer
            component={Paper}
            sx={{ width: "100%", height: "630px" }}
          >
            <Table>
              <TableHead sx={{ backgroundColor: "#F4F6F8" }}>
                <TableRow>
                  <TableCell sx={tableCellHeadSx} width={tableWidthSx.checkBox}>
                    {hasPermission(RoleType.ADMIN_G_DEPARTMENT_DELETE) && (
                      <Checkbox
                        checked={
                          selectedIds.length === departmentPage.items.length &&
                          departmentPage.items.length > 0
                        }
                        onChange={handleSelectAll}
                        sx={{ width: "30x", height: "30px" }}
                      />
                    )}
                  </TableCell>
                  <TableCell sx={tableCellHeadSx} width={tableWidthSx.name}>
                    <Typography sx={typographySx}>Tên doanh nghiệp</Typography>
                  </TableCell>
                  <TableCell sx={tableCellHeadSx} width={tableWidthSx.name}>
                    <Typography sx={typographySx}>Mã số thuế</Typography>
                  </TableCell>
                  <TableCell sx={tableCellHeadSx} width={tableWidthSx.name}>
                    <Typography sx={typographySx}>
                      Loại hình kinh doanh
                    </Typography>
                  </TableCell>
                  <TableCell sx={tableCellHeadSx} width={tableWidthSx.name}>
                    <Typography sx={typographySx}>
                      Ngành nghề kinh doanh
                    </Typography>
                  </TableCell>
                  <TableCell sx={tableCellHeadSx} width={tableWidthSx.name}>
                    <Typography sx={typographySx}>Quận/ huyện</Typography>
                  </TableCell>
                  <TableCell sx={tableCellHeadSx} width={tableWidthSx.name}>
                    <Typography sx={typographySx}>Phường/ xã</Typography>
                  </TableCell>
                  <TableCell sx={tableCellHeadSx} width={tableWidthSx.status}>
                    <Typography sx={typographySx}>Trạng thái</Typography>
                  </TableCell>
                  <TableCell sx={tableCellHeadSx} width="auto">
                    <Typography sx={typographySx}>Thao tác</Typography>
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell width={tableWidthSx.checkBox}>
                    <TextField hidden size="small" fullWidth />
                  </TableCell>
                  <TableCell width={tableWidthSx.name}>
                    <TextField
                      value={selectedBussinessName}
                      onChange={(e) => {
                        setSelectedBussinessName(e.target.value);
                        setDepartmentPage((prev) => ({
                          ...prev,
                          page: 0,
                        }));
                        setTriggerSearch(true);
                      }}
                      sx={inputSx}
                      size="small"
                      fullWidth
                    />
                  </TableCell>
                  <TableCell width={tableWidthSx.name}>
                    <TextField
                      sx={inputSx}
                      size="small"
                      fullWidth
                      value={selectBussinessTaxCode}
                      onChange={(e) => {
                        setSelectBussinessTaxCode(e.target.value);
                        setDepartmentPage((prev) => ({
                          ...prev,
                          page: 0,
                        }));
                        setTriggerSearch(true);
                      }}
                    />
                  </TableCell>
                  <TableCell width={tableWidthSx.name}>
                    <FormControl sx={inputSx} size="small" fullWidth>
                      <Select
                        value={businessType ?? ""}
                        onChange={(e) => {
                          setBusinessType(e.target.value as BusinessType);
                          setDepartmentPage((prev) => ({
                            ...prev,
                            page: 0,
                          }));
                          setTriggerSearch(true);
                        }}
                        displayEmpty
                        inputProps={{ "aria-label": "Without label" }}
                      >
                        <MenuItem value="">
                          <em>Tất cả</em>
                        </MenuItem>
                        {Object.entries(BusinessType).map(([key, value]) => (
                          <MenuItem key={key} value={value}>
                            {value}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell width={tableWidthSx.name}>
                    <TextField
                      sx={inputSx}
                      size="small"
                      fullWidth
                      value={businessField}
                      onChange={(e) => {
                        setBusinessField(e.target.value);
                        setDepartmentPage((prev) => ({
                          ...prev,
                          page: 0,
                        }));
                        setTriggerSearch(true);
                      }}
                    />
                  </TableCell>
                  <TableCell width={tableWidthSx.name}>
                    <FormControl sx={inputSx} fullWidth>
                      <Autocomplete
                        size="small"
                        options={hcmDistricts}
                        value={selectedDistrict || null}
                        onChange={(_, value) => {
                          setSelectedDistrict(value);
                          setSelectedWard(null); // Reset ward when district changes
                          setDepartmentPage((prev) => ({
                            ...prev,
                            page: 0,
                          }));
                          setTriggerSearch(true);
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            placeholder="Chọn quận/huyện"
                          />
                        )}
                      />
                    </FormControl>
                  </TableCell>
                  <TableCell width={tableWidthSx.name}>
                    <FormControl sx={inputSx} fullWidth>
                      <Autocomplete
                        size="small"
                        options={wardOptions}
                        value={selectedWard || null}
                        onChange={(_, value) => {
                          setSelectedWard(value);
                          setDepartmentPage((prev) => ({
                            ...prev,
                            page: 0,
                          }));
                          setTriggerSearch(true);
                        }}
                        disabled={!selectedDistrict}
                        renderInput={(params) => (
                          <TextField {...params} placeholder="Chọn phường/xã" />
                        )}
                      />
                    </FormControl>
                  </TableCell>
                  <TableCell width={tableWidthSx.status}></TableCell>
                  <TableCell width="auto"></TableCell>
                </TableRow>
              </TableHead>

              {/* <TableBody>
              {departmentPage?.items?.map((row) => (
                <TableRow key={row.id} sx={tableBodySx}>
                  <TableCell width={tableWidthSx.checkBox}>
                    <Checkbox
                      sx={{ width: "24px", height: "24px" }}
                      checked={selectedIds.includes(row.id)}
                      onChange={() => handleSelect(row.id)}
                    />
                  </TableCell>
                  <TableCell width={tableWidthSx.name}>{row.name}</TableCell>
                  <TableCell width={tableWidthSx.name}>{row.taxForm}</TableCell>
                  <TableCell width={tableWidthSx.name}>
                    {row.businessType}
                  </TableCell>
                  <TableCell width={tableWidthSx.name}>
                    {row.businessMain}
                  </TableCell>
                  <TableCell width={tableWidthSx.name}>
                    {row.district}
                  </TableCell>
                  <TableCell width={tableWidthSx.name}>{row.ward}</TableCell>
                  <TableCell width={tableWidthSx.status}>
                    <Switch
                      checked={row.active}
                      onChange={() => handleToggleStatus(row.id)}
                    />
                  </TableCell>
                  <TableCell width={tableWidthSx.name}>
                    <IconButton
                      onClick={() =>
                        router.push(
                          `/dashboard/departments?view=true&id=${row.id}`
                        )
                      }
                    >
                      <Visibility />
                    </IconButton>
                    <IconButton
                      onClick={() =>
                        router.push(
                          `/dashboard/departments?edit=true&id=${row.id}`
                        )
                      }
                    >
                      <Edit />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {departmentPage.items.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} align="center">
                    Không có dữ liệu
                  </TableCell>
                </TableRow>
              )}
            </TableBody> */}

              <TableBody>
                {departmentPage?.items?.map((row) => (
                  <TableRow key={row.id} sx={tableBodySx}>
                    <TableCell width={tableWidthSx.checkBox}>
                      {hasPermission(RoleType.ADMIN_G_DEPARTMENT_DELETE) && (
                        <Checkbox
                          sx={{ width: "24px", height: "24px" }}
                          checked={selectedIds.includes(row.id)}
                          onChange={() => handleSelect(row.id)}
                        />
                      )}
                    </TableCell>
                    <TableCell width={tableWidthSx.name}>{row.name}</TableCell>
                    <TableCell width={tableWidthSx.name}>
                      {row.taxForm}
                    </TableCell>
                    <TableCell width={tableWidthSx.name}>
                      {row.businessType}
                    </TableCell>
                    <TableCell width={tableWidthSx.name}>
                      {row.businessMain}
                    </TableCell>
                    <TableCell width={tableWidthSx.name}>
                      {row.district}
                    </TableCell>
                    <TableCell width={tableWidthSx.name}>{row.ward}</TableCell>
                    <TableCell width={tableWidthSx.status}>
                      {hasPermission(RoleType.ADMIN_G_DEPARTMENT_UPDATE) && (
                        <Switch
                          checked={row.active}
                          onChange={() => handleToggleStatus(row.id)}
                        />
                      )}
                    </TableCell>
                    <TableCell width={tableWidthSx.name}>
                      {hasPermission(RoleType.ADMIN_G_DEPARTMENT_VIEW) && (
                        <IconButton
                          onClick={() =>
                            router.push(
                              `/dashboard/departments?view=true&id=${row.id}`
                            )
                          }
                        >
                          <Visibility />
                        </IconButton>
                      )}
                      {hasPermission(RoleType.ADMIN_G_DEPARTMENT_UPDATE) && (
                        <IconButton
                          onClick={() =>
                            router.push(
                              `/dashboard/departments?edit=true&id=${row.id}`
                            )
                          }
                        >
                          <Edit />
                        </IconButton>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                {departmentPage.items.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} align="center">
                      Không có dữ liệu
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <Box sx={boxPagination}>
            <TablePagination
              component="div"
              count={departmentPage.totalItems}
              page={departmentPage.page - 1}
              onPageChange={handleChangePage}
              rowsPerPage={departmentPage.limit}
              onRowsPerPageChange={handleChangeRowsPerPage}
              labelRowsPerPage="Số hàng mỗi trang"
              rowsPerPageOptions={[5, 10, 20, 50]}
            />
          </Box>
        </Box>

        <PopUp
          setSelectedIds={setSelectedIds}
          selectedIds={selectedIds}
          onDeleted={() => {
            fetchData(new DepartmentFilterModel(1, 10));
          }}
          // onDeleted={() => {
          //   const newPage =
          //     departmentPage.items.length === selectedIds.length &&
          //     departmentPage.page > 0
          //       ? departmentPage.page - 1
          //       : departmentPage.page;
          //   setDepartmentPage((prev) => ({ ...prev, page: newPage }));
          //   setSelectedIds([]); // Clear selected IDs after deletion
          // }}
        />

        <NotificationDialog
          open={open}
          onClose={handleClose}
          title={title}
          message={message}
          severity={severity as AlertColor}
        />
      </Box>
    </LoadingScreen>
  );
};

export default ManageDepartment;
