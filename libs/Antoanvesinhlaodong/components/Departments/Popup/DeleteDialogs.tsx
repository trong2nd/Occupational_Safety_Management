"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";
import { usePathname } from "next/navigation";

// import { useRouter } from "next/router";

interface DeleteDialogsProps {
  handelDelete: () => Promise<void>;
}

const DeleteDialogs: React.FC<DeleteDialogsProps> = ({ handelDelete }) => {
  const [openConfirm, setOpenConfirm] = useState(false);
  const [openSuccess, setOpenSuccess] = useState(false);
  const [openError, setOpenError] = useState(false);

  const handleDeletefunc = async () => {
    setOpenConfirm(false);
    try {
      await handelDelete(); // gọi API xóa
      setOpenSuccess(true); // nếu thành công
    } catch (error) {
      console.error("Delete failed:", error);

      setOpenError(true); // nếu thất bại
    }
  };

  // const searchParams = useSearchParams();

  // const params = useParams();
  // const isRole = params.pageType === "roles";
  // console.log(params.pageType);
  // const router = useRouter();

  const pathname = usePathname(); // ví dụ "/dashboard/roles"

  const isRoles =
    pathname === "/dashboard/roles" || pathname.startsWith("/dashboard/roles/");

  const isDepartments =
    pathname === "/dashboard/department" ||
    pathname.startsWith("/dashboard/department/");

  const isUsers =
    pathname === "/dashboard/users" || pathname.startsWith("/dashboard/users/");
  return (
    <div>
      <Button
        variant="contained"
        color="error"
        onClick={() => setOpenConfirm(true)}
      >
        Xóa
      </Button>

      {/* Confirm Delete Dialog */}
      <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
        <DialogTitle>Xác nhận xóa </DialogTitle>
        <DialogContent>
          <Typography>
            Bạn muốn xóa
            {isRoles && " vai trò"}
            {isDepartments && " doanh nghiệp"}
            {isUsers && " người dùng"}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenConfirm(false)}>Hủy</Button>
          <Button onClick={handleDeletefunc} color="error" variant="contained">
            Xóa
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={openSuccess} onClose={() => setOpenSuccess(false)}>
        <DialogTitle>Xóa thành công</DialogTitle>
        <DialogContent>
          <Typography>
            {isRoles && "Vai trò"}
            {isDepartments && "Doanh nghiệp"}
            {isUsers && "Người dùng"}
            này đã được xóa
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenSuccess(false)} autoFocus>
            OK
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openError} onClose={() => setOpenError(false)}>
        <DialogTitle>Lỗi xóa</DialogTitle>
        <DialogContent>
          <Typography>
            Đã xảy ra lỗi khi xóa
            {isRoles && "vai trò"}
            {isDepartments && "doanh nghiệp"}
            {isUsers && "người dùng"}. Vui lòng thử lại.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenError(false)} autoFocus>
            Đóng
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default DeleteDialogs;
