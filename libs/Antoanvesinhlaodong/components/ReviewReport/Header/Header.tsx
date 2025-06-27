"use client";

import React from "react";

import { Autocomplete, Box, TextField, Typography } from "@mui/material";
// import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
// import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import ReportService from "@libs/Antoanvesinhlaodong/services/ReportService";
// import { useRouter } from "next/navigation";

const boxHeaderSxOut = {
  width: "100%", // Fit within parent
  maxWidth: "100%", // Prevent overflow
  backgroundColor: "var(--text-primary)",
  borderRadius: "8px",
  boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
  padding: "16px", // Consistent padding
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap", // Allow wrapping for small screens
  overflow: "hidden", // Prevent overflow
  boxSizing: "border-box", // Include padding in width
  marginBottom: "16px",
};

const typographyHeaderSx = {
  fontSize: "18px",
  fontWeight: "bold",
  lineHeight: "28px",
  color: "#212B36",
  whiteSpace: "normal", // Allow text wrapping
  overflow: "hidden",
  textOverflow: "ellipsis",
  maxWidth: { xs: "50%", sm: "60%", md: "70%" }, // Responsive max-width
  marginLeft: "8px",
  marginBottom: { xs: "8px", sm: "0" }, // Margin for small screens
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

const Header: React.FC<HeaderProps> = ({ year, setYear }) => {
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
          <Autocomplete
            options={yearsReport || []}
            fullWidth
            sx={{ width: 120 }}
            getOptionLabel={(option) => option}
            value={year.getFullYear().toString()}
            onChange={(event, newValue) => {
              localStorage.setItem("year", JSON.stringify(newValue));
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
