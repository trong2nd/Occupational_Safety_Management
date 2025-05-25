import React from "react";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { Box, Button } from "@mui/material";
import { HeaderDepartmentProps } from "../Header/HeaderDepartment";
import { RiCheckDoubleFill } from "react-icons/ri";

const FooterDepartment: React.FC<HeaderDepartmentProps> = ({ confirm }) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "flex-end",
        mt: 4,
        flexShrink: 0,
      }}
    >
      <Button variant="text" sx={{ mr: 2, color: "var(--color-primary)" }}>
        Hủy bỏ
      </Button>

      <Button
        variant="contained"
        sx={{ borderRadius: "8px", backgroundColor: "var(--color-primary)" }}
        startIcon={!confirm ? <ArrowForwardIosIcon /> : <RiCheckDoubleFill />}
      >
        {confirm ? "Xác nhận" : "Tiếp tục"}
      </Button>
    </Box>
  );
};

export default FooterDepartment;
