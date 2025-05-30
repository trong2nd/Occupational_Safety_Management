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
import PopUp from "../../Department/Form/Popup/PopUp";

const Content = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [role, setRole] = useState<PageResponse<RoleModel>>({
    items: [],
    page: 0,
    limit: 0,
    totalPages: 0,
    totalItems: 0,
  });

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(role.items.map((item) => item.id));
    } else {
      setSelectedIds([]);
    }
  };

  const fetchRoles = async () => {
    const res = await RoleService.search({
      page: page + 1,
      limit: rowsPerPage,
    });
    console.log(res);
    if (res) {
      setRole(res);
    }
  };
  useEffect(() => {
    fetchRoles();
  }, [page, rowsPerPage]);

  const tableCellHeadSx = {
    fontSize: "14px",
    fontWeight: "bold",
    color: "#212B36",
    lineheight: "20px",
  };
  const tableCellSx = {
    fontSize: "14px",
    fontWeight: 400,
    color: "#212B36",
    lineheight: "20px",
  };

  const fieldSx = {
    height: "40px",
    borderRadius: "4px",
    border: "1px solid #919EAB52",
    backgroundColor: "#fff",
  };

  return (
    <>
      <Box
        sx={{
          borderRadius: "8px",
          width: "98%",
          height: "100vh", // hoặc 100% nếu cha đã cố định chiều cao
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between", // Đẩy pagination xuống cuối
        }}
      >
        <Box>
          <TableContainer>
            <Table>
              <TableHead sx={{ backgroundColor: "#F4F6F8" }}>
                <TableRow>
                  {/* Checkbox */}
                  <TableCell sx={tableCellHeadSx} width={57}>
                    <Checkbox
                      checked={
                        selectedIds.length !== role.items.length ? false : true
                      }
                      onChange={handleSelectAll}
                      sx={{ width: "30x", height: "30px" }}
                    />
                  </TableCell>

                  <TableCell sx={tableCellHeadSx} width={57}></TableCell>

                  <TableCell sx={tableCellHeadSx} width={318}>
                    Role Code
                  </TableCell>

                  <TableCell sx={tableCellHeadSx}>Role Name</TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <TextField hidden size="small" fullWidth />
                  </TableCell>

                  <TableCell></TableCell>

                  <TableCell>
                    <TextField sx={fieldSx} size="small" fullWidth />
                  </TableCell>

                  <TableCell>
                    <TextField sx={fieldSx} size="small" fullWidth />
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {role?.items?.map((row, index) => {
                  return (
                    <React.Fragment key={row.id}>
                      <TableRow key={index}>
                        <TableCell sx={{ cursor: "pointer" }} width={73}>
                          <Checkbox
                            checked={selectedIds.includes(row.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedIds([...selectedIds, row.id]);
                              } else {
                                setSelectedIds(
                                  selectedIds.filter((id) => id !== row.id)
                                );
                              }
                            }}
                          />
                        </TableCell>
                        <TableCell
                          width={157}
                          sx={{
                            ...tableCellSx,
                            color: "#919EABCC",
                            width: "34x",
                            height: "34px",
                          }}
                        >
                          <CreateIcon />
                        </TableCell>
                        <TableCell sx={tableCellSx} width={157}>
                          {row.code}
                        </TableCell>
                        <TableCell sx={tableCellSx} width={652}>
                          {row.name}
                        </TableCell>
                      </TableRow>
                    </React.Fragment>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>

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

        <PopUp
          setSelectedIds={setSelectedIds}
          selectedIds={selectedIds}
          onDeleted={() => fetchRoles()}
        />
      </Box>
    </>
  );
};

export default Content;
