import { Box, Skeleton } from "@mui/material";

const LoadingContent = () => (
  <Box sx={{ padding: "20px" }}>
    {/* Placeholder cho các TextField */}
    <Box sx={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Skeleton variant="rectangular" width="100%" height={56} />
      <Skeleton variant="rectangular" width="100%" height={56} />
    </Box>
    {/* Placeholder cho bảng dữ liệu */}
    <Box sx={{ marginTop: "20px" }}>
      <Skeleton variant="rectangular" width="100%" height={350} />
    </Box>
  </Box>
);

export default LoadingContent;
