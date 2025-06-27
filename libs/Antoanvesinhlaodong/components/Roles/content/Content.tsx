"use client";

import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  TextField,
  TablePagination,
  Box,
  Checkbox,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { RoleModel } from "@libs/shared/core/models/role/role.model";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import RoleService from "@libs/Antoanvesinhlaodong/services/RoleService";
import CreateIcon from "@mui/icons-material/Create";
import PopUp from "../../Departments/Popup/PopUp";
import { useRouter } from "next/navigation";
import AddRoleDialog from "../RoleDialog/AddDialog";
import { RoleFilterModel } from "@libs/shared/core/models/role/role-filter.model";
import { useAuth } from "@libs/Antoanvesinhlaodong/Context/AuthContext";
import { RoleType } from "@libs/shared/core/enums/role-type.enum";

export const tableCellHeadSx = {
  fontSize: "14px",
  fontWeight: "bold",
  color: "#212B36",
  lineheight: "20px",
  backgroundColor: "#fffffff",
};
export const tableCellSx = {
  fontSize: "14px",
  fontWeight: 400,
  color: "#212B36",
  lineheight: "20px",
};
export const fieldSx = {
  height: "40px",
  borderradius: "4px",
  border: "1px solid #919EAB52",
  backgroundcolor: "#ffffff",
};

export const boxSx = {
  borderradius: 2,
  width: "98%",
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

const tableCellCreateSx = {
  ...tableCellSx,
  color: "#919EABCC",
  width: 34,
  height: 34,
  cursor: "pointer",
  "&:hover": { color: "var(--color-primary)" },
};

interface ContentProps {
  roles: RoleModel[];
  setRoles: React.Dispatch<React.SetStateAction<RoleModel[]>>;
  refreshFlag: boolean;
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
}

const Content: React.FC<ContentProps> = ({
  roles,
  setRoles,
  refreshFlag,
  page,
  setPage,
}) => {
  const { hasPermission } = useAuth();

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [openDialog, setOpenDialog] = useState(false);

  const [roleName, setRoleName] = useState<string>("");
  const [roleCode, setRoleCode] = useState<string>("");

  const router = useRouter();

  const [rolePage, setRolePage] = useState<PageResponse<RoleModel>>({
    items: [],
    page: 1,
    limit: 10,
    totalPages: 0,
    totalItems: 0,
  });

  const search = async (filter: RoleFilterModel) => {
    const response = await RoleService.search(filter);

    // console.log(response);
    setRoles(response.items || []);
    setRolePage(response);

    setPage(response.page - 1);
    setRowsPerPage(response.limit);
  };

  useEffect(() => {
    const filter = new RoleFilterModel(
      page + 1,
      rowsPerPage,
      roleCode,
      roleName
    );

    search(filter);
  }, [roleName, roleCode, page, rowsPerPage, refreshFlag]);

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedIds(
      e.target.checked ? rolePage.items.map((item) => item.id) : []
    );
  };

  return (
    <>
      <Box sx={boxSx}>
        <TableContainer>
          <Table sx={{ tableLayout: "fixed" }}>
            <TableHead sx={{ backgroundColor: "#F4F6F8" }}>
              {/* Dòng tiêu đề */}
              <TableRow>
                <TableCell sx={{ ...tableCellHeadSx, width: 57, minWidth: 57 }}>
                  {hasPermission(RoleType.ADMIN_G_ROLE_DELETE) && (
                    <Checkbox
                      checked={
                        selectedIds.length === rolePage.items.length &&
                        rolePage.items.length > 0
                      }
                      onChange={handleSelectAll}
                      sx={{ width: 30, height: 30 }}
                    />
                  )}
                </TableCell>
                <TableCell
                  sx={{ ...tableCellHeadSx, width: 57, minWidth: 57 }}
                ></TableCell>
                <TableCell
                  sx={{ ...tableCellHeadSx, width: 318, minWidth: 318 }}
                >
                  Role Code
                </TableCell>
                <TableCell
                  sx={{ ...tableCellHeadSx, width: 652, minWidth: 652 }}
                >
                  Role Name
                </TableCell>
              </TableRow>

              {/* Dòng chứa TextField */}
              <TableRow>
                <TableCell sx={{ width: 57, minWidth: 57 }}>
                  <TextField hidden size="small" fullWidth />
                </TableCell>
                <TableCell
                  sx={{ ...tableCellHeadSx, width: 57, minWidth: 57 }}
                ></TableCell>
                <TableCell sx={{ width: 318, minWidth: 318 }}>
                  <TextField
                    sx={{ width: "100%", backgroundColor: "#ffffff" }}
                    size="small"
                    fullWidth
                    onChange={(e) => setRoleCode(e.target.value)}
                  />
                </TableCell>
                <TableCell sx={{ width: 652, minWidth: 652 }}>
                  <TextField
                    sx={{ width: "100%", backgroundColor: "#ffffff" }}
                    size="small"
                    fullWidth
                    onChange={(e) => setRoleName(e.target.value)}
                  />
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {roles.length > 0 ? (
                roles.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell sx={{ cursor: "pointer" }} width={73}>
                      {hasPermission(RoleType.ADMIN_G_ROLE_DELETE) && (
                        <Checkbox
                          checked={selectedIds.includes(row.id)}
                          onChange={(e) => {
                            setSelectedIds((prev) =>
                              e.target.checked
                                ? [...prev, row.id]
                                : prev.filter((id) => id !== row.id)
                            );
                          }}
                        />
                      )}
                    </TableCell>
                    {hasPermission(RoleType.ADMIN_G_ROLE_UPDATE) ? (
                      <TableCell
                        sx={tableCellCreateSx}
                        onClick={() => {
                          router.push("/dashboard/roles?edit&id=" + row.id);
                          setOpenDialog(true);
                        }}
                      >
                        <CreateIcon />
                      </TableCell>
                    ) : (
                      <TableCell sx={tableCellCreateSx} width={57}>
                        <CreateIcon />
                      </TableCell>
                    )}
                    <TableCell sx={tableCellSx} width={157}>
                      {row.code}
                    </TableCell>
                    <TableCell sx={tableCellSx} width={652}>
                      {row.name}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} sx={{ textAlign: "center" }}>
                    Không có dữ liệu
                  </TableCell>
                </TableRow>
              )}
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
            count={rolePage.totalItems}
            page={page}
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
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          onDeleted={() => search(new RoleFilterModel(page + 1, rowsPerPage))}
        />
      </Box>

      <AddRoleDialog
        open={openDialog}
        onClose={() => {
          router.push("/dashboard/roles");
          setOpenDialog(false);
        }}
        onCreateSuccess={() => {
          search(new RoleFilterModel(page + 1, rowsPerPage));
        }}
      />
    </>
  );
};

export default Content;
