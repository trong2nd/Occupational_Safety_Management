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
import { CompanyInfo } from "../Manager/ManageDepartment";

interface CompanyInfoDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  data: CompanyInfo[]; // danh sách công ty
}

const CompanyInfoDialog: React.FC<CompanyInfoDialogProps> = ({
  open,
  onClose,
  onConfirm,
  data,
}) => {
  const columns: { label: string; key: keyof CompanyInfo }[] = [
    { label: "Email liên hệ", key: "emailLienHe" },
    { label: "Loại hình kinh doanh", key: "loaiHinhKinhDoanh" },
    { label: "Mã số thuế", key: "maSoThue" },
    { label: "Ngành nghề KD chính", key: "nganhNgheKinhDoanhChinh" },
    { label: "Ngày cấp GPKD", key: "ngayCapGPKD" },
    { label: "Người đại diện", key: "nguoiDaiDien" },
    { label: "Phường/Xã ĐKKD", key: "phuongXaDKKD" },
    { label: "Phường/Xã KD", key: "phuongXaHoatDongKD" },
    { label: "Quận/Huyện ĐKKD", key: "quanHuyenDKKD" },
    { label: "Quận/Huyện KD", key: "quanHuyenHoatDongKD" },
    { label: "Số file đính kèm", key: "soFileDinhKem" },
    { label: "Số điện thoại", key: "soDienThoai" },
    { label: "Trạng thái", key: "trangThai" },
    { label: "Tên công ty", key: "tenCongTy" },
    { label: "Tỉnh/Thành ĐKKD", key: "tinhThanhDKKD" },
    { label: "Tỉnh/Thành KD", key: "tinhThanhHoatDongKD" },
    { label: "Địa chỉ", key: "diaChi" },
    { label: "Địa điểm KD", key: "diaDiemHoatDongKD" },
  ];

  console.log(data);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="lg">
      <DialogTitle>
        Thông tin doanh nghiệp
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <TableContainer
          component={Paper}
          sx={{
            maxHeight: 400,
            overflowX: "auto",
          }}
        >
          <Table sx={{ minWidth: 1200 }}>
            <TableHead>
              <TableRow>
                {columns.map((col) => (
                  <TableCell
                    key={col.key}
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
                    <TableCell key={col.key}>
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

export default CompanyInfoDialog;
