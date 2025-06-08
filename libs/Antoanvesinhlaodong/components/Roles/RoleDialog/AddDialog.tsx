"use client";

import PermissionService from "@libs/Antoanvesinhlaodong/services/PermissionService";
import RoleService from "@libs/Antoanvesinhlaodong/services/RoleService";
import { PermissionModel } from "@libs/shared/core/models/permission/permission.model";
import { SubPermissionModel } from "@libs/shared/core/models/permission/sub-permission.model";
import { CreateRoleModel } from "@libs/shared/core/models/role/create-role.model";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  TablePagination,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Collapse,
  Checkbox,
  CircularProgress,
} from "@mui/material";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import StatusDialog from "../../Dialog/StatusDialog";
import { RoleModel } from "@libs/shared/core/models/role/role.model";
import { UpdateRoleModel } from "@libs/shared/core/models/role/update-role.model";
import { PermissionFilterModel } from "@libs/shared/core/models/permission/permission-filter.model";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";

const titleSx = {
  fontWeight: 700,
  fontSize: "20px",
  lineheight: "24px",
  color: "#212B36",
};

const boxtitleSx = {
  width: "100%",
  overflow: "auto",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  margin: "5px",
  borderBottom: "1px solid #0000001A",
};

const boxSx = {
  // Applies to the Box containing Role Code/Name TextFields
  height: "100%",
  width: "100%",
  display: "flex", // Keeps TextFields side-by-side if space allows
  alignItems: "center",
  justifyContent: "space-between", // Adjust as needed, 'flex-start' or 'space-around' might be better
  gap: "16px", // Adds space between TextFields
  margin: "5px",
  marginBottom: "10px",
};

const textFiledSx = {
  // width: "360px", // Allow TextField to be more flexible with flexbox
  flex: 1, // Allows TextFields to share space
  margin: "5px",
  fontweight: 400,
  marginBottom: "10px",
};

const tableCellHeadSx = {
  fontSize: "14px",
  fontWeight: "bold",
  color: "#212B36",
  lineheight: "20px",
};

const tableCellSx = {
  fontSize: "14px",
  fontWeight: "400",
  color: "#212B36",
  lineheight: "20px",
};

const arrowSx = {
  width: "24px",
  height: "24px",
  color: "#000000",
};

const columnWidths = {
  icon: 73,
  checkbox: 150,
  code: "auto",
  name: "auto",
};

interface AddRoleDialogProps {
  open: boolean;
  onClose: () => void;
  onCreateSuccess: (newRole: RoleModel) => void;
}

const AddRoleDialog: React.FC<AddRoleDialogProps> = ({
  open,
  onClose,
  onCreateSuccess,
}) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [permissions, setPermissions] = useState<PermissionModel[]>([]);

  const [permissionPage, setPermissionPage] = useState<
    PageResponse<PermissionModel>
  >({ items: [], page: 1, limit: 10, totalPages: 0, totalItems: 0 });

  const [openTable, setOpen] = React.useState<{ [key: number]: boolean }>({});
  const [checkedPermissions, setCheckedPermissions] = useState<{
    [key: string]: boolean;
  }>({});

  const [roleCode, setRoleCode] = useState<string>("");
  const [roleName, setRoleName] = useState<string>("");

  const [permisionCode, setPermisionCode] = useState<string>("");
  const [permisionName, setPermisionName] = useState<string>("");

  const [roleEdit, setRoleEdit] = useState<RoleModel | null>(null);
  const [errors, setErrors] = useState<{ code?: string; name?: string }>({});

  // const [openSu, setOpenSuccess] = useState(false);
  // const [openError, setOpenError] = useState(false);

  const [loading, setLoading] = useState<boolean>(false);

  const searchParams = useSearchParams();

  const isCreate = searchParams.get("add") !== null;
  const isEdit = searchParams.get("edit") !== null;

  const [openDialogCreate, setOpenDialogCreate] = useState(false);
  const [messageRole, setMessageRole] = useState<string>("");
  const [severity, setSeverity] = useState<
    "success" | "error" | "info" | "warning"
  >("success");

  const fetchRole = async (id: string) => {
    // This is used after an update
    try {
      setLoading(true);
      const response = await RoleService.getById(id);
      setRoleEdit(response);
      setRoleName(response?.name || "");
      setRoleCode(response?.code || "");
      // Re-populating checkedPermissions after fetching role might be needed if UI should reflect immediate update
    } catch (error) {
      console.error("Failed to fetch role:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // console.log(permisionCode, permisionName);
    // console.log("code changed", permisionCode);
    // console.log("name changed", permisionName);
    const filter = new PermissionFilterModel(
      page + 1,
      rowsPerPage,
      permisionCode,
      permisionName
    );

    // console.log(filter);
    const search = async () => {
      try {
        const response = await PermissionService.search(filter);

        // console.log(response);
        setPermissions(response.items || []);

        setPermissionPage(response);

        setPage(response.page - 1);
        setRowsPerPage(response.limit);
      } catch (error) {
        console.error("Failed to fetch permissions:", error);
      }
    };
    search();
  }, [permisionCode, permisionName, rowsPerPage, page]);

  useEffect(() => {
    const fetchDataAndSetupDialog = async () => {
      if (!open) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setRoleName("");
      setRoleCode("");
      setRoleEdit(null);
      setCheckedPermissions({});
      setErrors({});
      setOpen({}); // Reset collapsible table state

      const currentIsEdit = searchParams.get("edit") !== null;
      const currentId = searchParams.get("id");

      try {
        const allPermissionsResponse = await PermissionService.getAll();
        const freshPermissions = allPermissionsResponse || [];
        setPermissions(freshPermissions);

        if (currentIsEdit && currentId) {
          const role = await RoleService.getById(currentId);
          setRoleEdit(role);
          setRoleName(role?.name || "");
          setRoleCode(role?.code || "");

          if (role && freshPermissions.length > 0) {
            const checked: { [key: string]: boolean } = {};
            freshPermissions.forEach((permission) => {
              permission.subPermissions?.forEach((sub) => {
                const matched = role?.subPermissions?.find(
                  (r) => r.code === sub.code
                );
                if (matched) {
                  checked[sub.code] = true;
                }
              });
              const allSubChecked =
                permission.subPermissions?.length &&
                permission.subPermissions.every((sub) => !!checked[sub.code]);
              if (allSubChecked) {
                checked[permission.code] = true;
              } else if (
                (!permission.subPermissions ||
                  permission.subPermissions.length === 0) &&
                role?.subPermissions?.some((r) => r.code === permission.code)
              ) {
                checked[permission.code] = true;
              }
            });
            setCheckedPermissions(checked);
          }
        }
      } catch (error) {
        console.error("Error loading data for dialog:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDataAndSetupDialog();
  }, [open, searchParams]);

  const togglebarHandler = (index: number) => {
    setOpen((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleParentCheckboxChange = (
    parentCode: string,
    subPermissionsList: PermissionModel["subPermissions"] = []
  ) => {
    const isCurrentlyFullyCheckedOrIndeterminate = subPermissionsList.some(
      (sp) => !!checkedPermissions[sp.code]
    );
    const newCheckedStateForAll =
      !isCurrentlyFullyCheckedOrIndeterminate ||
      !subPermissionsList.every((sp) => !!checkedPermissions[sp.code]);

    setCheckedPermissions((prev) => {
      const updated = { ...prev, [parentCode]: newCheckedStateForAll };
      subPermissionsList.forEach((sp) => {
        updated[sp.code] = newCheckedStateForAll;
      });
      return updated;
    });
  };

  const handleCheckboxChange = (code: string, parentCode?: string) => {
    setCheckedPermissions((prev) => {
      const newCheckedState = !prev[code];
      const updated = { ...prev, [code]: newCheckedState };

      if (parentCode) {
        const parentPermission = permissions.find((p) => p.code === parentCode);
        if (parentPermission?.subPermissions) {
          const allSubChecked = parentPermission.subPermissions.every((sp) =>
            sp.code === code ? newCheckedState : !!updated[sp.code]
          );
          updated[parentCode] = allSubChecked;
        }
      }
      return updated;
    });
  };

  const handleSave = async () => {
    const newErrors: { code?: string; name?: string } = {};
    if (!roleCode.trim()) newErrors.code = "Vui lòng nhập mã vai trò";
    if (!roleName.trim()) newErrors.name = "Vui lòng nhập tên vai trò";

    if (Object.keys(newErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...newErrors }));
      return;
    }

    const currentIsCreate = searchParams.get("add") !== null;

    if (currentIsCreate) {
      const res = await RoleService.checkCode(roleCode);
      if (res) {
        setErrors((prev) => ({ ...prev, code: "Mã vai trò đã tồn tại" }));
        return;
      }
    }

    const selectedSubPermissions: SubPermissionModel[] = [];
    permissions.forEach((parentPerm) => {
      if (
        checkedPermissions[parentPerm.code] &&
        (!parentPerm.subPermissions || parentPerm.subPermissions.length === 0)
      ) {
        // Add parent if it's checked and has no children (or if it's a direct permission)
        if (!selectedSubPermissions.find((sp) => sp.code === parentPerm.code)) {
          selectedSubPermissions.push(
            new SubPermissionModel(
              parentPerm.id,
              parentPerm.name,
              parentPerm.code
            )
          );
        }
      }
      parentPerm.subPermissions?.forEach((sub) => {
        if (checkedPermissions[sub.code]) {
          if (!selectedSubPermissions.find((sp) => sp.code === sub.code)) {
            selectedSubPermissions.push(
              new SubPermissionModel(sub.id, sub.name, sub.code)
            );
          }
        }
      });
    });

    const payload = currentIsCreate
      ? new CreateRoleModel(roleCode, roleName, selectedSubPermissions)
      : new UpdateRoleModel(roleName, selectedSubPermissions);

    setLoading(true);
    try {
      let response: RoleModel | null = null;

      if (currentIsCreate) {
        response = await RoleService.create(payload as CreateRoleModel);
      } else if (roleEdit?.id) {
        response = await RoleService.update(
          roleEdit.id,
          payload as UpdateRoleModel
        );
        if (response) await fetchRole(response.id); // Refetch to show updated data if needed (name/code won't change here)
      }

      if (response) {
        onCreateSuccess(response);
        setOpenDialogCreate(true);
        setMessageRole("Thêm vai trò thành công");
        setSeverity("success");
        onClose(); // Close dialog on success
      } else {
        throw new Error("Operation failed to return a valid response.");
      }
    } catch (error) {
      console.error("Failed to save role:", error);
      setOpenDialogCreate(true);
      setMessageRole("Thêm vai trò thất bại");
      setSeverity("error");
    } finally {
      setLoading(false);
      // No need to reset roleCode, roleName here if onClose handles it or useEffect does on reopen
    }
  };

  const checkRoleCodeExists = async (code: string) => {
    if (searchParams.get("add") !== null && code.trim()) {
      const res = await RoleService.search({ page: 1, limit: 1, code });
      const exists = res.items.some(
        (r) => r.code === code && (!roleEdit || r.id !== roleEdit.id)
      ); // Ensure not checking against self in edit
      setErrors((prev) => ({
        ...prev,
        code: exists ? "Mã vai trò đã tồn tại" : undefined,
      }));
    } else if (searchParams.get("add") !== null) {
      setErrors((prev) => ({ ...prev, code: undefined }));
    }
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
        <Box sx={boxtitleSx}>
          <DialogTitle sx={titleSx}>
            {isCreate ? "Tạo mã vai trò" : "Sửa mã vai trò"}
          </DialogTitle>
        </Box>

        <DialogContent
          sx={{
            minHeight: loading
              ? "350px"
              : undefined /* Ensure DialogContent has min height during load */,
          }}
        >
          {loading ? (
            <Box sx={boxSx}>
              <CircularProgress />
            </Box>
          ) : (
            <>
              {" "}
              {/* Removed the nested DialogContent here */}
              <Box sx={boxSx}>
                <TextField
                  sx={textFiledSx}
                  label="Role Code"
                  required
                  value={roleCode}
                  onChange={(e) => {
                    const value = e.target.value;
                    setRoleCode(value);
                    if (isCreate) checkRoleCodeExists(value);
                  }}
                  onBlur={(e) => {
                    if (isCreate) checkRoleCodeExists(e.target.value);
                  }}
                  error={Boolean(errors.code)}
                  helperText={errors.code}
                  disabled={isEdit || loading}
                />
                <TextField
                  sx={textFiledSx}
                  label="Role Name"
                  required
                  value={roleName}
                  onChange={(e) => {
                    const value = e.target.value;
                    setRoleName(value);
                    if (!value.trim())
                      setErrors((prev) => ({
                        ...prev,
                        name: "Vui lòng nhập tên vai trò",
                      }));
                    else setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  error={Boolean(errors.name)}
                  helperText={errors.name}
                  disabled={loading}
                />
              </Box>
              {/* Permissions Table Section */}
              <Box
                sx={{
                  width: "100%",
                  marginTop: "20px" /* Add some top margin */,
                }}
              >
                <TableContainer
                  sx={{
                    maxHeight: 350 /* Consistent height for the table scroll area */,
                  }}
                >
                  <Table stickyHeader sx={{ tableLayout: "fixed" }}>
                    <TableHead sx={{ backgroundColor: "#F4F6F8" }}>
                      <TableRow>
                        <TableCell
                          sx={tableCellHeadSx}
                          width={columnWidths.icon}
                        ></TableCell>
                        <TableCell
                          sx={tableCellHeadSx}
                          width={columnWidths.checkbox}
                        ></TableCell>

                        <TableCell
                          sx={tableCellHeadSx}
                          width={columnWidths.code}
                        >
                          Permission Code
                        </TableCell>
                        <TableCell
                          sx={tableCellHeadSx}
                          width={columnWidths.name}
                        >
                          Permission Name
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell width={columnWidths.icon}>
                          <TextField hidden size="small" fullWidth />
                        </TableCell>

                        <TableCell
                          sx={tableCellHeadSx}
                          width={columnWidths.checkbox}
                        >
                          <TextField hidden size="small" fullWidth />
                        </TableCell>

                        <TableCell
                          sx={tableCellHeadSx}
                          width={columnWidths.code}
                        >
                          <TextField
                            sx={{ backgroundColor: "#ffffff" }}
                            size="small"
                            fullWidth
                            onChange={(e) => {
                              setPermisionCode(e.target.value);
                            }}
                          />
                        </TableCell>

                        <TableCell
                          sx={tableCellHeadSx}
                          width={columnWidths.name}
                        >
                          <TextField
                            sx={{ backgroundColor: "#ffffff" }}
                            size="small"
                            fullWidth
                            onChange={(e) => {
                              setPermisionName(e.target.value);
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    </TableHead>

                    <TableBody>
                      {permissions
                        .slice(
                          page * rowsPerPage,
                          page * rowsPerPage + rowsPerPage
                        )
                        .map((row, mapIndex) => {
                          const actualIndex = page * rowsPerPage + mapIndex;
                          const isOpen = openTable[actualIndex] || false;

                          const parentIsChecked =
                            !!checkedPermissions[row.code];
                          const parentIsIndeterminate =
                            !parentIsChecked &&
                            !!row.subPermissions?.some(
                              (sp) => !!checkedPermissions[sp.code]
                            );

                          return (
                            <React.Fragment key={row.id}>
                              <TableRow hover>
                                <TableCell
                                  onClick={
                                    row.subPermissions &&
                                    row.subPermissions.length > 0
                                      ? () => togglebarHandler(actualIndex)
                                      : undefined
                                  }
                                  sx={{
                                    cursor:
                                      row.subPermissions &&
                                      row.subPermissions.length > 0
                                        ? "pointer"
                                        : "default",
                                  }}
                                >
                                  {row.subPermissions &&
                                  row.subPermissions.length > 0 ? (
                                    isOpen ? (
                                      <KeyboardArrowUp sx={arrowSx} />
                                    ) : (
                                      <KeyboardArrowDown sx={arrowSx} />
                                    )
                                  ) : null}
                                </TableCell>
                                <TableCell>
                                  <Checkbox
                                    checked={parentIsChecked}
                                    indeterminate={parentIsIndeterminate}
                                    onChange={() =>
                                      handleParentCheckboxChange(
                                        row.code,
                                        row.subPermissions
                                      )
                                    }
                                    disabled={loading}
                                    sx={{
                                      width: "24px",
                                      height: "24px",
                                      color: "#1890FF",
                                    }}
                                  />
                                </TableCell>
                                <TableCell sx={tableCellSx}>
                                  {row.code}
                                </TableCell>
                                <TableCell sx={tableCellSx}>
                                  {row.name}
                                </TableCell>
                              </TableRow>
                              {row.subPermissions &&
                                row.subPermissions.length > 0 && (
                                  <TableRow>
                                    <TableCell
                                      colSpan={4}
                                      sx={{ padding: 0, borderBottom: "none" }}
                                    >
                                      <Collapse
                                        in={isOpen}
                                        timeout="auto"
                                        unmountOnExit
                                      >
                                        <Box
                                          sx={{
                                            margin: 1,
                                            backgroundColor: "#FAFAFA",
                                            padding: "8px",
                                          }}
                                        >
                                          <Table size="small">
                                            <TableBody>
                                              {row.subPermissions.map(
                                                (item, subIndex) => (
                                                  <TableRow
                                                    key={item.id || subIndex}
                                                    hover
                                                  >
                                                    <TableCell
                                                      width={columnWidths.icon}
                                                      sx={{ border: "none" }}
                                                    ></TableCell>
                                                    <TableCell
                                                      width={
                                                        columnWidths.checkbox
                                                      }
                                                      sx={{ border: "none" }}
                                                    >
                                                      <Checkbox
                                                        checked={
                                                          !!checkedPermissions[
                                                            item.code
                                                          ]
                                                        }
                                                        onChange={() =>
                                                          handleCheckboxChange(
                                                            item.code,
                                                            row.code
                                                          )
                                                        }
                                                        disabled={loading}
                                                        sx={{
                                                          width: "24px",
                                                          height: "24px",
                                                          color: "#1890FF",
                                                        }}
                                                      />
                                                    </TableCell>
                                                    <TableCell
                                                      sx={{
                                                        ...tableCellSx,
                                                        paddingLeft: "35px",
                                                        border: "none",
                                                      }}
                                                    >
                                                      {item.code}
                                                    </TableCell>
                                                    <TableCell
                                                      sx={{
                                                        ...tableCellSx,
                                                        border: "none",
                                                      }}
                                                    >
                                                      {item.name}
                                                    </TableCell>
                                                  </TableRow>
                                                )
                                              )}
                                            </TableBody>
                                          </Table>
                                        </Box>
                                      </Collapse>
                                    </TableCell>
                                  </TableRow>
                                )}
                            </React.Fragment>
                          );
                        })}
                    </TableBody>
                  </Table>
                </TableContainer>

                <TablePagination
                  component="div"
                  count={permissionPage.totalItems} // Corrected count
                  page={page}
                  onPageChange={(e, newPage) => setPage(newPage)}
                  rowsPerPage={rowsPerPage}
                  labelRowsPerPage="Số hàng mỗi trang"
                  onRowsPerPageChange={(e) => {
                    setRowsPerPage(parseInt(e.target.value, 10));
                    setPage(0);
                  }}
                  rowsPerPageOptions={[10, 25, 50]}
                />
              </Box>
            </>
          )}
        </DialogContent>

        {!loading && (
          <DialogActions>
            <Button
              onClick={() => {
                onClose();
                // Resetting state here is good practice, though useEffect also resets on open
                setRoleCode("");
                setRoleName("");
                setErrors({});
                setCheckedPermissions({});
                setOpen({});
              }}
            >
              Hủy
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                handleSave();
              }}
              disabled={Object.values(errors).some((err) => !!err) || loading}
            >
              Lưu
            </Button>
          </DialogActions>
        )}
      </Dialog>

      {/* Status Popups */}
      <StatusDialog
        open={openDialogCreate}
        onClose={() => setOpenDialogCreate(false)}
        title="Thông báo"
        message={messageRole}
        severity={severity}
      />
      {/* <StatusDialog
        open={openError}
        onClose={() => setOpenError(false)}
        title="Lỗi"
        message={
          isCreate
            ? "Thêm vai trò không thành công."
            : "Cập nhật vai trò không thành công."
        }
        severity="error"
      /> */}
    </>
  );
};

export default AddRoleDialog;
