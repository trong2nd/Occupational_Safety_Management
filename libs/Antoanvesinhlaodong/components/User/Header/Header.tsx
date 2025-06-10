"use client";
import React, { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import PublishIcon from "@mui/icons-material/Publish";
import { Add } from "@mui/icons-material";
import { UserModel } from "@libs/shared/core/models/user/user.model";
import AddUserDialog from "@libs/components/User/UserDialog/UserDiaLog";
import { useRouter } from "next/navigation";
import AlertDialog from "../../Dialog/AlertDialog";
import UserService from "@libs/Antoanvesinhlaodong/services/UserService";
import { UserFilterModel } from "@libs/shared/core/models/user/user-filter.model";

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
  onImportSuccess: (users: UserModel[]) => void;
}

const Header: React.FC<HeaderProps> = ({
  onCreateSuccess,
  onImportSuccess,
}) => {
  const [openDialog, setOpenDialog] = useState(false);

  // Dialog notification
  const [openDialogImport, setOpenDialogImport] = useState(false);
  const [messageError, setMessageError] = useState<string>("");

  const router = useRouter();

  const search = async (filter: UserFilterModel) => {
    const response = await UserService.search(filter);

    // console.log(response);
    onImportSuccess(response.items || []);
    // setUsers(response.items || []);
    // setUserPage(response);

    // setPage(response.page - 1);
    // setRowsPerPage(response.limit);
  };

  const handleSearch = () => {
    const filter = new UserFilterModel(
      1,
      10,
      "DESC",
      "",
      "",
      "",
      "",
      undefined,
      undefined // Nếu null thì không truyền
    );

    search(filter);
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]; // Lấy đối tượng File gốc

    if (file) {
      const allowedTypes = [
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      ];
      if (!allowedTypes.includes(file.type)) {
        setMessageError("Chỉ chấp nhận file *.jpeg, *.jpg, *.png.");
        setOpenDialog(true);
        return;
      }

      try {
        const response = await UserService.importExcel(file);

        console.log(response);

        // Example 1
        // if (response?.data?.errors?.length > 0) {
        //   setMessageError(
        //     response?.data?.errors
        //       .map((error) => `${error.error} - ${error.data.account}`)
        //       .join("\n")
        //   );

        //   setMessageError((prevMessage) => {
        //     return (
        //       prevMessage + `\n${response?.data?.failed} người dùng không tạo`
        //     );
        //   });
        // }

        // if (response?.data?.success > 0) {
        //   setMessageError((prevMessage) => {
        //     return (
        //       prevMessage + `\n${response?.data?.success} người dùng được tạo`
        //     );
        //   });
        // }

        // Example2
        const messages: string[] = [];

        if (response?.data?.errors?.length > 0) {
          const errorMessages = response.data.errors.map(
            (error) => `${error.error} - ${error.data.account}`
          );
          messages.push(...errorMessages);
          messages.push(`${response.data.failed} người dùng không tạo`);
          messages.push("\n");
        }

        if (response?.data?.success > 0) {
          messages.push(`${response.data.success} người dùng được tạo`);
        }

        setMessageError(messages.join("\n"));
        setOpenDialogImport(true);

        handleSearch();
      } catch (error) {
        console.error("Failed to import Excel file", error);
        setMessageError(error as string);
        setOpenDialogImport(true);
      }
    }
  };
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
            <input type="file" hidden onChange={handleFileChange} />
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
      <AlertDialog
        open={openDialogImport}
        onClose={() => setOpenDialogImport(false)}
        message={messageError}
      />
    </>
  );
};

export default Header;
