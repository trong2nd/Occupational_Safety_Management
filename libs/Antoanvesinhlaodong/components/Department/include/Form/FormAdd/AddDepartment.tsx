import React from "react";
import {
  Box,
  TextField,
  MenuItem,
  Typography,
  Paper,
  InputAdornment,
} from "@mui/material";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { Grid } from "@mui/material";

import AttachedFile from "../../AttachedFile/AttachedFile";
import HeaderDepartment from "../../Header/HeaderDepartment";
import FooterDepartment from "../../FooterDepartment/FooterDepartment";

const BusinessFormAdd = () => {
  // const [confirm, setConfirm] = useState(false);
  return (
    <Paper
      sx={{
        p: 3,
        border: "1px solid #cce4ff",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Stepper Content (1 - Divider - 2) - This will be visually centered */}
      <HeaderDepartment confirm={false} />

      {/* Main content area that should scroll if needed */}
      <Box
        sx={{
          flexGrow: 1,
          overflowY: "auto",
          pr: 1, // Add right padding to account for scrollbar width if needed
          "&::-webkit-scrollbar": {
            // Custom scrollbar for Webkit browsers
            width: "8px",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#bdbdbd",
            borderRadius: "4px",
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "#f1f1f1",
          },
        }}
      >
        {/* Thêm mới doanh nghiệp */}
        <Box
          sx={{
            backgroundColor: "#ffffff",
            border: "1px solid #ffffff",
            boxShadow:
              "0px 4px 8px rgba(0, 0, 0, 0.1), 4px 0px 8px rgba(0, 0, 0, 0.1), -4px 0px 8px rgba(0, 0, 0, 0.1)",
            borderRadius: "8px",
            p: 2,
            mb: 2,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              mb: 2,
              fontWeight: "bold",
              lineHeight: "28px",
              color: "#000000",
              fontSize: "18px",
            }}
          >
            Thêm mới doanh nghiệp
          </Typography>

          <Grid container spacing={3} sx={{ mb: 2 }}>
            {/* Row 1 */}
            <Grid size={4}>
              <TextField
                fullWidth
                label="Tên doanh nghiệp"
                defaultValue="Công ty cổ phần công nghệ quốc tế VNA"
                required
              />
            </Grid>

            <Grid size={4}>
              <TextField
                fullWidth
                label="Mã số thuế *"
                defaultValue="91000088292"
              />
            </Grid>

            <Grid size={4}>
              <TextField
                fullWidth
                label="Ngành nghề kinh doanh chính"
                defaultValue="4669 - Bán buôn chuyên doanh khác..."
              />
            </Grid>

            {/* Row 2 */}
            <Grid size={4}>
              <TextField
                fullWidth
                label="Ngày cấp GPKD"
                defaultValue="01/07/2020"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <CalendarTodayIcon fontSize="small" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            <Grid size={4}>
              <TextField
                fullWidth
                label="Loại hình kinh doanh *"
                select
                defaultValue="Công ty TNHH 1 thành viên"
              >
                <MenuItem value="Công ty TNHH 1 thành viên">
                  Công ty TNHH 1 thành viên
                </MenuItem>
              </TextField>
            </Grid>

            <Grid size={4}>
              <TextField
                fullWidth
                label="Tỉnh/Thành phố DKD"
                defaultValue="Thành phố Hồ Chí Minh"
              />
            </Grid>

            {/* Row 3 */}
            <Grid size={4}>
              <TextField
                fullWidth
                label="Quận/huyện DKD *"
                defaultValue="Thành phố Thủ Đức"
              />
            </Grid>
            <Grid size={4}>
              <TextField
                fullWidth
                label="Phường/xã DKKD *"
                defaultValue="Phường Hiệp Bình Phước"
              />
            </Grid>

            <Grid size={4}>
              <TextField
                fullWidth
                label="Địa chỉ"
                defaultValue="162 đường số 2, khu đô thị Vạn Phúc"
              />
            </Grid>
          </Grid>
        </Box>

        {/* Thống tin liên hệ */}
        <Box
          sx={{
            backgroundColor: "#ffffff",
            border: "1px solid #ffffff",
            boxShadow:
              "0px 4px 8px rgba(0, 0, 0, 0.1), 4px 0px 8px rgba(0, 0, 0, 0.1), -4px 0px 8px rgba(0, 0, 0, 0.1)",
            borderRadius: "8px",
            p: 2,
            mb: 2,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              mb: 2,
              fontWeight: "bold",
              lineHeight: "28px",
              color: "#000000",
              fontSize: "18px",
            }}
          >
            Thông tin liên hệ
          </Typography>
          <Grid container spacing={2}>
            <Grid size={4}>
              <TextField fullWidth label="Tên viết bằng tiếng nước ngoài" />
            </Grid>

            <Grid size={4}>
              <TextField fullWidth label="Email *" />
            </Grid>

            <Grid size={4}>
              <TextField fullWidth label="Số điện thoại cơ quan" />
            </Grid>

            <Grid size={4}>
              <TextField fullWidth label="Tỉnh/TP hoạt động KD" select>
                <MenuItem>Chọn</MenuItem>
              </TextField>
            </Grid>

            <Grid size={4}>
              <TextField fullWidth label="Quận/huyện hoạt động KD" select>
                <MenuItem>Chọn</MenuItem>
              </TextField>
            </Grid>

            <Grid size={4}>
              <TextField fullWidth label="Phường/xã hoạt động kinh doanh" />
            </Grid>

            <Grid size={4}>
              <TextField fullWidth label="Địa điểm kinh doanh" />
            </Grid>

            <Grid size={4}>
              <TextField fullWidth label="Người đứng đầu doanh nghiệp" />
            </Grid>

            <Grid size={4}>
              <TextField fullWidth label="SĐT liên hệ người đứng đầu" />
            </Grid>
          </Grid>

          {/* File đinh kem */}
          <Box sx={{ mt: 2 }}>
            <Typography
              variant="h6"
              sx={{
                mb: 1,
                fontWeight: "bold",
                fontSize: "18px",
                lineHeight: "28px",
              }}
            >
              File đính kèm
            </Typography>

            <AttachedFile />
          </Box>
        </Box>
      </Box>

      {/* Footer buttons, fixed at the bottom */}
      <FooterDepartment confirm={false} />
    </Paper>
  );
};

export default BusinessFormAdd;
