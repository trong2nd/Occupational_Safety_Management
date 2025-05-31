"use client";
import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";

export interface StatusDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  severity?: "success" | "error" | "info" | "warning";
  okText?: string;
}

const StatusDialog: React.FC<StatusDialogProps> = ({
  open,
  onClose,
  title,
  message,
  severity = "success",
  okText = "OK",
}) => {
  // Bạn có thể đổi màu title/message dựa vào severity nếu muốn
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>
        <Typography
          component="span"
          sx={{
            color:
              severity === "success"
                ? "green"
                : severity === "error"
                ? "red"
                : severity === "warning"
                ? "orange"
                : "inherit",
          }}
        >
          {title}
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Typography>{message}</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} autoFocus>
          {okText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default StatusDialog;
