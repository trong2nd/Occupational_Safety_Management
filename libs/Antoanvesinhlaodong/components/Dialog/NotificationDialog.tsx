"use client";

import React, { JSX } from "react";
import { Dialog, Box, Typography, IconButton } from "@mui/material";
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
  | "Update_Success";

// Map từ case → className width
const widthMap: Record<FieldCase, string> = {
  Miss_Username_Password: "w-[680px]",
  Incorect_Username_Password: "w-[540px]",
  SendEmailSuccess: "w-[629px]",
  NotExistEmailInSystem: "w-[624px]",
  FormatEmail: "w-[621px]",
  Successful_declaration: "w-[500px]",
  Update_Success: "w-[500px]",
};

const colorTextMap: Record<FieldCase, string> = {
  Miss_Username_Password: "var(--color-fail-text)",
  Incorect_Username_Password: "var(--color-fail-text)",
  SendEmailSuccess: "var(--color-success-text)",
  NotExistEmailInSystem: "var(--color-fail-text)",
  FormatEmail: "var(--color-fail-text)",
  Successful_declaration: "var(--color-success-text)",
  Update_Success: "var(--color-success-text)",
};

export type FieldType = "error" | "success";

// Map icon theo từng loại Field
// Assuming Tailwind classes used here are globally available and affect the icons.
// If not, you might need to use sx prop for styling icons within MUI.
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
  // Convert Tailwind width "w-[680px]" to CSS value "680px"
  const paperWidth = widthMap[caseType].slice(3, -1);
  const messageColor = colorTextMap[caseType];
  const selectedIcon = iconMap[type];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: paperWidth,
          backgroundColor: paperBackgroundColor,
          borderRadius: "8px", // from original rounded-[8px]
          boxShadow: `0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)`, // Tailwind shadow-2xl approximation
          overflow: "hidden", // Important for custom content in Dialog
          // Dialog is centered by default.
          // The original absolute positioning for toast is not applied here.
        },
      }}
      // Optional: to make it behave more like a toast (non-modal, no backdrop)
      // hideBackdrop // uncomment if you don't want a backdrop
      // disableEnforceFocus // uncomment if needed
    >
      {/*
        Using Box instead of DialogContent for precise control over padding and layout
        to match the original Field's 50px height and specific internal spacing.
      */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "50px", // from original h-[50px]
          paddingLeft: "16px", // from original pl-[16px]
          paddingRight: "12px", // from original pr-[12px]
          boxSizing: "border-box",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "8px" /* spacing between icon and text */,
          }}
        >
          <Box
            sx={{
              width: "24px", // original icon wrapper size
              height: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {selectedIcon}
          </Box>
          <Typography
            component="span" // Render as a span
            sx={{
              color: messageColor,
              fontSize: "14px", // Adjust as needed, original was an unstyled span
              lineHeight: "1.2", // Ensure text fits well within 50px height
            }}
          >
            {message}
          </Typography>
        </Box>

        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            width: "24px", // original button size
            height: "24px",
            padding: 0, // Remove default IconButton padding to fit custom icon size
          }}
        >
          <IoMdClose style={{ fontSize: "20px", color: messageColor }} />
        </IconButton>
      </Box>
    </Dialog>
  );
};

export default NotificationDialog;

// Example of how your CSS variables might be defined in a global CSS file:
/*
:root {
  --color-fail-text: #D32F2F;
  --color-fail-icon: #D32F2F;
  --color-fail-bg: #FFEBEE;
  --color-success-text: #388E3C;
  --color-success-icon: #4CAF50;
  --color-success-bg: #E8F5E9;
}
*/

// Cách sử dụng
// import React, { useState } from "react";
// import NotificationDialog, { FieldCase, FieldType } from "./NotificationDialog"; // Adjust path
// import Button from "@mui/material/Button";

// function MyPage() {
//   const [dialogOpen, setDialogOpen] = useState(false);
//   const [dialogConfig, setDialogConfig] = useState({
//     type: "success" as FieldType,
//     caseType: "SendEmailSuccess" as FieldCase,
//     message: "This is a success message!",
//   });

//   const handleOpenSuccessDialog = () => {
//     setDialogConfig({
//       type: "success",
//       caseType: "SendEmailSuccess", // Make sure this caseType exists in your maps
//       message: "Email sent successfully!",
//     });
//     setDialogOpen(true);
//   };

//   const handleOpenErrorDialog = () => {
//     setDialogConfig({
//       type: "error",
//       caseType: "Incorect_Username_Password", // Make sure this caseType exists
//       message: "Incorrect username or password.",
//     });
//     setDialogOpen(true);
//   };

//   const handleCloseDialog = () => {
//     setDialogOpen(false);
//   };

//   return (
//     <div>
//       <Button
//         variant="contained"
//         onClick={handleOpenSuccessDialog}
//         sx={{ margin: 1 }}
//       >
//         Show Success Dialog
//       </Button>
//       <Button
//         variant="contained"
//         color="error"
//         onClick={handleOpenErrorDialog}
//         sx={{ margin: 1 }}
//       >
//         Show Error Dialog
//       </Button>

//       <NotificationDialog
//         open={dialogOpen}
//         onClose={handleCloseDialog}
//         type={dialogConfig.type}
//         caseType={dialogConfig.caseType}
//         message={dialogConfig.message}
//       />
//     </div>
//   );
// }

// export default MyPage;
