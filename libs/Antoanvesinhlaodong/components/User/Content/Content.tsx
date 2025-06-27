"use client";
import React, { useEffect, useState, useCallback } from "react"; // Import useCallback
import {
  Autocomplete,
  Checkbox,
  Switch,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  TablePagination,
  Button,
  MenuItem,
  AlertColor,
  CircularProgress,
} from "@mui/material";
import {
  boxSx,
  fieldSx,
  tableCellHeadSx,
  tableCellSx,
} from "@libs/components/Roles/content/Content";
import CreateIcon from "@mui/icons-material/Create";
import { UserModel } from "@libs/shared/core/models/user/user.model";
import PopUp from "@libs/Antoanvesinhlaodong/components/Departments/Popup/PopUp";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { Download, Key } from "@mui/icons-material";
import UserService from "@libs/Antoanvesinhlaodong/services/UserService";
import AddUserDialog from "@libs/Antoanvesinhlaodong/components/User/UserDialog/UserDiaLog";
import { useRouter } from "next/navigation";
import { UserFilterModel } from "@libs/shared/core/models/user/user-filter.model";
import RoleService from "@libs/Antoanvesinhlaodong/services/RoleService";
import { RoleModel } from "@libs/shared/core/models/role/role.model";
import { toUpper } from "lodash";
import { DepartmentService } from "@libs/Antoanvesinhlaodong/services/DepartmentService";
import { DepartmentModel } from "@libs/shared/core/models/department/department.model";
// import NotificationDialog from "../../Dialog/ImportExportDialog";
import NotificationDialog from "@libs/components/Dialog/ImportExportDialog";

import { useAuth } from "@libs/Antoanvesinhlaodong/Context/AuthContext";
import { RoleType } from "@libs/shared/core/enums/role-type.enum";

const widthTableHead = {
  checkBox: 73,
  edit: 55,
  name: 352,
  account: 190,
  mail: 238,
  department: 140,
  role: 133,
  title: 120,
  active: 170,
};

const tableUpdateSx = {
  ...tableCellSx,
  color: "#919EABCC",
  width: 34,
  height: 34,
  cursor: "pointer",
  "&:hover": { color: "var(--color-primary)" },
};

interface ContentProps {
  refreshFlag: boolean;
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  users: UserModel[];
  setUsers: React.Dispatch<React.SetStateAction<UserModel[]>>;
  onSaveSuccess: (newUser: UserModel) => void;
}

const Content: React.FC<ContentProps> = ({
  refreshFlag,
  page,
  setPage,
  // users,
  setUsers,
  onSaveSuccess,
}) => {
  const { hasPermission, isLoading } = useAuth();

  const router = useRouter();
  const [fullnameSearch, setFullnameSearch] = useState<string>("");
  const [accountSearch, setAccountSearch] = useState<string>("");
  const [emailSearch, setEmailSearch] = useState<string>("");
  const [departmentSearch, setDepartmentSearch] = useState<string>("");
  const [roleSearch, setRoleSearch] = useState<string>("");
  const [titleSearch, setTitleSearch] = useState<string>("");
  const [activeSearch, setActiveSearch] = useState<boolean | null>(null);

  const [roles, setRoles] = useState<RoleModel[]>([]);

  const [departments, setDepartments] = useState<DepartmentModel[] | null>([]);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [openDialog, setOpenDialog] = useState(false);

  const [openDialogReset, setOpenDialogReset] = useState(false);

  const [title, setTitle] = useState<string>("");

  const [message, setMessage] = useState<string>("");

  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [userPage, setUserPage] = useState<PageResponse<UserModel>>({
    items: [],
    page: 1,
    limit: 10,
    totalPages: 0,
    totalItems: 0,
  });

  const notificationDialogProps = {
    open: openDialogReset,
    onClose: () => setOpenDialogReset(false),
    title,
    message,
    severity: "info" as AlertColor,
  };

  const search = async (filter: UserFilterModel) => {
    const response = await UserService.search(filter);
    setUsers(response.items || []);
    setUserPage(response);

    // setSelectedIdUsers(response.items?.map((item) => item.id) || []);

    setPage(response.page - 1);
    setRowsPerPage(response.limit);
  };

  const fetchUsers = useCallback(async () => {
    try {
      const filter = new UserFilterModel(
        page + 1 || 1,
        rowsPerPage || 10,
        "DESC",
        fullnameSearch || undefined,
        accountSearch || undefined,
        emailSearch || undefined,
        titleSearch || undefined,
        departmentSearch || undefined,
        roleSearch || undefined,
        activeSearch !== null ? activeSearch : undefined
      );

      await search(filter);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  }, [
    page,
    rowsPerPage,
    fullnameSearch,
    accountSearch,
    emailSearch,
    titleSearch,
    departmentSearch,
    roleSearch,
    activeSearch,
    roles,
  ]);

  const fetchRoles = useCallback(async () => {
    try {
      const response: RoleModel[] = await RoleService.getAll();
      setRoles(response);
    } catch (error) {
      console.error("Failed to get name role by Id", error);
      return [];
    }
  }, []);

  const fetchDepartments = useCallback(async () => {
    try {
      const response: DepartmentModel[] | null =
        await DepartmentService.getAll();

      // const filterDepartment = response?.filter(
      //   (department) => department.active
      // );
      setDepartments(response);
    } catch (error) {
      console.error("Failed to get name role by Id", error);
      return [];
    }
  }, []);

  useEffect(() => {
    fetchDepartments();
    fetchRoles();
  }, [fetchRoles]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers, refreshFlag]);

  const handleStatus = async (id: string) => {
    // console.log(id);
    setUserPage((prevPage) => ({
      ...prevPage,
      items: prevPage.items.map((user) => {
        if (user.id === id) {
          return {
            ...user,
            active: !user.active,
          };
        }
        return user;
      }),
    }));

    await UserService.active(id);
  };

  const handleClick = (id: string) => {
    const selectedIndex = selectedIds.indexOf(id);
    let newSelected: string[] = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selectedIds, id);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selectedIds.slice(1));
    } else if (selectedIndex === selectedIds.length - 1) {
      newSelected = newSelected.concat(selectedIds.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selectedIds.slice(0, selectedIndex),
        selectedIds.slice(selectedIndex + 1)
      );
    }
    setSelectedIds(newSelected);
  };

  const handleResetPassword = async (id: string) => {
    try {
      const response = await UserService.resetPassword(id);
      if (response) {
        setOpenDialogReset(true);

        setTitle("Success");
        setMessage(`Password restored ${response}`);
      }
    } catch (error) {
      console.error("Failed to reset password", error);

      setOpenDialogReset(true);

      setTitle("Error");
      setMessage("Failed to reset password");
      return false;
    }
  };

  const isSelected = (id: string) => selectedIds.indexOf(id) !== -1;

  const handleDelete = () => {
    const roleId =
      roles.find((role) => toUpper(role.name) === toUpper(roleSearch))?.id ||
      "";

    const filter = new UserFilterModel(
      page + 1 || 1,
      rowsPerPage || 10,
      "DESC",
      fullnameSearch || undefined,
      accountSearch || undefined,
      emailSearch || undefined,
      titleSearch || undefined,
      departmentSearch || undefined,
      roleId?.trim() || undefined,
      activeSearch !== null ? activeSearch : undefined // Nếu null thì không truyền
    );

    search(filter);
  };

  const handleExport = async () => {
    // Kiểm tra và chỉ truyền giá trị hợp lệ
    const pageValue = page + 1 || 1;
    const pageSizeValue = rowsPerPage || 10;
    const sortOrder = "DESC";

    const fullName = fullnameSearch?.trim() || undefined;
    const account = accountSearch?.trim() || undefined;
    const email = emailSearch?.trim() || undefined;
    const title = titleSearch?.trim() || undefined;
    const department = departmentSearch?.trim() || undefined;
    const role = roleSearch?.trim() || undefined;
    const isActive =
      activeSearch !== null && activeSearch !== undefined
        ? activeSearch
        : undefined;

    // Chỉ truyền các giá trị đã kiểm tra vào constructor
    const filter = new UserFilterModel(
      pageValue,
      pageSizeValue,
      sortOrder,
      fullName,
      account,
      email,
      title,
      department,
      role,
      isActive
    );

    const response = await UserService.export(filter);

    if (!response) {
      setOpenDialogReset(true);
      setMessage("Xuất file thất bại.");
      setTitle("Thất bại");
    } else {
      setOpenDialogReset(true);
      setMessage("Xuất file thành công.");
      setTitle("Thành công");
    }
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Box sx={boxSx}>
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: "#F4F6F8" }}>
              <TableRow>
                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.checkBox}
                  padding="checkbox"
                ></TableCell>

                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.edit}
                ></TableCell>

                <TableCell
                  sx={{ ...tableCellHeadSx }}
                  width={widthTableHead.edit}
                ></TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.name}>
                  Họ và tên
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.account}>
                  Tài khoản
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.mail}>
                  Email
                </TableCell>

                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.department}
                >
                  Doanh nghiệp
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.role}>
                  Vai trò
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.title}>
                  Chức danh
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.active}>
                  Trạng thái
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.checkBox}
                ></TableCell>

                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.edit}
                ></TableCell>

                <TableCell
                  sx={{ ...tableCellHeadSx }}
                  width={widthTableHead.edit}
                ></TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.name}>
                  <TextField
                    onChange={(e) => setFullnameSearch(e.target.value)}
                    value={fullnameSearch}
                    sx={{
                      fieldSx,
                      backgroundColor: "#ffffff",
                      // width: widthTableHead.name,
                    }}
                    size="small"
                    fullWidth
                  />
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.account}>
                  <TextField
                    onChange={(e) => setAccountSearch(e.target.value)}
                    value={accountSearch}
                    sx={{
                      fieldSx,
                      backgroundColor: "#ffffff",
                      width: widthTableHead.account,
                    }}
                    size="small"
                    fullWidth
                  />
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.mail}>
                  <TextField
                    onChange={(e) => setEmailSearch(e.target.value)}
                    value={emailSearch}
                    sx={{
                      fieldSx,
                      backgroundColor: "#ffffff",
                      width: widthTableHead.mail,
                    }}
                    size="small"
                    fullWidth
                  />
                </TableCell>

                <TableCell
                  sx={{ tableCellHeadSx }}
                  width={widthTableHead.department}
                >
                  <TextField
                    select
                    // fullWidth
                    value={departmentSearch ?? ""}
                    onChange={(e) => {
                      const value = e.target.value;
                      // console.log(value);
                      setDepartmentSearch(value);
                    }}
                    sx={{
                      ...fieldSx,
                      backgroundColor: "#ffffff",
                      overflow: "hidden",
                      width: widthTableHead.department,
                    }}
                    size="small"
                  >
                    <MenuItem value="">Tất cả</MenuItem>
                    {departments?.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </TextField>
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.role}>
                  <TextField
                    select
                    onChange={(e) => setRoleSearch(e.target.value)}
                    value={roleSearch}
                    sx={{
                      fieldSx,
                      backgroundColor: "#ffffff",
                      overflow: "hidden",
                      width: widthTableHead.role,
                    }}
                    size="small"
                    // fullWidth
                  >
                    <MenuItem value="">Vai trò</MenuItem>
                    {roles?.map((item) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </TextField>
                </TableCell>

                <TableCell
                  sx={{ ...tableCellHeadSx }}
                  width={widthTableHead.title}
                >
                  <TextField
                    onChange={(e) => setTitleSearch(e.target.value)}
                    value={titleSearch}
                    sx={{
                      fieldSx,
                      backgroundColor: "#ffffff",
                      width: widthTableHead.title,
                    }}
                    size="small"
                    fullWidth
                  />
                </TableCell>

                <TableCell
                  sx={{ ...tableCellHeadSx, width: widthTableHead.active }}
                >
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
                        minWidth: widthTableHead.active,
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
                          backgroundColor: "#ffffff",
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
              {userPage.items?.map((row) => {
                const isItemSelected = isSelected(row.id);
                // const roleName = getNameRoleById(row.roleId);
                return (
                  <TableRow key={row.id}>
                    <TableCell
                      sx={{ cursor: "pointer" }}
                      width={widthTableHead.checkBox}
                      padding="checkbox"
                    >
                      {hasPermission(RoleType.ADMIN_G_USER_DELETE) && (
                        <Checkbox
                          checked={isItemSelected}
                          onChange={() => handleClick(row.id)}
                        />
                      )}
                    </TableCell>

                    {hasPermission(RoleType.ADMIN_G_USER_UPDATE) ? (
                      <TableCell
                        sx={tableUpdateSx}
                        onClick={() => {
                          router.push("/dashboard/users?edit&id=" + row.id);

                          setOpenDialog(true);
                        }}
                        width={widthTableHead.edit}
                      >
                        <CreateIcon />
                      </TableCell>
                    ) : (
                      <TableCell
                        sx={tableUpdateSx}
                        width={widthTableHead.edit}
                      ></TableCell>
                    )}

                    <TableCell sx={tableCellSx} width={widthTableHead.edit}>
                      {hasPermission(RoleType.ADMIN_G_USER_UPDATE) && (
                        <Key
                          onClick={() => {
                            handleResetPassword(row.id);
                          }}
                          sx={{
                            ...tableCellSx,
                            color: "#919EABCC",
                            width: 34,
                            height: 34,
                            cursor: "pointer",
                            "&:hover": { color: "var(--color-primary)" },
                            transform: " scaleX(-1)",
                            rotate: "315deg",
                          }}
                        />
                      )}
                    </TableCell>

                    <TableCell sx={tableCellSx} width={widthTableHead.name}>
                      {row.fullName}
                    </TableCell>

                    <TableCell sx={tableCellSx} width={widthTableHead.account}>
                      {row.account}
                    </TableCell>

                    <TableCell sx={tableCellSx} width={widthTableHead.mail}>
                      {row.email}
                    </TableCell>

                    <TableCell
                      sx={tableCellSx}
                      width={widthTableHead.department}
                    >
                      {row.departmentId ? (
                        departments?.find(
                          (department) => department.id === row.departmentId
                        )?.name
                      ) : (
                        <>{}</>
                      )}
                    </TableCell>

                    <TableCell sx={tableCellSx} width={widthTableHead.role}>
                      {roles.find((role) => role.id === row.roleId)?.name}
                    </TableCell>

                    <TableCell sx={tableCellSx} width={widthTableHead.title}>
                      {row.jobTitle}
                    </TableCell>

                    <TableCell sx={tableCellSx} width={widthTableHead.active}>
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
            justifyContent: `${
              hasPermission(RoleType.ADMIN_G_USER_VIEW)
                ? "space-between"
                : "flex-end"
            }`,
            alignItems: "center",
          }}
        >
          {hasPermission(RoleType.ADMIN_G_USER_VIEW) && (
            <Button
              onClick={() => {
                handleExport();
              }}
              sx={{
                color: "#A4A3A3",
                border: "1px solid #A4A3A3",
                "&hover": { color: "var(--primary)" },
              }}
              variant="outlined"
              startIcon={<Download />}
            >
              Xuất danh sách
            </Button>
          )}

          <TablePagination
            component="div"
            count={userPage.totalItems}
            page={page}
            onPageChange={(_, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            rowsPerPageOptions={[5, 10, 25, 50]}
            labelRowsPerPage="Số hàng mỗi trang"
          />
        </Box>

        <PopUp
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          onDeleted={handleDelete}
        />
      </Box>

      <AddUserDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onCreateSuccess={onSaveSuccess}
      />

      <NotificationDialog {...notificationDialogProps} />
    </>
  );
};

export default Content;
