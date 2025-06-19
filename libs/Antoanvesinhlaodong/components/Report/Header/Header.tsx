"use client";

import React from "react";

import { Autocomplete, Box, TextField, Typography } from "@mui/material";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import ReportService from "@libs/Antoanvesinhlaodong/services/ReportService";
// import { useRouter } from "next/navigation";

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

interface HeaderProps {
  // onCreateSuccess: (newUser: ReportModel) => void;
  year: Date;
  setYear: React.Dispatch<React.SetStateAction<Date>>;
}

const Header: React.FC<HeaderProps> = ({
  //  onCreateSuccess
  year,
  setYear,
}) => {
  const [yearsReport, setYearsReport] = React.useState<string[]>([]);

  const fetchYears = async () => {
    try {
      const response = await ReportService.years();

      setYearsReport(response);
    } catch (error) {
      console.error("Failed to fetch permissions:", error);
      setYearsReport([]);
    }
  };

  React.useEffect(() => {
    fetchYears();
  }, []);
  return (
    <>
      <Box sx={boxHeaderSxOut}>
        <Typography sx={typographyHeaderSx}>
          Danh sách báo cáo ATVSLĐ
        </Typography>

        <Box sx={boxHeaderSxIn}>
          {/* <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              views={["year"]}
              value={year}
              onChange={(newValue) => {
                if (newValue) setYear(newValue as Date);
              }}
              format="yyyy"
              slotProps={{
                textField: {
                  // fullWidth: true,
                  size: "small",
                  required: true,
                  sx: { marginBottom: -2, width: 120 },
                  InputProps: {
                    endAdornment: null,
                  },
                },
              }}
            />
          </LocalizationProvider> */}

          <Autocomplete
            options={yearsReport || []}
            fullWidth
            sx={{ width: 120 }}
            getOptionLabel={(option) => option}
            value={year.getFullYear().toString()}
            onChange={(event, newValue) => {
              console.log(newValue);
              if (newValue) {
                setYear(new Date(newValue));
              } else {
                setYear(new Date());
              }
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                fullWidth
                required
                size="small"
                FormHelperTextProps={{
                  sx: { fontSize: "12px" },
                }}
              />
            )}
            isOptionEqualToValue={(option, value) => option === value}
          />
        </Box>
      </Box>
    </>
  );
};

export default Header;
