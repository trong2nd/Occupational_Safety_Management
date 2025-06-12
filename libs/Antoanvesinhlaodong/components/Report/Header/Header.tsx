"use client";

import { ReportModel } from "@libs/shared/core/models/fake/reportconfig/report.model";

import { Box, MenuItem, TextField, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
const boxHeaderSxOut = {
  width: "98%",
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

const boxHeaderSxIn = {
  textTransform: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 1,
  marginRight: 2,
};

// const buttonNewAddSx = {
//   height: "37px",
//   fontSize: "14px",
//   fontWeight: "bold",
//   lineHeight: "24px",
//   borderRadius: "8px",
//   textTransform: "none",
//   backgroundColor: "var(--color-primary)",
//   whiteSpace: "nowrap",
//   overflow: "hidden",
//   textOverflow: "ellipsis",
// };
interface HeaderProps {
  onCreateSuccess: (newUser: ReportModel) => void;
  //   onImportSuccess: (users: UserModel[]) => void;
}

const Header: React.FC<HeaderProps> = (
  {
    //  onCreateSuccess
  }
) => {
  const router = useRouter();

  const [year, setYear] = useState<Date>(new Date());

  console.log(router);
  return (
    <>
      <Box sx={boxHeaderSxOut}>
        <Typography sx={typographyHeaderSx}>
          Danh sách báo cáo ATVSLĐ
        </Typography>

        <Box sx={boxHeaderSxIn}>
          {/* <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              value={year}
              onChange={(newValue) => {
                if (newValue) setYear(newValue as Date);
              }}
              maxDate={new Date()}
              views={["year"]} // Add this line to specify only year view
              format="yyyy" // Change the format to display only the year
              slotProps={{
                textField: {
                  fullWidth: true,
                  size: "small",
                  required: true,
                },
              }}
            />
          </LocalizationProvider> */}

          <TextField
            fullWidth
            required
            select
            size="small"
            value={new Date(year).getFullYear()}
            onChange={(e) => setYear(new Date(e.target.value))}
            FormHelperTextProps={{ sx: { marginBottom: -1 } }}
          >
            <MenuItem value="2023">
              <Typography>2023</Typography>
            </MenuItem>
          </TextField>
        </Box>
      </Box>
    </>
  );
};

export default Header;
