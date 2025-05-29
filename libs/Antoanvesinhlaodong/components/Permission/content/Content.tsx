"use client";

import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Collapse,
  IconButton,
  TextField,
  TablePagination,
  List,
  ListItemButton,
  ListItemIcon,
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
// import { PermissionItem } from "./types";
import { PermissionModel } from "@libs/shared/core/models/permission/permission.model";
import PermissionService from "@libs/Antoanvesinhlaodong/services/PermissionService";

interface Props {
  data: string[];
}

const Content = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [permissions, setPermissions] = useState<PermissionModel[] | []>([]);

  const [open, setOpen] = React.useState<{ [key: number]: boolean }>({});

  const fetchPermissions = async () => {
    try {
      const response = await PermissionService.getAll();

      console.log(response);
      setPermissions(response || []);
    } catch (error) {
      console.error("Failed to fetch permissions:", error);
    }
  };
  useEffect(() => {
    // fetchPermissions();
  }, []);

  const togglebarHandler = (index: number) => {
    setOpen((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const tableCellSx = {
    fontSize: "14px",
    fontWeight: "bold",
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

  const dataFake = [
    {
      id: "I",
      code: "code",
      name: "name",
      sub: [
        {
          id: "I",
          code: "code",
          name: "name",
        },
        {
          id: "II",
          code: "code",
          name: "name",
        },
      ],
    },
  ];

  return (
    <>
      <TableContainer sx={{ borderRadius: "8px", width: "98%" }}>
        <Table>
          <TableHead sx={{ backgroundColor: "#F4F6F8" }}>
            <TableRow>
              <TableCell sx={tableCellSx} width={73}></TableCell>
              <TableCell sx={tableCellSx} width={157}>
                STT
              </TableCell>
              <TableCell sx={tableCellSx} width={157}>
                Type
              </TableCell>
              <TableCell sx={tableCellSx}>Permission Code</TableCell>
              <TableCell sx={tableCellSx}>Permission Name</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <TextField sx={fieldSx} size="small" fullWidth hidden />
              </TableCell>
              <TableCell>
                <TextField hidden size="small" fullWidth />
              </TableCell>
              <TableCell>
                <TextField
                  sx={{ backgroundColor: "#919EAB52" }}
                  size="small"
                  fullWidth
                  disabled
                />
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
            {dataFake.map((row, index) => {
              const isOpen = open[index] || false;
              return (
                <TableRow key={row.id}>
                  <List component="nav">
                    <TableCell
                      onClick={() => {
                        togglebarHandler(index);
                      }}
                      sx={{ color: "white" }}
                    >
                      {isOpen ? (
                        <KeyboardArrowUp sx={arrowSx} />
                      ) : (
                        <KeyboardArrowDown sx={arrowSx} />
                      )}
                    </TableCell>

                    <TableCell>{row.id}</TableCell>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>
                      {/* {row.code.map((item, index) => (
                          <div key={index}>{item.name}</div>
                        ))} */}
                      {row.code}
                    </TableCell>
                    <TableCell>{row.code}</TableCell>

                    <Collapse in={isOpen} timeout="auto" unmountOnExit>
                      {dataFake[index].sub.map((item, index) => (
                        <TableRow key={index}>
                          <TableCell sx={{ visibility: "hidden" }}>
                            {item.id}
                          </TableCell>
                          <TableCell>{item.id}</TableCell>
                          <TableCell>{item.name}</TableCell>
                          <TableCell>{item.code}</TableCell>
                          <TableCell>{item.name}</TableCell>
                        </TableRow>
                      ))}
                    </Collapse>
                  </List>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={10}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
        rowsPerPageOptions={[10, 25, 50]}
      />
    </>
  );
};

export default Content;
