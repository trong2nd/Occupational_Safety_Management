"use client";

import React, { useState } from "react";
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
} from "@mui/material";

import PublishIcon from "@mui/icons-material/Publish";
import { Add, Edit, Visibility } from "@mui/icons-material";
import LogoBG from "@images/lgo_trongdong.jpg";
import PopUp from "../Form/Popup/PopUp";

// Define TypeScript types for company data
interface Company {
  id: number;
  name: string;
  tax: string;
  type: string;
  industry: string;
  district: string;
  ward: string;
  status: boolean;
}

interface CompanyListPageProps {
  setStep: React.Dispatch<
    React.SetStateAction<"manage" | "add" | "edit" | "info" | "login">
  >;
}

const CompanyListPage: React.FC<CompanyListPageProps> = ({ setStep }) => {
  const [page, setPage] = React.useState<number>(2);
  const [rowsPerPage, setRowsPerPage] = React.useState<number>(10);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [data, setData] = useState<Company[]>([
    {
      id: 1,
      name: "Công ty TNHH Dệt An Lạc Tây",
      tax: "7689972839",
      type: "Doanh nghiệp tư nhân",
      industry: "Trồng cây thuốc lá, thuốc lào",
      district: "Thành phố Thủ Đức",
      ward: "Phường Bình Thọ",
      status: true,
    },
    {
      id: 2,
      name: "Công ty TNHH Dệt An Lạc Tây",
      tax: "7689972839",
      type: "Doanh nghiệp tư nhân",
      industry: "Trồng cây thuốc lá, thuốc lào",
      district: "Thành phố Thủ Đức",
      ward: "Phường Bình Thọ",
      status: true,
    },
    {
      id: 3,
      name: "Công ty TNHH Dệt An Lạc Tây",
      tax: "7689972839",
      type: "Doanh nghiệp tư nhân",
      industry: "Trồng cây thuốc lá, thuốc lào",
      district: "Thành phố Thủ Đức",
      ward: "Phường Bình Thọ",
      status: true,
    },
    {
      id: 4,
      name: "Công ty TNHH Dệt An Lạc Tây",
      tax: "7689972839",
      type: "Doanh nghiệp tư nhân",
      industry: "Trồng cây thuốc lá, thuốc lào",
      district: "Thành phố Thủ Đức",
      ward: "Phường Bình Thọ",
      status: true,
    },
    {
      id: 5,
      name: "Công ty TNHH Dệt An Lạc Tây",
      tax: "7689972839",
      type: "Doanh nghiệp tư nhân",
      industry: "Trồng cây thuốc lá, thuốc lào",
      district: "Thành phố Thủ Đức",
      ward: "Phường Bình Thọ",
      status: true,
    },
    {
      id: 6,
      name: "Công ty TNHH Dệt An Lạc Tây",
      tax: "7689972839",
      type: "Doanh nghiệp tư nhân",
      industry: "Trồng cây thuốc lá, thuốc lào",
      district: "Thành phố Thủ Đức",
      ward: "Phường Bình Thọ",
      status: true,
    },
    {
      id: 7,
      name: "Công ty TNHH Dệt An Lạc Tây",
      tax: "7689972839",
      type: "Doanh nghiệp tư nhân",
      industry: "Trồng cây thuốc lá, thuốc lào",
      district: "Thành phố Thủ Đức",
      ward: "Phường Bình Thọ",
      status: true,
    },
    {
      id: 8,
      name: "Công ty TNHH Dệt An Lạc Tây",
      tax: "7689972839",
      type: "Doanh nghiệp tư nhân",
      industry: "Trồng cây thuốc lá, thuốc lào",
      district: "Thành phố Thủ Đức",
      ward: "Phường Bình Thọ",
      status: true,
    },
    {
      id: 9,
      name: "Công ty TNHH Dệt An Lạc Tây",
      tax: "7689972839",
      type: "Doanh nghiệp tư nhân",
      industry: "Trồng cây thuốc lá, thuốc lào",
      district: "Thành phố Thủ Đức",
      ward: "Phường Bình Thọ",
      status: true,
    },
    {
      id: 10,
      name: "Công ty TNHH Dệt An Lạc Tây",
      tax: "7689972839",
      type: "Doanh nghiệp tư nhân",
      industry: "Trồng cây thuốc lá, thuốc lào",
      district: "Thành phố Thủ Đức",
      ward: "Phường Bình Thọ",
      status: true,
    },
  ]);

  // Function to handle pagination
  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    setPage(newPage);
  };

  // Function to handle rows per page
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Function to handle checkbox selection
  const handleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // Function to handle checkbox selection
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(data.map((item) => item.id));
    } else {
      setSelectedIds([]);
    }
  };

  // Function to handle status toggle
  const handleToggleStatus = (id: number) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: !item.status } : item
      )
    );
  };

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

  const boxSeacrhSx = {
    width: "100%",
    maxWidth: "100%",
    backgroundColor: "#F4F6F8",
    display: "flex",
    alignItems: "flex-start", // để label phía trên input
    boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
    padding: 2,
    gap: 2,
    overflow: "hidden",
  };

  const boxInputLabbelSx = {
    display: "grid",
    gridTemplateColumns: "40px repeat(8, 1fr)",
    backgroundColor: "#F4F6F8",
    padding: 1,
    gap: 2,
    alignItems: "center",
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
    display: "grid",
    gridTemplateColumns: "50px repeat(8, 1fr)",
    width: "100%",
    padding: "8px 16px",
    "&:hover": {
      backgroundColor: "#F4F6F9",
    },
  };

  return (
    <Box p={2} width="100vw" height="100vh" overflow="auto" sx={boxSxMain}>
      {/* Header */}
      <Box sx={boxHeaderSxOut}>
        <Typography sx={typographyHeaderSx}>Danh sách doanh nghiệp</Typography>

        <Box sx={boxHeaderSxIn}>
          <Button sx={buttonExportListSx}>Xuất danh sách</Button>

          <Button
            variant="outlined"
            startIcon={<PublishIcon />}
            sx={buttonAddFromFileSx}
          >
            Thêm từ file
            <input
              type="file"
              hidden /* Hide the default file input */
              multiple
              // onChange={handleFileChange}
            />
          </Button>

          <Button
            onClick={() => {
              setStep("add");
            }}
            variant="contained"
            startIcon={<Add />}
            sx={buttonNewAddSx}
          >
            Thêm mới
          </Button>
        </Box>
      </Box>

      {/* Search */}
      <Box sx={boxSeacrhSx}>
        {/* Inputs with labels */}
        <Box sx={boxInputLabbelSx}>
          {/* Checbox */}
          <Box>
            <Checkbox
              checked={selectedIds.length === 0 ? false : true}
              onChange={handleSelectAll}
              sx={{ width: "30x", height: "30px" }}
            />
            <Checkbox sx={{ visibility: "hidden" }} />
          </Box>

          {/* Tên doanh nghiệp */}
          <Box>
            <Typography sx={typographySx}>Tên doanh nghiệp</Typography>
            <TextField sx={inputSx} size="small" fullWidth />
          </Box>

          {/* Mã số thuế */}
          <Box>
            <Typography sx={typographySx}>Mã số thuế</Typography>
            <TextField sx={inputSx} size="small" fullWidth />
          </Box>

          {/* Loại hình kinh doanh */}
          <Box>
            <Typography sx={typographySx}>Loại hình kinh doanh</Typography>
            <FormControl sx={inputSx} size="small" fullWidth>
              <Select defaultValue="">
                <MenuItem value="">Loại hình kinh doanh</MenuItem>
                <MenuItem value="private">Tư nhân</MenuItem>
                <MenuItem value="co">Công ty</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Ngành nghề kinh doanh */}
          <Box>
            <Typography sx={typographySx}>Ngành nghề kinh doanh</Typography>
            <FormControl sx={inputSx} size="small" fullWidth>
              <Select defaultValue="">
                <MenuItem value="">Ngành nghề kinh doanh</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Quận/ huyện */}
          <Box>
            <Typography sx={typographySx}>Quận/ huyện</Typography>
            <FormControl sx={inputSx} size="small" fullWidth>
              <Select defaultValue="">
                <MenuItem value="">Quận/ huyện</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Phường/ xã */}
          <Box>
            <Typography sx={typographySx}>Phường/ xã</Typography>
            <FormControl sx={inputSx} size="small" fullWidth>
              <Select defaultValue="">
                <MenuItem value="">Phường/ xã</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Trạng thái */}
          <Box>
            <Typography sx={typographySx}>Trạng thái</Typography>
            <TextField sx={{ visibility: "hidden" }} size="small" fullWidth />
          </Box>

          {/* Thao tác */}
          <Box>
            <Typography sx={typographySx}>Thao tác</Typography>
            <TextField sx={{ visibility: "hidden" }} size="small" fullWidth />
          </Box>
        </Box>
      </Box>

      <Box sx={boxTableSx}>
        <TableContainer
          component={Paper}
          sx={{ width: "100%", height: "630px" }}
        >
          <Table>
            <TableBody>
              {data.map((row) => (
                <TableRow key={row.id} sx={tableBodySx}>
                  <TableCell>
                    <Checkbox
                      sx={{ width: "24px", height: "24px" }}
                      checked={selectedIds.includes(row.id)}
                      onChange={() => handleSelect(row.id)}
                    />
                  </TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.tax}</TableCell>
                  <TableCell>{row.type}</TableCell>
                  <TableCell>{row.industry}</TableCell>
                  <TableCell>{row.district}</TableCell>
                  <TableCell>{row.ward}</TableCell>
                  <TableCell>
                    <Switch
                      checked={row.status}
                      onChange={() => handleToggleStatus(row.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton
                      onClick={() => {
                        setStep("edit");
                      }}
                    >
                      <Visibility />
                    </IconButton>
                    <IconButton
                      onClick={() => {
                        setStep("edit");
                      }}
                    >
                      <Edit />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={boxPagination}>
          <TablePagination
            component="div"
            count={100}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>
      </Box>
      <PopUp setSelectedIds={setSelectedIds} selectedIds={selectedIds} />
    </Box>
  );
};
export default CompanyListPage;
