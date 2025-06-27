import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { UserImportInfo } from "../Header/Header";

interface UserInfoDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  data: UserImportInfo[];
}

const UserInfoDialog: React.FC<UserInfoDialogProps> = ({
  open,
  onClose,
  onConfirm,
  data,
}) => {
  const columns: { label: string; key: keyof UserImportInfo }[] = [
    { label: "Chức danh", key: "chucDanh" },
    { label: "Doanh nghiệp", key: "doanhNghiep" },
    { label: "Email", key: "email" },
    { label: "Giới tính", key: "gioiTinh" },
    { label: "Họ và tên", key: "hoVaTen" },
    { label: "Kiểu người dùng", key: "kieuNguoiDung" },
    { label: "Mật khẩu", key: "matKhau" },
    { label: "Ngày sinh", key: "ngaySinh" },
    { label: "Phường/Xã", key: "phuongXa" },
    { label: "Quận/Huyện", key: "quanHuyen" },
    { label: "Trạng thái", key: "trangThai" },
    { label: "Tài khoản", key: "taiKhoan" },
    { label: "Tỉnh/Thành phố", key: "tinhThanhPho" },
    { label: "Địa chỉ", key: "diaChi" },
  ];

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="lg">
      <DialogTitle>
        Thông tin người dùng
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <TableContainer component={Paper} sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 1200 }}>
            <TableHead>
              <TableRow>
                {columns.map((col) => (
                  <TableCell
                    key={col.key.toString()}
                    sx={{ fontWeight: 600, whiteSpace: "nowrap" }}
                  >
                    {col.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {data.map((row, idx) => (
                <TableRow key={idx} hover>
                  {columns.map((col) => (
                    <TableCell key={col.key as string}>
                      {String(row[col.key] ?? "")}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} sx={{ color: "#2962FF" }}>
          Hủy bỏ
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          sx={{ backgroundColor: "#2962FF" }}
        >
          Xác nhận
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserInfoDialog;
