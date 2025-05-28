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
interface DeleteDialogsProps {
  handelDelete: () => Promise<void>;
}
const DeleteDialogs: React.FC<DeleteDialogsProps> = ({ handelDelete }) => {
  const [openConfirm, setOpenConfirm] = useState(false);
  const [openSuccess, setOpenSuccess] = useState(false);

  const handleDeletefunc = () => {
    setOpenConfirm(false);
    handelDelete();
    setOpenSuccess(true);
  };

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
          <Typography>Bạn muốn xóa doanh nghiệp này?</Typography>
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
          <Typography>Doanh nghiệp này đã được xóa</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenSuccess(false)} autoFocus>
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};
export default DeleteDialogs;
