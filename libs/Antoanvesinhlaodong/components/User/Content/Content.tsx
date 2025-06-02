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
import React, { useEffect, useState } from "react";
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
}

const Content: React.FC<ContentProps> = ({
  // refreshFlag,
  // page,
  setPage,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [userPage, setUserPage] = useState<PageResponse<UserModel>>({
    items: [],
    page: 1,
    limit: 10,
    totalPages: 0,
    totalItems: 0,
  });
  const [users, setUsers] = useState<UserModel[]>([
    {
      id: "1",
      account: "nguyenvana",
      fullName: "Nguyễn Văn A",
      jobTitle: "Nhân viên Kinh doanh",
      gender: "Nam",
      birthday: new Date("1990-01-15T00:00:00.000Z"),
      email: "vana@example.com",
      province: "Hồ Chí Minh",
      district: "Quận 1",
      ward: "Phường Bến Nghé",
      departmentId: "d001",
      active: true,
    },
    {
      id: "2",
      account: "tranthib",
      fullName: "Trần Thị B",
      jobTitle: "Kế toán trưởng",
      gender: "Nữ",
      birthday: new Date("1990-01-15T00:00:00.000Z"),
      email: "thib@example.com",
      province: "Hà Nội",
      district: "Quận Đống Đa",
      ward: "Phường Láng Thượng",
      departmentId: "d002",
      active: true,
    },
    {
      id: "3",
      account: "leductri",
      fullName: "Lê Đức Trí",
      jobTitle: "Trưởng phòng Nhân sự",
      gender: "Nam",
      birthday: new Date("1990-01-15T00:00:00.000Z"),
      email: "ductri@example.com",
      province: "Đà Nẵng",
      district: "Quận Hải Châu",
      ward: "Phường Hòa Thuận Đông",
      departmentId: "d003",
      active: false,
    },
  ]);

  useEffect(() => {
    const userPage = {
      items: users,
      page: 1,
      limit: 10,
      totalPages: 0,
      totalItems: 0,
    };
    setUserPage(userPage);
    setUsers(userPage.items);
  }, [users]);
  return (
    <Box sx={boxSx}>
      <TableContainer>
        <Table>
          <TableHead sx={{ backgroundColor: "#F4F6F8" }}>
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
                FullName
              </TableCell>

              <TableCell sx={tableCellHeadSx} width={widthTableHead.account}>
                Account
              </TableCell>

              <TableCell sx={tableCellHeadSx} width={widthTableHead.mail}>
                Email
              </TableCell>

              <TableCell sx={tableCellHeadSx} width={widthTableHead.phone}>
                Phone
              </TableCell>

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

              <TableCell sx={tableCellHeadSx} width={widthTableHead.phone}>
                <TextField sx={fieldSx} size="small" fullWidth />
              </TableCell>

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
            {users?.map((row) => (
              <TableRow key={row.id}>
                <TableCell
                  sx={{ cursor: "pointer" }}
                  width={widthTableHead.checkBox}
                >
                  <Checkbox
                  // checked={selectedIds.includes(row.id)}
                  // onChange={(e) => {
                  //   setSelectedIds((prev) =>
                  //     e.target.checked
                  //       ? [...prev, row.id]
                  //       : prev.filter((id) => id !== row.id)
                  //   );
                  // }}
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
                  // onClick={() => {
                  //   router.push("/dashboard/roles?edit&id=" + row.id);

                  //   setOpenDialog(true);
                  // }}
                  width={widthTableHead.edit}
                >
                  <CreateIcon />
                </TableCell>
                <TableCell sx={tableCellSx} width={widthTableHead.edit}>
                  <Key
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

                <TableCell sx={tableCellSx} width={widthTableHead.phone}>
                  {"Chưa cập nhật"}
                </TableCell>

                <TableCell sx={tableCellSx} width={widthTableHead.role}>
                  {"Chuyên viên"}
                </TableCell>

                <TableCell sx={tableCellSx} width={widthTableHead.title}>
                  {row.jobTitle}
                </TableCell>

                <TableCell sx={tableCellSx} width={widthTableHead.active}>
                  <Switch
                    checked={row.active}
                    onChange={(e) => {
                      console.log(e.target.checked);
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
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
          page={userPage.page - 1}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[10, 25, 50]}
          labelRowsPerPage="Số hàng mỗi trang"
        />
      </Box>

      <PopUp
        selectedIds={selectedIds || []}
        setSelectedIds={setSelectedIds || null}
        onDeleted={() => {}}
      />
    </Box>
  );
};

export default Content;
