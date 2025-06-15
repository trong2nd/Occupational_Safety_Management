"use client";

import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Collapse,
  TextField,
  TablePagination,
  Box,
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import RomanNumerals from "roman-numerals";
import { PermissionModel } from "@libs/shared/core/models/permission/permission.model";
import PermissionService from "@libs/Antoanvesinhlaodong/services/PermissionService";
import { PermissionFilterModel } from "@libs/shared/core/models/permission/permission-filter.model";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
const boxSx = {
  borderRadius: "8px",
  width: "98%",
  height: "100vh", // hoặc 100% nếu cha đã cố định chiều cao
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between", // Đẩy pagination xuống cuối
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
};

const arrowSx = {
  width: "24px",
  height: "24px",
  color: "#000000",
  border: "2px",
};

const columnWidths = {
  icon: 73,
  stt: 157,
  type: 157,
  code: "auto",
  name: "auto",
};
const Content = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [permissionPage, setPermissionPage] = useState<
    PageResponse<PermissionModel>
  >({ items: [], page: 1, limit: 10, totalPages: 0, totalItems: 0 });

  const [permissions, setPermissions] = useState<PermissionModel[] | []>([]);

  const [permisionCode, setPermisionCode] = useState<string>("");
  const [permisionName, setPermisionName] = useState<string>("");

  const [open, setOpen] = React.useState<{ [key: number]: boolean }>({});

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

  useEffect(() => {
    // console.log(permisionCode, permisionName);
    const filter = new PermissionFilterModel(
      page + 1,
      rowsPerPage,
      permisionCode,
      permisionName
    );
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
  }, [permisionCode, permisionName]);

  const togglebarHandler = (index: number) => {
    setOpen((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <>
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
                  <TableCell sx={tableCellHeadSx} width={columnWidths.stt}>
                    STT
                  </TableCell>
                  <TableCell sx={tableCellHeadSx} width={columnWidths.type}>
                    Type
                  </TableCell>
                  <TableCell
                    sx={{ ...tableCellHeadSx }}
                    width={columnWidths.code}
                  >
                    Permission Code
                  </TableCell>
                  <TableCell sx={tableCellHeadSx} width={columnWidths.name}>
                    Permission Name
                  </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell width={columnWidths.icon}>
                    <TextField hidden size="small" fullWidth />
                  </TableCell>
                  <TableCell width={columnWidths.stt}>
                    <TextField hidden size="small" fullWidth />
                  </TableCell>
                  <TableCell width={columnWidths.type}>
                    <TextField
                      sx={{ backgroundColor: "#919EAB52" }}
                      size="small"
                      fullWidth
                      disabled
                    />
                  </TableCell>
                  <TableCell width={columnWidths.code}>
                    <TextField
                      sx={{ ...fieldSx, backgroundColor: "#ffffff" }}
                      size="small"
                      fullWidth
                      onChange={(e) => setPermisionCode(e.target.value)}
                      value={permisionCode}
                    />
                  </TableCell>
                  <TableCell width={columnWidths.name}>
                    <TextField
                      sx={{ ...fieldSx, backgroundColor: "#ffffff" }}
                      size="small"
                      fullWidth
                      onChange={(e) => setPermisionName(e.target.value)}
                      value={permisionName}
                    />
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {permissions?.map((row, index) => {
                  const isOpen = open[index] || false;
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
                        <TableCell width={columnWidths.stt} sx={tableCellSx}>
                          {RomanNumerals.toRoman(index + 1)}
                        </TableCell>

                        <TableCell sx={tableCellSx} width={columnWidths.type}>
                          Group
                        </TableCell>

                        <TableCell
                          sx={{ ...tableCellSx }}
                          width={columnWidths.code}
                        >
                          {row.code}
                        </TableCell>

                        <TableCell sx={tableCellSx} width={columnWidths.name}>
                          {row.name}
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell colSpan={5} sx={{ padding: 0 }}>
                          <Collapse in={isOpen} timeout="auto" unmountOnExit>
                            <Box component="div">
                              <Table sx={{ tableLayout: "fixed" }}>
                                <TableBody>
                                  {row.subPermissions?.map((item, subIndex) => (
                                    <TableRow key={subIndex}>
                                      <TableCell
                                        width={columnWidths.icon}
                                      ></TableCell>

                                      <TableCell width={columnWidths.stt}>
                                        {subIndex + 1}
                                      </TableCell>

                                      <TableCell width={columnWidths.type}>
                                        Component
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
                                  ))}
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
            count={permissionPage.totalItems}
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
      </Box>
    </>
  );
};

export default Content;
