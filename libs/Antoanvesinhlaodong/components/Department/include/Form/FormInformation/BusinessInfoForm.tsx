import React from "react";
import HeaderDepartment from "@libs/components/Department/include/Header/HeaderDepartment";
import { Box, Grid, Paper, Typography, Divider } from "@mui/material";
import AttachedFile from "../../AttachedFile/AttachedFile";
import FooterDepartment from "../../FooterDepartment/FooterDepartment";

const BusinessInfoForm: React.FC = () => {
  return (
    <Paper
      sx={{
        width: "100%",
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          p: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          bgcolor: "var(--text-primary)",
          color: "white",
        }}
      >
        {/* Header */}
        <HeaderDepartment confirm={true} />
      </Box>

      {/* Thông tin hồ sơ */}
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Thông tin về hồ sơ
        </Typography>
        <Grid container spacing={2}>
          {/* Business Information Section */}
          <Grid size={6}>
            <Typography variant="body2" color="text.secondary">
              Mã số thuế :
            </Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="body1">210987802</Typography>
          </Grid>

          <Grid size={6}>
            <Typography variant="body2" color="text.secondary">
              Tên doanh nghiệp :
            </Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="body1">
              Công ty cổ phần công nghệ quốc tế VNA
            </Typography>
          </Grid>

          <Grid size={6}>
            <Typography variant="body2" color="text.secondary">
              Tên viết bằng tiếng nước ngoài :
            </Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="body1">VNA Group</Typography>
          </Grid>

          <Grid size={6}>
            <Typography variant="body2" color="text.secondary">
              Ngày cấp GPKD:
            </Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="body1"></Typography> {/* Empty in image */}
          </Grid>

          <Grid size={6}>
            <Typography variant="body2" color="text.secondary">
              Email :
            </Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="body1">nguyenvana@gmail.com</Typography>
          </Grid>

          <Grid size={6}>
            <Typography variant="body2" color="text.secondary">
              Loại hình kinh doanh:
            </Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="body1">Công ty TNHH</Typography>
          </Grid>

          <Grid size={6}>
            <Typography variant="body2" color="text.secondary">
              Ngành nghề kinh doanh :
            </Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="body1">
              4669 - Bán buôn chuyên doanh khác chưa được phân vào đâu
            </Typography>
          </Grid>

          <Grid size={6}>
            <Typography variant="body2" color="text.secondary">
              Địa chỉ đăng kí giấy phép kinh doanh :
            </Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="body1">
              Vạn phúc City , Phường Tân Định, Quận 1, Thành phố Hồ Chí Minh
            </Typography>
          </Grid>

          <Grid size={6}>
            <Typography variant="body2" color="text.secondary">
              Địa điểm kinh doanh :
            </Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="body1">
              Vạn phúc City , Phường Tân Định, Quận 1, Thành phố Hồ Chí Minh
            </Typography>
          </Grid>

          <Grid size={6}>
            <Typography variant="body2" color="text.secondary">
              Người đứng đầu doanh nghiệp
            </Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="body1">111111</Typography>
          </Grid>

          <Grid size={6}>
            <Typography variant="body2" color="text.secondary">
              SĐT người đứng đầu
            </Typography>
          </Grid>
          <Grid size={6}>
            <Typography variant="body1">0932768093</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        {/* File Information Section */}
        <AttachedFile />
      </Box>

      {/* Footer */}
      <FooterDepartment confirm={true} />
    </Paper>
  );
};

export default BusinessInfoForm;
