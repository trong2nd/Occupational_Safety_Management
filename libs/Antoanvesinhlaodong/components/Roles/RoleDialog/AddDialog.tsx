import PermissionService from "@libs/Antoanvesinhlaodong/services/PermissionService";
import RoleService from "@libs/Antoanvesinhlaodong/services/RoleService";
import { PermissionModel } from "@libs/shared/core/models/permission/permission.model";
import { RoleModel } from "@libs/shared/core/models/role/role.model";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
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
} from "@mui/material";
import { set } from "lodash";
import React, { useEffect, useState } from "react";

interface AddRoleDialogProps {
  open: boolean;
  onClose: () => void;
}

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
  width: "100%",
  overflow: "auto",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  margin: "5px",
  marginBottom: "10px",
};

const textFiledSx = {
  width: "360px",
  margin: "5px",
  fontweight: 400,
  marginBottom: "1 0px",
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

const fieldSx = {
  height: "40px",
  borderRadius: "4px",
  border: "1px solid #919EAB52",
  backgroundColor: "#FFFFFF",
};

const arrowSx = {
  width: "24px",
  height: "24px",
  color: "#000000",
  border: "2px",
};

const columnWidths = {
  icon: 73,
  checkbox: 157,
  code: 300,
  name: 300,
};

const AddRoleDialog: React.FC<AddRoleDialogProps> = ({ open, onClose }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [permissions, setPermissions] = useState<PermissionModel[] | []>([]);
  const [openTable, setOpen] = React.useState<{ [key: number]: boolean }>({});
  const [checkedPermissions, setCheckedPermissions] = useState<{
    [key: string]: boolean;
  }>({});

  const [roleCode, setRoleCode] = useState("");
  const [roleName, setRoleName] = useState("");
  const [errors, setErrors] = useState<{ code?: string; name?: string }>({});

  const fetchPermissions = async () => {
    try {
      const response = await PermissionService.getAll();

      // console.log(response);
      setPermissions(response || []);
    } catch (error) {
      console.error("Failed to fetch permissions:", error);
    }
  };

  useEffect(() => {
    fetchPermissions();
  }, []);

  const togglebarHandler = (index: number) => {
    setOpen((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleParentCheckboxChange = (
    parentCode: string,
    subPermissions: PermissionModel["subPermissions"] = []
  ) => {
    const allChecked = subPermissions.every(
      (sp) => !!checkedPermissions[sp.code]
    );
    const updated: { [key: string]: boolean } = {
      [parentCode]: !allChecked, // toggle parent
    };

    subPermissions.forEach((sp) => {
      updated[sp.code] = !allChecked; // set all sub-permissions to same
    });

    setCheckedPermissions((prev) => ({
      ...prev,
      ...updated,
    }));
  };

  const handleCheckboxChange = (code: string) => {
    setCheckedPermissions((prev) => ({
      ...prev,
      [code]: !prev[code],
    }));
  };

  const handleSave = async () => {
    const newErrors: { code?: string; name?: string } = {};

    if (!roleCode.trim()) newErrors.code = "Vui lòng nhập mã vai trò";
    if (!roleName.trim()) newErrors.name = "Vui lòng nhập tên vai trò";

    // Nếu rỗng, dừng lại
    if (Object.keys(newErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...newErrors }));
      return;
    }

    // Kiểm tra lại trùng (phòng khi nhập xong vẫn trùng)
    const res = await RoleService.search({
      page: 1,
      limit: 10,
      code: roleCode,
      name: roleName,
    });

    const codeExists = res.items.some((r) => r.code === roleCode);
    const nameExists = res.items.some((r) => r.name === roleName);

    if (codeExists || nameExists) {
      setErrors((prev) => ({
        ...prev,
        code: codeExists ? "Mã vai trò đã tồn tại" : prev.code,
        name: nameExists ? "Tên vai trò đã tồn tại" : prev.name,
      }));
      return;
    }

    // ✅ Lưu thành công
    console.log("Lưu role:", { roleCode, roleName });

    setRoleCode("");
    setRoleName("");
    setErrors({});
    onClose();
  };

  const checkRoleCodeExists = async (code: string) => {
    const res = await RoleService.search({ page: 1, limit: 10, code });
    const exists = res.items.some((r) => r.code === code);
    setErrors((prev) => ({
      ...prev,
      code: exists ? "Mã vai trò đã tồn tại" : undefined,
    }));
  };

  const checkRoleNameExists = async (name: string) => {
    const res = await RoleService.search({ page: 1, limit: 10, name });
    const exists = res.items.some((r) => r.name === name);
    setErrors((prev) => ({
      ...prev,
      name: exists ? "Tên vai trò đã tồn tại" : undefined,
    }));
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <Box sx={boxtitleSx}>
        <DialogTitle sx={titleSx}>Thêm mới vai trò</DialogTitle>
      </Box>

      <DialogContent>
        <Box sx={boxSx}>
          <TextField
            sx={textFiledSx}
            label="Role Code"
            required
            value={roleCode}
            onChange={(e) => {
              const value = e.target.value;
              setRoleCode(value);
              checkRoleCodeExists(value); // Check khi gõ
            }}
            error={Boolean(errors.code)}
            helperText={errors.code}
          />

          <TextField
            sx={textFiledSx}
            label="Role Name"
            required
            value={roleName}
            onChange={(e) => {
              const value = e.target.value;
              setRoleName(value);
              checkRoleNameExists(value); // Check khi gõ
            }}
            error={Boolean(errors.name)}
            helperText={errors.name}
          />
        </Box>

        <Box sx={boxSx}>
          <Box>
            <TableContainer>
              <Table sx={{ tableLayout: "fixed" }}>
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

                    <TableCell sx={tableCellHeadSx} width={columnWidths.code}>
                      Permission Code
                    </TableCell>
                    <TableCell sx={tableCellHeadSx} width={columnWidths.name}>
                      Permission Name
                    </TableCell>
                  </TableRow>

                  <TableRow>
                    <TableCell>
                      <TextField hidden size="small" fullWidth />
                    </TableCell>
                    <TableCell>
                      <TextField hidden size="small" fullWidth />
                    </TableCell>

                    <TableCell>
                      <TextField sx={fieldSx} size="small" fullWidth />
                    </TableCell>
                    <TableCell>
                      <TextField sx={fieldSx} size="small" fullWidth />
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {permissions?.map((row, index) => {
                    const isOpen = openTable[index] || false;
                    return (
                      <React.Fragment key={row.id}>
                        <TableRow>
                          <TableCell
                            onClick={() => togglebarHandler(index)}
                            sx={{ cursor: "pointer" }}
                            width={columnWidths.icon}
                          >
                            {isOpen ? (
                              <KeyboardArrowUp sx={arrowSx} />
                            ) : (
                              <KeyboardArrowDown sx={arrowSx} />
                            )}
                          </TableCell>
                          <TableCell width={columnWidths.checkbox}>
                            <Checkbox
                              checked={
                                !!checkedPermissions[row.code] &&
                                row.subPermissions?.every(
                                  (sp) => checkedPermissions[sp.code]
                                )
                              }
                              indeterminate={
                                row.subPermissions?.some(
                                  (sp) => checkedPermissions[sp.code]
                                ) &&
                                !row.subPermissions?.every(
                                  (sp) => checkedPermissions[sp.code]
                                )
                              }
                              onChange={() =>
                                handleParentCheckboxChange(
                                  row.code,
                                  row.subPermissions
                                )
                              }
                              sx={{
                                width: "24px",
                                height: "24px",
                                color: "#1890FF",
                              }}
                            />
                          </TableCell>

                          <TableCell sx={tableCellSx} width={columnWidths.code}>
                            {row.code}
                          </TableCell>
                          <TableCell sx={tableCellSx} width={columnWidths.name}>
                            {row.name}
                          </TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell colSpan={4} sx={{ padding: 0 }}>
                            <Collapse in={isOpen} timeout="auto" unmountOnExit>
                              <Box component="div">
                                <Table>
                                  <TableBody>
                                    {row.subPermissions?.map(
                                      (item, subIndex) => (
                                        <TableRow key={subIndex}>
                                          <TableCell
                                            width={columnWidths.icon}
                                          ></TableCell>

                                          <TableCell
                                            width={columnWidths.checkbox}
                                          >
                                            <Checkbox
                                              checked={
                                                !!checkedPermissions[item.code]
                                              }
                                              onChange={() =>
                                                handleCheckboxChange(item.code)
                                              }
                                              sx={{
                                                width: "24px",
                                                height: "24px",
                                                color: "#1890FF",
                                              }}
                                            />
                                          </TableCell>

                                          <TableCell
                                            width={columnWidths.code}
                                            sx={{ paddingLeft: "35px" }}
                                          >
                                            {item.code}
                                          </TableCell>

                                          <TableCell width={columnWidths.name}>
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
                      </React.Fragment>
                    );
                  })}
                </TableBody>
              </Table>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                }}
              >
                <TablePagination
                  component="div"
                  count={10}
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
            </TableContainer>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Hủy</Button>
        <Button
          variant="contained"
          onClick={() => {
            handleSave();
          }}
        >
          Lưu
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddRoleDialog;
