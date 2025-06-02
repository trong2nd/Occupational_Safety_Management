"use client";

import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  // DialogContentText,
  DialogActions,
  Button,
  Alert,
  AlertColor, // Import AlertColor for severity typing
} from "@mui/material";

interface NotificationDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  severity?: AlertColor; // 'success', 'error', 'warning', 'info'
}

const NotificationDialog: React.FC<NotificationDialogProps> = ({
  open,
  onClose,
  title,
  message,
  severity = "info", // Default to 'info' if not provided
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="notification-dialog-title"
      aria-describedby="notification-dialog-description"
    >
      <DialogTitle id="notification-dialog-title">{title}</DialogTitle>
      <DialogContent>
        <Alert
          severity={severity}
          sx={{
            ".MuiAlert-message": {
              overflow: "hidden",
              textOverflow: "ellipsis",
            },
          }}
        >
          {/* DialogContentText is good for plain text, Alert provides more styling */}
          {/* <DialogContentText id="notification-dialog-description"> */}
          {message}
          {/* </DialogContentText> */}
        </Alert>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="primary" autoFocus>
          Đóng
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default NotificationDialog;
