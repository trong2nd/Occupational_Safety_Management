import React from "react";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { Box, Button } from "@mui/material";
import { HeaderDepartmentProps } from "../Header/HeaderDepartment";
import { RiCheckDoubleFill } from "react-icons/ri";

const FooterDepartment: React.FC<HeaderDepartmentProps> = ({
  confirm,
  setStep,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "flex-end",
        mt: 1,
        flexShrink: 0,
      }}
    >
      <Button
        onClick={() => {
          if (confirm) {
            setStep("add");
          } else {
            setStep("manage");
          }
        }}
        variant="text"
        sx={{ mr: 2, color: "var(--color-primary)" }}
      >
        {confirm ? "Trở về" : "Hủy bỏ"}
      </Button>

      <Button
        onClick={() => {
          if (confirm) {
            setStep("manage");
          } else {
            setStep("info");
          }
        }}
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
