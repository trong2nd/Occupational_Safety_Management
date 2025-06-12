"use client";
import React, { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { Add } from "@mui/icons-material";

import { useRouter } from "next/navigation";
import ReportConfigDialog from "../Dialog/ReportConfigDialog";
import { ReportModel } from "@libs/shared/core/models/fake/reportconfig/report.model";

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
  onCreateSuccess: (newUser: ReportModel) => void;
  //   onImportSuccess: (users: UserModel[]) => void;
}

const Header: React.FC<HeaderProps> = ({
  onCreateSuccess,
  //   onImportSuccess,
}) => {
  const router = useRouter();
  const [openDialog, setOpenDialog] = useState(false);

  // Dialog notification
  //   const [openDialogImport, setOpenDialogImport] = useState(false);
  //   const [messageError, setMessageError] = useState<string>("");

  //   const search = async (filter: UserFilterModel) => {
  //     const response = await UserService.search(filter);

  //     // console.log(response);
  //     // onImportSuccess(response.items || []);
  //     // setUsers(response.items || []);
  //     // setUserPage(response);

  //     // setPage(response.page - 1);
  //     // setRowsPerPage(response.limit);
  //   };

  //   const handleSearch = () => {
  //     const filter = new UserFilterModel(
  //       1,
  //       10,
  //       "DESC",
  //       "",
  //       "",
  //       "",
  //       "",
  //       undefined,
  //       undefined // Nếu null thì không truyền
  //     );

  //     search(filter);
  //   };

  return (
    <>
      <Box sx={boxHeaderSxOut}>
        <Typography sx={typographyHeaderSx}>
          Danh sách cấu hình báo cáo
        </Typography>

        <Box sx={boxHeaderSxIn}>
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
        </Box>
      </Box>

      {/* <AddUserDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onCreateSuccess={onCreateSuccess}
      /> */}

      {/* <AlertDialog
        open={openDialogImport}
        onClose={() => setOpenDialogImport(false)}
        message={messageError}
      /> */}

      <ReportConfigDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onCreateSuccess={onCreateSuccess}
      />
    </>
  );
};

export default Header;
