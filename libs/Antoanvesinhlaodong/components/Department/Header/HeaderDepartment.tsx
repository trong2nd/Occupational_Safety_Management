import React from "react";
import { Box, Typography, Divider, IconButton } from "@mui/material";
import { RiCheckDoubleFill } from "react-icons/ri";
import { IoMdClose } from "react-icons/io"; // Assuming you have react-icons installed

export interface HeaderDepartmentProps {
  confirm: boolean;
  setStep: React.Dispatch<
    React.SetStateAction<"manage" | "container" | "confirm" | "edit">
  >;
  setForm: React.Dispatch<React.SetStateAction<"add" | "confirm" | "edit">>;
}
const HeaderDepartment: React.FC<HeaderDepartmentProps> = ({
  confirm,
  setStep,
}) => {
  const closeIconWidth = 24; // Assuming 24px for the icon itself, adjust if needed
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between", // Distribute items: left, center, right
        width: "100%", // Ensure it takes full width for space-between to work
      }}
    >
      {/* Left Placeholder - to visually center the middle content */}
      <Box sx={{ width: closeIconWidth }} />

      <Box sx={{ display: "flex", alignItems: "center" }}>
        {/* Step 1 */}
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              bgcolor: "var(--color-primary)", // Blue for active step
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mr: 1,
            }}
          >
            <Typography
              variant="body1"
              sx={{ color: "white", fontWeight: "bold" }}
            >
              {confirm ? <RiCheckDoubleFill /> : 1}
            </Typography>
          </Box>
          <Typography
            variant="body1"
            sx={{ color: "#333", whiteSpace: "nowrap" }}
          >
            Thông tin doanh nghiệp
          </Typography>
          <Box>
            <Divider
              sx={{
                width: "134px",
                mx: 2,
                borderColor: "#bdbdbd",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }} // Set fixed width and remove flexGrow
              orientation="horizontal"
              variant="middle"
              flexItem
            />
          </Box>
        </Box>

        {/* Step 2 */}
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              bgcolor: `${confirm ? "var(--color-primary)" : "#B0BEC5"}`, // Grey for inactive step
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mr: 1,
            }}
          >
            <Typography
              variant="body1"
              sx={{ color: "white", fontWeight: "bold" }}
            >
              2
            </Typography>
          </Box>
          <Typography
            variant="body1"
            sx={{ color: "#777", whiteSpace: "nowrap" }}
          >
            Xác nhận đăng ký
          </Typography>
        </Box>
        <Box>
          <Divider
            sx={{
              width: "134px",
              mx: 2,
              borderColor: "#bdbdbd",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }} // Set fixed width and remove flexGrow
            orientation="horizontal"
            variant="middle"
            flexItem
          />
        </Box>
      </Box>

      {/* Close Icon on the far right */}
      <Box
        onClick={() => setStep("manage")}
        sx={{ display: "flex", alignItems: "center", visibility: "hidden" }}
      >
        <IconButton
          sx={{
            color: "grey.700",
            "&:hover": {
              color: "grey.900",
            },
          }}
          // You can add an onClick handler here for the close action
        >
          <IoMdClose
            style={{ width: closeIconWidth, height: closeIconWidth }}
          />
        </IconButton>
      </Box>
    </Box>
  );
};

export default HeaderDepartment;
