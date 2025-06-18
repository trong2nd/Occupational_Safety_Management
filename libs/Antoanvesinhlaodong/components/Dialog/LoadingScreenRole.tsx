"use client";

import { Box, CircularProgress, Typography } from "@mui/material";
const boxSx = {
  height: "md",
  width: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "16px",
  margin: "5px",
  marginBottom: "10px",
  maxWidth: "md",
  maxHeight: "md",
};
interface LoadingScreenProps {
  isLoading: boolean;
  children?: React.ReactNode;
}

export default function LoadingScreen({
  isLoading,
  children,
}: LoadingScreenProps) {
  if (isLoading) {
    return (
      <Box sx={boxSx}>
        <CircularProgress />
        <Typography align="center">Đang tải...</Typography>
      </Box>
    );
  }

  return <>{children}</>;
}
