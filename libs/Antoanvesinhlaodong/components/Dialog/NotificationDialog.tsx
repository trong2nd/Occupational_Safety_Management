"use client";

import React, { JSX } from "react";
import { Dialog, Box, Typography, IconButton, Fade } from "@mui/material";
import { IoMdClose } from "react-icons/io";
import { MdError } from "react-icons/md";
import { FaCircleCheck } from "react-icons/fa6";

// --- Start of definitions from your Field component ---

// Định nghĩa union type cho các trường hợp
export type FieldCase =
  | "Miss_Username_Password"
  | "Incorect_Username_Password"
  | "SendEmailSuccess"
  | "NotExistEmailInSystem"
  | "FormatEmail"
  | "Successful_declaration"
  | "Update_Success"
  | "Create_Success"
  | "Fail"
  | "Reset_Success";

// Map từ case → className width (chúng ta sẽ lấy giá trị số từ đây)
const widthMap: Record<FieldCase, string> = {
  Miss_Username_Password: "w-[680px]",
  Incorect_Username_Password: "w-[540px]",
  SendEmailSuccess: "w-[629px]",
  NotExistEmailInSystem: "w-[624px]",
  FormatEmail: "w-[621px]",
  Successful_declaration: "w-[500px]",
  Update_Success: "w-[500px]",
  Reset_Success: "w-[500px]",
  Fail: "w-[500px]",
  Create_Success: "w-[500px]",
};

const colorTextMap: Record<FieldCase, string> = {
  Miss_Username_Password: "var(--color-fail-text)",
  Incorect_Username_Password: "var(--color-fail-text)",
  SendEmailSuccess: "var(--color-success-text)",
  NotExistEmailInSystem: "var(--color-fail-text)",
  FormatEmail: "var(--color-fail-text)",
  Successful_declaration: "var(--color-success-text)",
  Update_Success: "var(--color-success-text)",
  Reset_Success: "var(--color-success-text)",
  Fail: "var(--color-fail-text)",
  Create_Success: "var(--color-success-text)",
};

export type FieldType = "error" | "success";

// Map icon theo từng loại Field
const iconMap: Record<FieldType, JSX.Element> = {
  error: (
    <MdError className="w-[20px] h-[20px] text-[var(--color-fail-icon)] outline-[var(--color-fail-icon)] rounded-full" />
  ),
  success: (
    <FaCircleCheck className="w-[20px] h-[20px] text-[var(--color-success-icon)] outline-[var(--color-success-icon)] rounded-full" />
  ),
};

const backgroundMap: Record<FieldType, string> = {
  error: "var(--color-fail-bg)",
  success: "var(--color-success-bg)",
};

// --- End of definitions from your Field component ---

export interface NotificationDialogProps {
  open: boolean;
  onClose: () => void;
  type: FieldType;
  caseType: FieldCase;
  message: string;
}

const NotificationDialog: React.FC<NotificationDialogProps> = ({
  open,
  onClose,
  type,
  caseType,
  message,
}) => {
  const paperBackgroundColor = backgroundMap[type];
  // Extract numeric width from string like "w-[680px]"
  const paperWidthMatch = widthMap[caseType].match(/w-\[(\d+)px\]/);
  const paperWidth = paperWidthMatch ? `${paperWidthMatch[1]}px` : "auto"; // Fallback to auto if not found

  const messageColor = colorTextMap[caseType];
  const selectedIcon = iconMap[type];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      TransitionComponent={Fade}
      TransitionProps={{ timeout: 300 }}
      BackdropProps={{
        sx: { backgroundColor: "transparent" },
      }}
      PaperProps={{
        sx: {
          width: paperWidth,
          backgroundColor: paperBackgroundColor,
          borderRadius: "8px",
          overflow: "hidden",
          position: "relative",
          transform: "translateY(-500%) translateX(135%)",
          transition: "transform 0.3s ease-in-out",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "50px",
          paddingLeft: "16px",
          paddingRight: "12px",
          boxSizing: "border-box",
          zIndex: 2, // Đảm bảo nội dung chính nằm trên lớp trắng nếu cần
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <Box
            sx={{
              width: "24px",
              height: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {selectedIcon}
          </Box>
          <Typography
            component="span"
            sx={{
              color: messageColor,
              fontSize: "14px",
              lineHeight: "1.2",
            }}
          >
            {message}
          </Typography>
        </Box>

        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            width: "24px",
            height: "24px",
            padding: 0,
          }}
        >
          <IoMdClose style={{ fontSize: "20px", color: messageColor }} />
        </IconButton>
      </Box>
    </Dialog>
  );
};

export default NotificationDialog;
