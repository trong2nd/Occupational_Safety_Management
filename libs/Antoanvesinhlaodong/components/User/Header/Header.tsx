"use client";
import { Box, Button, Typography } from "@mui/material";
import React, { useState } from "react";
import PublishIcon from "@mui/icons-material/Publish";
import { Add } from "@mui/icons-material";
import { UserModel } from "@libs/shared/core/models/user/user.model";
import AddUserDialog from "@libs/components/User/UserDialog/UserDiaLog";
import { useRouter } from "next/navigation";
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

interface HeaderProps {
  onCreateSuccess: (newUser: UserModel) => void;
}

const Header: React.FC<HeaderProps> = ({ onCreateSuccess }) => {
  const [openDialog, setOpenDialog] = useState(false);

  const router = useRouter();
  return (
    <>
      <Box sx={boxHeaderSxOut}>
        <Typography sx={typographyHeaderSx}>Danh sách người dùng</Typography>

        <Box sx={boxHeaderSxIn}>
          <Button
            variant="outlined"
            component="label"
            startIcon={<PublishIcon />}
            sx={buttonAddFromFileSx}
          >
            Import
            {/* <input type="file" hidden onChange={handleFileChange} /> */}
          </Button>

          <Button
            onClick={() => {
              router.push(`/dashboard/users?add`);
              //   setStep("container");
              setOpenDialog(true);
            }}
            variant="contained"
            startIcon={<Add />}
            sx={buttonNewAddSx}
          >
            Thêm mới
          </Button>
        </Box>
      </Box>

      <AddUserDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onCreateSuccess={onCreateSuccess}
      />
    </>
  );
};

export default Header;
