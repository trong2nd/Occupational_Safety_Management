"use client";

import { Box, CircularProgress, Typography } from "@mui/material";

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
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        minHeight="100vh"
      >
        <CircularProgress />
        <Typography mt={2}>Đang tải...</Typography>
      </Box>
    );
  }

  return <>{children}</>;
}
