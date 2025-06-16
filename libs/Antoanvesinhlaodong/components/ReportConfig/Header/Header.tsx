"use client";
import React, { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { Add } from "@mui/icons-material";

import { useRouter } from "next/navigation";
import ReportConfigDialog from "../Dialog/ReportConfigDialog";
import { ReportConfigModel } from "@libs/shared/core/models/report-config/report-config.model";

import { useAuth } from "@libs/Antoanvesinhlaodong/Context/AuthContext";
import { RoleType } from "@libs/shared/core/enums/role-type.enum";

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
  onCreateSuccess: (newUser: ReportConfigModel) => void;
}

const Header: React.FC<HeaderProps> = ({ onCreateSuccess }) => {
  const router = useRouter();
  const [openDialog, setOpenDialog] = useState(false);

  const { hasPermission } = useAuth();

  return (
    <>
      <Box sx={boxHeaderSxOut}>
        <Typography sx={typographyHeaderSx}>
          Danh sách cấu hình báo cáo
        </Typography>

        <Box sx={boxHeaderSxIn}>
          {hasPermission(RoleType.ADMIN_G_REPORT_CREATE) && (
            <Button
              onClick={() => {
                router.push(`/dashboard/reportconfiguration?add`);
                setOpenDialog(true);
              }}
              variant="contained"
              startIcon={<Add />}
              sx={buttonNewAddSx}
            >
              Thêm mới
            </Button>
          )}
        </Box>
      </Box>

      <ReportConfigDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onCreateSuccess={onCreateSuccess}
      />
    </>
  );
};

export default Header;
