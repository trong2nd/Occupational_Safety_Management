"use client";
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
} from "@mui/material";
import React, { useEffect, useState, useCallback } from "react"; // Import useCallback
import {
  boxSx,
  fieldSx,
  tableCellHeadSx,
  tableCellSx,
} from "@libs/components/Roles/content/Content";
import CreateIcon from "@mui/icons-material/Create";
import { UserModel } from "@libs/shared/core/models/user/user.model";
import PopUp from "@libs/components/Department/Form/Popup/PopUp";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { Download, Key } from "@mui/icons-material";
import UserService from "@libs/Antoanvesinhlaodong/services/UserService";
import AddUserDialog from "@libs/Antoanvesinhlaodong/components/User/UserDialog/UserDiaLog";
import { useRouter } from "next/navigation";
import NotificationDialog, {
  FieldCase,
  FieldType,
} from "@libs/components/Dialog/NotificationDialog";

const widthTableHead = {
  checkBox: 73,
  edit: 55,
  name: 352,
  account: 190,
  mail: 238,
  phone: 140,
  role: 133,
  title: 120,
  active: "auto",
};

interface ContentProps {
  refreshFlag: boolean;
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  users: UserModel[];
  setUsers: React.Dispatch<React.SetStateAction<UserModel[]>>;
  onCreateSuccess: (newUser: UserModel) => void;
}

const Content: React.FC<ContentProps> = ({
  refreshFlag, // You can uncomment and use these if needed for external refreshes
  page, // Use the page prop
  setPage,
  users,
  setUsers,
  onCreateSuccess,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDialog, setOpenDialog] = useState(false);

  const [openDialogReset, setOpenDialogReset] = useState(false);

  const [type, setType] = useState<FieldType>("success");

  const [caseType, setCaseType] = useState<FieldCase>("Reset_Success");

  const [message, setMessage] = useState<string>("");

  const [userPage, setUserPage] = useState<PageResponse<UserModel>>({
    items: [],
    page: 1,
    limit: 10,
    totalPages: 0,
    totalItems: 0,
  });

  const router = useRouter();

  const fetchUsers = useCallback(async () => {
    try {
      const fetchedUsers: UserModel[] = await UserService.getAll();
      setUsers(fetchedUsers);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    const pageCurrent = page + 1;
    const limitPage = rowsPerPage;
    const totalItem = users.length;
    const totalPage = Math.ceil(totalItem / limitPage);

    // Calculate the items for the current page
    const startIndex = page * limitPage;
    const endIndex = startIndex + limitPage;
    const currentPageItems = users.slice(startIndex, endIndex);

    const updatedUserPage = {
      items: currentPageItems,
      page: pageCurrent,
      limit: limitPage,
      totalPages: totalPage,
      totalItems: totalItem,
    };

    setUserPage(updatedUserPage);
  }, [users, rowsPerPage, page, refreshFlag]); // Dependencies: re-run when users, rowsPerPage, or page changes

  const handleStatus = async (id: string) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === id ? { ...user, active: !user.active } : user
      )
    );

    await UserService.active(id);
  };

  // const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   if (event.target.checked) {
  //     const newSelectedIds = users.map((user) => user.id);
  //     setSelectedIds(newSelectedIds);
  //     return;
  //   }
  //   setSelectedIds([]);
  // };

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
        setType("success");
        setCaseType("Reset_Success");
        setMessage(`Password restored to ${response}`);
      }
    } catch (error) {
      console.error("Failed to reset password", error);
      setType("error");
      setCaseType("Reset_Success");
      setMessage(`Password restored failed to ${error}`);
      return false;
    }

    setTimeout(() => {
      setOpenDialogReset(false);
    }, 3000);
  };

  const isSelected = (id: string) => selectedIds.indexOf(id) !== -1;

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
                >
                  {/* <Checkbox
                  indeterminate={
                    selectedIds.length > 0 && selectedIds.length < users.length
                  }
                  checked={
                    users.length > 0 && selectedIds.length === users.length
                  }
                  onChange={handleSelectAllClick}
                /> */}
                </TableCell>

                <TableCell
                  sx={tableCellHeadSx}
                  width={widthTableHead.edit}
                ></TableCell>

                <TableCell
                  sx={{ ...tableCellHeadSx }}
                  width={widthTableHead.edit}
                ></TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.name}>
                  FullName
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.account}>
                  Account
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.mail}>
                  Email
                </TableCell>

                {/* <TableCell sx={tableCellHeadSx} width={widthTableHead.phone}>
                Phone
              </TableCell> */}

                <TableCell sx={tableCellHeadSx} width={widthTableHead.role}>
                  Role
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.title}>
                  Job Title
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.active}>
                  Active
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
                  <TextField sx={fieldSx} size="small" fullWidth />
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.account}>
                  <TextField sx={fieldSx} size="small" fullWidth />
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.mail}>
                  <TextField sx={fieldSx} size="small" fullWidth />
                </TableCell>

                {/* <TableCell sx={tableCellHeadSx} width={widthTableHead.phone}>
                <TextField sx={fieldSx} size="small" fullWidth />
              </TableCell> */}

                <TableCell sx={tableCellHeadSx} width={widthTableHead.role}>
                  <TextField sx={fieldSx} size="small" fullWidth />
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.title}>
                  <TextField sx={fieldSx} size="small" fullWidth />
                </TableCell>

                <TableCell sx={tableCellHeadSx} width={widthTableHead.active}>
                  <Autocomplete
                    disablePortal
                    sx={{ width: "100%", height: "100%" }}
                    options={["Active", "Inactive"]}
                    renderInput={(params) => (
                      <TextField
                        sx={fieldSx}
                        {...params}
                        size="small"
                        fullWidth
                      />
                    )}
                  />
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {userPage.items?.map((row) => {
                const isItemSelected = isSelected(row.id);
                return (
                  <TableRow key={row.id}>
                    <TableCell
                      sx={{ cursor: "pointer" }}
                      width={widthTableHead.checkBox}
                      padding="checkbox"
                    >
                      <Checkbox
                        checked={isItemSelected}
                        onChange={() => handleClick(row.id)}
                      />
                    </TableCell>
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
                        router.push("/dashboard/users?edit&id=" + row.id);

                        setOpenDialog(true);
                      }}
                      width={widthTableHead.edit}
                    >
                      <CreateIcon />
                    </TableCell>
                    <TableCell sx={tableCellSx} width={widthTableHead.edit}>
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

                    {/* <TableCell sx={tableCellSx} width={widthTableHead.phone}>
                    {"Chưa cập nhật"}
                  </TableCell> */}

                    <TableCell sx={tableCellSx} width={widthTableHead.role}>
                      {"Chuyên viên"}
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
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Button
            sx={{
              color: "#A4A3A3",
              border: "1px solid #A4A3A3",
              "&hover": { color: "var(--primary)" },
            }}
            variant="outlined"
            startIcon={<Download />}
          >
            Export Data
          </Button>
          <TablePagination
            component="div"
            count={userPage.totalItems}
            page={page} // Use the page prop directly for controlling the current page
            onPageChange={(_, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0); // Reset page to 0 when rowsPerPage changes
            }}
            rowsPerPageOptions={[5, 10, 25, 50]}
            labelRowsPerPage="Số hàng mỗi trang"
          />
        </Box>

        <PopUp
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          onDeleted={() => {
            fetchUsers();
          }}
        />
      </Box>

      <AddUserDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onCreateSuccess={onCreateSuccess}
      />

      <NotificationDialog
        open={openDialogReset}
        onClose={() => setOpenDialogReset(false)}
        type={type}
        caseType={caseType}
        message={message}
      />
    </>
  );
};

export default Content;
