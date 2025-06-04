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
import { useParams } from "next/navigation";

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

  const params = useParams();
  const isRole = params.pageType === "roles";
  // console.log(params.pageType);
  // const router = useRouter();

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
            Bạn muốn xóa {isRole ? "vai trò" : "doanh nghiệp"}?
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
            {isRole ? "Vai trò" : "Doanh nghiệp"} này đã được xóa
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
            Đã xảy ra lỗi khi xóa {isRole ? "vai trò" : "doanh nghiệp"}. Vui
            lòng thử lại.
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
