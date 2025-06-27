"use client";
import React, { useState } from "react";
import { AlertColor, Box, Button, Typography } from "@mui/material";
import PublishIcon from "@mui/icons-material/Publish";
import { Add } from "@mui/icons-material";
import { UserModel } from "@libs/shared/core/models/user/user.model";
import AddUserDialog from "@libs/components/User/UserDialog/UserDiaLog";
import { useRouter } from "next/navigation";

import UserService from "@libs/Antoanvesinhlaodong/services/UserService";
import { UserFilterModel } from "@libs/shared/core/models/user/user-filter.model";

import { useAuth } from "@libs/Antoanvesinhlaodong/Context/AuthContext";
import { RoleType } from "@libs/shared/core/enums/role-type.enum";
import NotificationDialog from "../../Dialog/ImportExportDialog";

import * as XLSX from "xlsx";
import UserInfoDialog from "../Review/UserInfoDialog";
import { mapExcelDataToUserImportInfo } from "@/utils";

export interface UserImportInfo {
  /** Chức danh */
  chucDanh: string;
  /** Doanh nghiệp (ID hoặc mã định danh) */
  doanhNghiep: string;
  /** Email */
  email: string;
  /** Giới tính */
  gioiTinh: string;
  /** Họ và tên */
  hoVaTen: string;
  /** Kiểu người dùng */
  kieuNguoiDung: string;
  /** Mật khẩu */
  matKhau: string;
  /** Ngày sinh (định dạng DD/MM/YYYY hoặc MM/DD/YYYY tùy xử lý) */
  ngaySinh: string;
  /** Phường/Xã */
  phuongXa: string;
  /** Quận/Huyện */
  quanHuyen: string;
  /** Trạng thái */
  trangThai: string;
  /** Tài khoản */
  taiKhoan: string;
  /** Tỉnh/Thành phố */
  tinhThanhPho: string;
  /** Địa chỉ */
  diaChi: string;
  /** Vai trò */
  vaiTro: string;
}

export const boxHeaderSxOut = {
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

export const typographyHeaderSx = {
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

export const boxHeaderSxIn = {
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

export const buttonNewAddSx = {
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
  const router = useRouter();

  const { hasPermission, isLoading } = useAuth();

  const [openDialog, setOpenDialog] = useState(false);

  // Dialog notification
  const [openDialogImport, setOpenDialogImport] = useState(false);
  // const [messageError, setMessageError] = useState<string>("");

  const [openReview, setOpenReview] = useState<boolean>(false);

  const [fileImport, setFile] = useState<File | null>(null);

  const [reviewData, setReviewData] = useState<UserImportInfo[]>([]);

  const [title, setTitle] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [severity, setSeverity] = useState<string>("info");

  const contentTitle = "Thông báo";

  const messages = {
    importSuccess: "Nhập file thành công",
    importError: "Nhập file thất bại",
    exportSuccess: "Xuất file thành công",
    exportError: "Xuất file thất bại",
  };

  const severityType = {
    success: "success",
    error: "error",
    info: "info",
    warning: "warning",
  };

  const search = async (filter: UserFilterModel) => {
    const response = await UserService.search(filter);

    onImportSuccess(response.items || []);
  };

  const handleSearch = () => {
    const filter = new UserFilterModel(1, 10);

    search(filter);
  };

  const handleFileChange = async () =>
    // event: React.ChangeEvent<HTMLInputElement>
    {
      // const file = event.target.files?.[0];

      if (fileImport) {
        const allowedTypes = [
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        ];
        if (!allowedTypes.includes(fileImport.type)) {
          setTitle("Thông báo");
          setMessage("Chỉ chấp nhận file *.xlsx.");
          setSeverity(severityType.error);
          setOpenDialogImport(true);
          return;
        }

        setTitle(contentTitle);

        try {
          const response = await UserService.importExcel(fileImport);

          const messages: string[] = [];

          if (response?.data?.errors?.length > 0) {
            const errorMessages = response.data.errors.map(
              (error) => `${error.error} - ${error.data.account}`
            );
            messages.push(...errorMessages);
            messages.push(
              `Errors ${response.data.failed} người dùng không tạo`
            );
            messages.push("\n");
            setSeverity(severityType.error);
          }

          if (response?.data?.success > 0) {
            messages.push(`${response.data.success} người dùng được tạo`);
            setSeverity(severityType.success);
          }

          setMessage(messages.join(" \n"));

          setOpenDialogImport(true);

          handleSearch();
        } catch (error) {
          console.error("Failed to import Excel file", error);

          setSeverity(severityType.error);
          setMessage(messages.importError);
          setOpenDialogImport(true);
        }
      }
    };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFile(file);

    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target?.result;
      const wb = XLSX.read(bstr, { type: "binary" });
      const sheetName = wb.SheetNames[0];
      const sheet = wb.Sheets[sheetName];
      const data: UserImportInfo[] = XLSX.utils.sheet_to_json(sheet);

      console.log(JSON.stringify(data));

      setReviewData(data);
    };
    reader.readAsBinaryString(file);

    setOpenReview(true);
  };

  if (isLoading) {
    return (
      <Box sx={boxHeaderSxOut}>
        <Typography sx={typographyHeaderSx}>Danh sách người dùng</Typography>
      </Box>
    );
  }

  return (
    <>
      <Box sx={boxHeaderSxOut}>
        <Typography sx={typographyHeaderSx}>Danh sách người dùng</Typography>

        <Box sx={boxHeaderSxIn}>
          {hasPermission(RoleType.ADMIN_G_USER_CREATE) && (
            <>
              <Button
                variant="outlined"
                component="label"
                startIcon={<PublishIcon />}
                sx={buttonAddFromFileSx}
              >
                Thêm từ file
                <input type="file" hidden onChange={handleFileUpload} />
              </Button>

              <Button
                onClick={() => {
                  router.push(`/dashboard/users?add`);

                  setOpenDialog(true);
                }}
                variant="contained"
                startIcon={<Add />}
                sx={buttonNewAddSx}
              >
                Thêm mới
              </Button>
            </>
          )}
        </Box>
      </Box>

      <AddUserDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onCreateSuccess={onCreateSuccess}
      />

      <NotificationDialog
        open={openDialogImport}
        onClose={() => setOpenDialogImport(false)}
        title={title}
        message={message}
        severity={severity as AlertColor}
      />
      <UserInfoDialog
        open={openReview}
        onClose={() => setOpenReview(false)}
        onConfirm={() => {
          handleFileChange();
          setOpenReview(false);
        }}
        data={reviewData.map((data: UserImportInfo) =>
          mapExcelDataToUserImportInfo(
            data as unknown as Record<string, unknown>
          )
        )}
      />
    </>
  );
};

export default Header;
