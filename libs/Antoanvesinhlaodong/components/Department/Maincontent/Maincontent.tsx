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
  TableHead,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Checkbox,
  Switch,
  IconButton,
  Pagination,
  Paper,
  InputLabel,
} from "@mui/material";
import PublishIcon from '@mui/icons-material/Publish';
import { Add, CheckBox, Delete, Edit, Visibility } from "@mui/icons-material";
import { JSX } from "@emotion/react/jsx-runtime";
import LogoBG from "@images/lgo_trongdong.jpg"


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

export default function CompanyListPage(): JSX.Element {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [data, setData] = useState<Company[]>([{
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
  },{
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

]);

  const handleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   if (e.target.checked) {
  //     setSelectedIds(data.map((item) => item.id));
  //   } else {
  //     setSelectedIds([]);
  //   }
  // };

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
    lineHeight:"20px",
  };

  const inputSx = {
    width: "154px",
    height: "40px",
    borderRadius: "4px",
    backgroundColor: "#FFFFFF", 
    marginTop: "10px",

  };

  return (
    <Box
    p={2}
    width="100vw"
    height="100vh"
    overflow="auto"
    sx={{
      backgroundImage: `url(${LogoBG.src})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >

    {/* Header */}
      <Box display="flex"  justifyContent="space-between" alignItems="center" mb={2}
        sx={{
          width: "100%",
          height: "57px", 
          backgroundColor:"var(--text-primary)",
          borderRadius:"8px", 
          boxShadow:"0px 4px 4px rgba(0, 0, 0, 0.25)",
        }}
      >
      <Typography
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
      variant="h6" mb={2}
      marginLeft={2}
      sx={{
        fontSize:"18px",
        fontWeight:"bold",
        lineHeight:"28px",
        color:"#212B36",
      }}
      >
        Danh sách doanh nghiệp
      </Typography>

        <Box display="flex" alignItems="center" justifyContent="center" gap={1} marginRight={2} sx={{  textTransform: "none",}}>
          
          <Button sx={{
            fontSize:"14px",  
            fontWeight:"bold",
            lineHeight:"24px",
            color:"var(--color-primary)",
            textTransform: "none",
          }} >
          Xuất danh sách
          </Button>

          <Button variant="outlined"
          startIcon={<PublishIcon />}
          sx={{
            height:"37px",
            fontSize:"14px", 
            fontWeight:"bold",
             lineHeight:"24px",
              color:"var(--color-primary)",
              border:"1px solid var(--color-primary)",
              borderRadius:"8px",
              textTransform: "none",
              }}>
                Thêm từ file
          </Button>

          <Button variant="contained" startIcon={<Add />}
          sx={{
            height:"37px",
            fontSize:"14px",
            fontWeight:"bold",
            lineHeight:"24px",
            borderRadius:"8px",
            textTransform: "none",
            backgroundColor:"var(--color-primary)",
          }}
          >
          Thêm mới
          </Button>
        </Box>
      </Box>

          {/* Search */}
          <Box
  sx={{
    width: "100%",
    backgroundColor: "#F4F6F8",
    display: "flex",
    alignItems: "flex-start", // để label phía trên input
    boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
    padding: 2,
    gap: 2,
  }}
>


  {/* Inputs with labels */}
  <Box
    sx={{
      display: "flex",
      justifyContent: "space-between",
      width: "100%",
      gap: 2,
      BorderRadiusTopleft: "2px",
      BorderRadiusTopRight: "2px",
    }}
  >
    {/* Checbox */}
  <Box>

    <Checkbox  />
    <TextField sx={{display: "none"}} size="small" fullWidth />
  </Box>

    {/* Tên doanh nghiệp */}
    <Box>
      <Typography sx={typographySx}>Tên doanh nghiệp</Typography>
      <TextField sx={inputSx} size="small" fullWidth disabled />
    </Box>

    {/* Mã số thuế */}
    <Box>
      <Typography sx={typographySx}>Mã số thuế</Typography>
      <TextField sx={inputSx} size="small" fullWidth disabled />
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
      <Typography sx={typographySx} >Trạng thái</Typography>
      <TextField sx={{display: "none"}} size="small" fullWidth />
    </Box>

    {/* Thao tác */}
    <Box>
      <Typography sx={typographySx}>Thao tác</Typography>
      <TextField sx={{display: "none"}} size="small" fullWidth />
    </Box>
  </Box>
</Box>

      <TableContainer component={Paper}
        sx={{width: "100%",height: "630px", borderRadius: "0px 0px 8px 8px", boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",  
          justifyContent: "space-between", gap: 2,}}
      >
        <Table>

          <TableBody>
            {data.map((row) => (
              <TableRow key={row.id}>
                <TableCell padding="checkbox">
                  <Checkbox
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
                  <IconButton><Visibility /></IconButton>
                  <IconButton><Edit /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

      <Box display="flex" justifyContent="space-between" mt={2}>
        <Box>
          {selectedIds.length > 0 && (
            <Button variant="contained" color="error" startIcon={<Delete />}>Xoá ({selectedIds.length})</Button>
          )}
        </Box>
        <Pagination count={1} page={1} />
      </Box>
      </TableContainer>

    </Box>
  );
}
