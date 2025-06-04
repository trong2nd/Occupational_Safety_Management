// components/AddUserDialog.tsx
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  MenuItem,
  IconButton,
  InputAdornment,
  Avatar,
  Box,
  Typography,
  //   FormControl, // Added for consistency if needed with InputLabel + Select
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Close as CloseIcon,
  CloudUpload as CloudUploadIcon,
  //   CalendarToday as CalendarTodayIcon,
} from "@mui/icons-material";
import React, { useState } from "react";
import { hcmDistricts, hcmWards } from "@address/address";
import { DepartmentModel } from "@libs/shared/core/models/department/department.model";
import { RoleModel } from "@libs/shared/core/models/role/role.model";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

interface AddUserDialogProps {
  open: boolean;
  onClose: () => void;
}

const dialogTitleSx = {
  fontWeight: 600, // Adjusted from 700 to match common MUI styles
  fontSize: "20px", // Consistent with original request
  lineHeight: "24px",
  color: "#212B36",
  m: 0,
  p: 2, // Standard padding for DialogTitle
};

// const initialFormData = {
//   taiKhoan: "Vna25112020",
//   matKhau: "Abcd1@34",
//   hoTen: "Phan Thanh Tùng",
//   chucDanh: "Chuyên viên",
//   kieuNguoiDung: "", // Needs options
//   danhSachDoanhNghiep: "", // Added field, needs options
//   vaiTro: "employee", // Pre-filled as per image
//   ngaySinh: "1995-06-01", // Use YYYY-MM-DD for type="date"
//   gioiTinh: "", // Needs options
//   tinhThanhPho: "Thành phố Hồ Chí Minh",
//   quanHuyen: "Quận Bình Thạnh", // Pre-filled
//   phuongXa: "Phường 13", // Pre-filled
//   email: "",
//   diaChi: "",
// };

export default function AddUserDialog({ open, onClose }: AddUserDialogProps) {
  const [showPassword, setShowPassword] = useState(false);
  //   const [formData, setFormData] = useState(initialFormData);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null); // For avatar preview

  const [account, setAccount] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [title, setTitle] = useState<string>("");
  const [typeUser, setTypeUser] = useState<string>("");
  const [departments, setDepartments] = useState<DepartmentModel>();
  const [roles, setRoles] = useState<RoleModel>();
  const [dateOfBirth, setDateOfBirth] = useState<Date>(new Date());
  const [gender, setGender] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const [province, setProvince] = useState<string>("");
  const [district, setDistrict] = useState<string>("");
  const [ward, setWard] = useState<string>("");
  const [address, setAddress] = useState<string>("");

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
      if (!allowedTypes.includes(file.type)) {
        alert("Chỉ chấp nhận file *.jpeg, *.jpg, *.png.");
        return;
      }
      if (file.size > 300 * 1024) {
        // 300KB
        alert("Kích thước file tối đa là 300 KB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDialogClose = () => {
    onClose();
    // Optionally reset form and avatar on close
    // setFormData(initialFormData);
    // setAvatarPreview(null);
  };

  const handleSave = () => {
    // console.log("Form Data to Save:", formData);
    console.log("Avatar Preview:", avatarPreview);
    // Implement actual save logic here
    handleDialogClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleDialogClose}
      maxWidth={false} // Disable MUI's maxWidth to use custom dimensions
      PaperProps={{
        sx: {
          width: 1052,
          height: 636,
          maxHeight: "none", // Ensure height is not restricted by viewport
          borderRadius: "8px", // As per visual
        },
      }}
    >
      <DialogTitle sx={dialogTitleSx}>
        Thêm mới người dùng
        <IconButton
          aria-label="close"
          onClick={handleDialogClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers sx={{ display: "flex", p: 3, gap: 3 }}>
        {/* Avatar Section */}
        <Box
          sx={{
            width: 220,
            height: 361,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            flexShrink: 0,
            border: "1px solid #E5E7EB",
            borderRadius: "8px",
            gap: 1,
          }}
        >
          <Avatar
            src={avatarPreview || undefined} // Show preview or nothing
            sx={{ width: 150, height: 150, mb: 1, bgcolor: "grey.200" }}
          >
            {!avatarPreview && (
              <CloudUploadIcon sx={{ fontSize: 60, color: "grey.400" }} />
            )}
          </Avatar>
          <Button
            variant="outlined"
            component="label"
            startIcon={<CloudUploadIcon />}
            size="small"
            sx={{ textTransform: "none", mb: 1 }}
          >
            Upload Avatar
            <input
              hidden
              accept=".jpg,.jpeg,.png"
              type="file"
              onChange={handleAvatarChange}
            />
          </Button>
          <Typography variant="caption" color="textSecondary">
            *.jpeg, *.jpg, *.png. Tối đa 300 KB
          </Typography>
        </Box>

        {/* Form Inputs Section */}
        <Box
          sx={{
            flexGrow: 1,
            border: "1px solid #E5E7EB",
            borderRadius: "8px",
            overflow: "auto",
            gap: 5,
            p: 2,
          }}
        >
          <Grid container spacing={3}>
            <Grid size={6}>
              <TextField
                name="taiKhoan"
                label="Tài khoản"
                fullWidth
                required
                value={account}
                onChange={(e) => {
                  setAccount(e.target.value);
                }}
                size="small"
              />
            </Grid>
            <Grid size={6}>
              <TextField
                name="matKhau"
                label="Mật khẩu"
                type={showPassword ? "text" : "password"}
                fullWidth
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                size="small"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={togglePasswordVisibility} edge="end">
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid size={6}>
              <TextField
                name="hoTen"
                label="Họ và tên"
                fullWidth
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
                size="small"
              />
            </Grid>
            <Grid size={6}>
              <TextField
                name="chucDanh"
                label="Chức danh"
                size="small"
                fullWidth
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                }}
              />
            </Grid>
            <Grid size={6}>
              <TextField
                name="kieuNguoiDung"
                label="Kiểu người dùng"
                fullWidth
                select
                required
                value={typeUser}
                onChange={(e) => {
                  setTypeUser(e.target.value);
                }}
                size="small"
              >
                <MenuItem value="">
                  <em>Không chọn</em>
                </MenuItem>
                <MenuItem value="Manager">Quản trị viên</MenuItem>
                <MenuItem value="Bussiness">Doanh nghiệp</MenuItem>
              </TextField>
            </Grid>
            <Grid size={6}>
              <TextField // Added field
                name="danhSachDoanhNghiep"
                label="Danh sách doanh nghiệp"
                fullWidth
                select
                required
                // value={}
                // onChange={}
                size="small"
              >
                <MenuItem value="">
                  <em>Không chọn</em>
                </MenuItem>
                <MenuItem value="DN_A">Doanh nghiệp A</MenuItem>
                <MenuItem value="DN_B">Doanh nghiệp B</MenuItem>
              </TextField>
            </Grid>
            <Grid size={6}>
              <TextField
                name="vaiTro"
                label="Vai trò"
                fullWidth
                select
                required
                // value={formData.vaiTro}
                // onChange={handleChange}
                size="small"
              >
                <MenuItem value="employee">Employee</MenuItem>
                <MenuItem value="manager">Manager</MenuItem>
                <MenuItem value="supervisor">Supervisor</MenuItem>
              </TextField>
            </Grid>
            <Grid size={6}>
              {dateOfBirth && (
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    label="Ngày sinh"
                    value={dateOfBirth}
                    onChange={(newValue) => {
                      if (newValue) setDateOfBirth(newValue);
                    }}
                    maxDate={new Date()}
                    format="dd/MM/yyyy"
                    slotProps={{
                      textField: { fullWidth: true, size: "small" },
                    }}
                    //   disabled={isView}
                  />
                </LocalizationProvider>
              )}
            </Grid>
            <Grid size={6}>
              <TextField
                name="gioiTinh"
                label="Giới tính"
                fullWidth
                select
                value={gender}
                onChange={(e) => {
                  setGender(e.target.value);
                }}
                size="small"
              >
                <MenuItem value="">
                  <em>Không chọn</em>
                </MenuItem>
                <MenuItem value="Nam">Nam</MenuItem>
                <MenuItem value="Nữ">Nữ</MenuItem>
                <MenuItem value="Khác">Khác</MenuItem>
              </TextField>
            </Grid>
            <Grid size={6}>
              <TextField
                fullWidth
                select
                label="Tỉnh/Thành phố DKKD"
                value={province}
                onChange={(e) => {
                  setProvince(e.target.value);
                  setDistrict(""); // reset khi đổi tỉnh
                  setWard(""); // reset luôn phường
                }}
                required
                size="small"
              >
                <MenuItem value="">Chọn</MenuItem>
                <MenuItem value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</MenuItem>
              </TextField>
            </Grid>
            <Grid size={6}>
              <TextField
                fullWidth
                select
                label="Quận/huyện DKKD"
                value={district}
                onChange={(e) => {
                  setDistrict(e.target.value);
                  setWard(""); // reset phường khi đổi quận
                }}
                required
                // error={errors.district}
                disabled={province !== "TP. Hồ Chí Minh"}
                size="small"
              >
                <MenuItem value="">Chọn</MenuItem>
                {province === "TP. Hồ Chí Minh" &&
                  hcmDistricts.map((d) => (
                    <MenuItem key={d} value={d}>
                      {d}
                    </MenuItem>
                  ))}
              </TextField>
            </Grid>
            <Grid size={6}>
              <TextField
                fullWidth
                select
                label="Phường/xã DKKD"
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                required
                disabled={!district}
                // error={errors.ward}
                size="small"
              >
                <MenuItem value="">Chọn</MenuItem>
                {(hcmWards[district] || []).map((w) => (
                  <MenuItem key={w} value={w}>
                    {w}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={6}>
              {" "}
              {/* Adjusted to sm={6} to fit in one line with address if screen is wide enough or make address full width */}
              <TextField
                name="email"
                label="Email"
                type="email"
                fullWidth
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                size="small"
              />
            </Grid>
            <Grid size={6}>
              {" "}
              {/* Address next to email or full width */}
              <TextField
                name="diaChi"
                label="Địa chỉ"
                fullWidth
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                }}
                size="small"
                // multiline
                // rows={1} // Adjust if multiline
              />
            </Grid>
          </Grid>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button
          onClick={handleDialogClose}
          sx={{ textTransform: "none", color: "var(--color-primary)" }}
        >
          Hủy
        </Button>
        <Button
          variant="contained"
          onClick={handleSave}
          sx={{
            textTransform: "none",
            fontWeight: 500,
            px: 3,
            backgroundColor: "var(--color-primary)",
          }}
        >
          Lưu
        </Button>
      </DialogActions>
    </Dialog>
  );
}
