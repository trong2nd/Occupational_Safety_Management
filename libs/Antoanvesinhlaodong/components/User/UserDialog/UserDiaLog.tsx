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
  Autocomplete,
  Switch,
  //   FormControl, // Added for consistency if needed with InputLabel + Select
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  // Close as CloseIcon,
  CloudUpload as CloudUploadIcon,
  //   CalendarToday as CalendarTodayIcon,
} from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import { hcmDistricts, hcmWards } from "@address/address";
import { DepartmentModel } from "@libs/shared/core/models/department/department.model";
import { RoleModel } from "@libs/shared/core/models/role/role.model";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import RoleService from "@libs/Antoanvesinhlaodong/services/RoleService";
import { DepartmentService } from "@libs/Antoanvesinhlaodong/services/DepartmentService";
import { FileModel } from "@libs/shared/core/models/file/file.model";
import UserService from "@libs/Antoanvesinhlaodong/services/UserService";
import { CreateUserModel } from "@libs/shared/core/models/user/create-user.model";
import { UserType } from "@libs/shared/core/enums/user-type.enum";
import { Gender } from "@libs/shared/core/enums/gender.enum";
import AlertDialog from "@libs/components/Dialog/AlertDialog";
import { useRouter, useSearchParams } from "next/navigation";
import { UserModel } from "@libs/shared/core/models/user/user.model";
import { UpdateUserModel } from "@libs/shared/core/models/user/update-user.model";
import NotificationDialog, {
  FieldCase,
  FieldType,
} from "../../Dialog/NotificationDialog";
import CloseIcon from "@mui/icons-material/Close";
// import IconButton from "@mui/material/IconButton";

interface AddUserDialogProps {
  open: boolean;
  onClose: () => void;
  onCreateSuccess: (newUser: UserModel) => void;
}

const dialogTitleSx = {
  fontWeight: 600,
  fontSize: "20px",
  lineHeight: "24px",
  color: "#212B36",
  m: 0,
  p: 2,
};

export default function AddUserDialog({
  open,
  onClose,
  onCreateSuccess,
}: AddUserDialogProps) {
  const [showPassword, setShowPassword] = useState(false);

  const [avatarPreview, setAvatarPreview] = useState<string | null>(null); // For avatar preview

  const [id, setId] = useState<string>("");
  const [account, setAccount] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [title, setTitle] = useState<string>("");
  const [typeUser, setTypeUser] = useState<UserType | "">("");
  const [department, setDepartment] = useState<string>("");
  const [role, setRole] = useState<string>("");
  const [dateOfBirth, setDateOfBirth] = useState<Date>(new Date());
  const [gender, setGender] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [province, setProvince] = useState<string>("");
  const [district, setDistrict] = useState<string>("");
  const [ward, setWard] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [avatar, setAvatar] = useState<FileModel | null>(null);
  const [active, setActive] = useState<boolean>(false);

  const [departments, setDepartments] = useState<DepartmentModel[] | null>();
  const [roles, setRoles] = useState<RoleModel[]>();

  // Dialog avatar
  const [openDialog, setOpenDialog] = useState(false);
  const [messageError, setMessageError] = useState<string>("");

  const [openDialogSuccess, setOpenDialogSuccess] = useState<boolean>(false);
  const [type, setType] = useState<FieldType>("success");
  const [FieldCase, setCase] = useState<FieldCase>("Create_Success");
  const [message, setMessage] = useState<string>("");

  const notificationDialogProps = {
    open: openDialogSuccess,
    onClose: () => setOpenDialog(false),
    type: type,
    caseType: FieldCase,
    message: message,
  };

  const [errors, setErrors] = useState<{
    account?: string;
    password?: string;
    fullName?: string;
    title?: string;
    typeUser?: string;
    listDepartment?: string;
    role?: string;
    province?: string;
    district?: string;
    ward?: string;
    email?: string;
  }>({});

  const userImgDefault =
    "https://static.vecteezy.com/system/resources/previews/018/765/757/original/user-profile-icon-in-flat-style-member-avatar-illustration-on-isolated-background-human-permission-sign-business-concept-vector.jpg";

  const router = useRouter();

  const searchParams = useSearchParams();

  const isCreate = searchParams.get("add") !== null;
  const isEdit = searchParams.get("edit") !== null;

  const fetchRole_Department = async () => {
    try {
      const [roles, departments] = await Promise.all([
        RoleService.getAll(),
        DepartmentService.getAll(),
      ]);

      const filterDepartment = departments?.filter(
        (department) => department.active
      );

      setRoles(roles);
      setDepartments(filterDepartment);
    } catch (error) {
      console.error("Failed to fetch Role and Department ", error);
      setRoles([]);
      setDepartments([]);
    }
  };

  const fetchUser = async () => {
    try {
      const id = searchParams.get("id");

      if (id) {
        const user = await UserService.getById(id);
        // console.log(new Date(user.birthday));
        if (user) {
          setId(user.id);
          setAccount(user.account);
          setName(user.fullName);
          setTitle(user.jobTitle);
          setTypeUser(user.type as UserType);
          setDepartment(user.departmentId);
          const roleId =
            roles?.find((role) => role.id === user.roleId)?.id || "";
          setRole(roleId);
          const birthdayDate = new Date(user.birthday);
          if (!isNaN(birthdayDate.getTime())) {
            // console.log("Ngày sinh hợp lệ:", birthdayDate);
            setDateOfBirth(birthdayDate);
          } else {
            // console.error("Ngày sinh không hợp lệ:", user.birthday);
            setDateOfBirth(new Date()); // Giá trị mặc định khi dữ liệu không hợp lệ
          }
          setGender(user.gender);
          setEmail(user.email);
          setProvince(user.province);
          setDistrict(user.district);
          setWard(user.ward);
          setAddress(user.address);
          setAvatar(new FileModel("", user.avatar, "avatar"));
          setAvatarPreview(user.avatar);
          setActive(user?.active);
        }
      }
    } catch (error) {
      console.error("Failed to fetch user", error);
    }
  };
  useEffect(() => {
    fetchRole_Department();
    // const currentIsEdit = searchParams.get("edit") !== null;

    if (isEdit) {
      // console.log("edit");
      fetchUser();
    }
  }, [isEdit, open]);

  useEffect(() => {
    if (openDialogSuccess) {
      setTimeout(() => {
        setOpenDialogSuccess(false);
      }, 3000);
    }
  }, [openDialogSuccess]);

  useEffect(() => {
    if (open) {
      setAccount("");
      setPassword("Abcd1@34");
      setName("");
      setTitle("");
      setTypeUser("");
      setDepartment("");
      setRole("");
      setDateOfBirth(new Date());
      setGender("");
      setEmail("");
      setProvince("");
      setDistrict("");
      setWard("");
      setAddress("");
      setAvatar(null);
      setAvatarPreview(null); // Clear avatar preview as well
      setActive(true);
      setErrors({}); // Clear any previous errors
    }
  }, [open]);

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  useEffect(() => {
    if (!account) return;

    if (isCreate) {
      const delayDebounce = setTimeout(async () => {
        const isAccountExists = await UserService.checkAccount(account);

        const notice = isAccountExists ? "Tài khoản đã tồn tại" : "";

        setErrors((prev) => ({ ...prev, account: notice }));
      }, 500); // debounce 500ms

      return () => clearTimeout(delayDebounce);
    }
  }, [account]);

  useEffect(() => {
    if (!email) return;

    if (isCreate) {
      const delayDebounce = setTimeout(async () => {
        const isEmailExists = await UserService.checkEmail(email);

        const notice = isEmailExists ? "Email đã tồn tại" : "";

        setErrors((prev) => ({ ...prev, email: notice }));
      }, 500); // debounce 500ms

      return () => clearTimeout(delayDebounce);
    }
  }, [email]);

  const handleAvatarChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0]; // Lấy đối tượng File gốc

    if (file) {
      const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
      if (!allowedTypes.includes(file.type)) {
        setMessageError("Chỉ chấp nhận file *.jpeg, *.jpg, *.png.");
        setOpenDialog(true);
        return;
      }
      if (file.size > 300 * 1024) {
        // 300KB
        setMessageError("Chỉ chấp nhận file <= 300KB.");
        setOpenDialog(true);
        return;
      }

      const fileObjectURL = URL.createObjectURL(file);

      setAvatarPreview(fileObjectURL);

      try {
        // console.log("Uploading avatar...", file);
        const response = await DepartmentService.uploadFileUser(file);

        setAvatar(response as FileModel);

        console.log("Upload successful:", response);
      } catch (error) {
        console.error("Error uploading avatar:", error);
        setMessageError("Đã xảy ra lỗi khi tải ảnh lên.");
        setOpenDialog(true);
        setAvatarPreview(null);
      }
    }
  };

  const handleDialogClose = () => {
    router.push("/dashboard/users");

    setAccount("");
    setName("");
    setTitle("");
    setTypeUser("");
    setDepartment("");
    setRole("");
    setDateOfBirth(new Date());
    setGender("");
    setEmail("");
    setProvince("");
    setDistrict("");
    setWard("");
    setAddress("");
    setAvatar(null);
    setAvatarPreview(null);

    onClose();
  };

  const handleSave = async () => {
    const newErrors: {
      account?: string;
      password?: string;
      fullName?: string;
      title?: string;
      typeUser?: string;
      listDepartment?: string;
      role?: string;
      province?: string;
      district?: string;
      ward?: string;
      email?: string;
    } = {};

    if (!account.trim() && isCreate)
      newErrors.account = "Tài khoản không được trống";
    if (!password.trim() && isCreate)
      newErrors.password = "Mật khẩu không được trống";
    if (!name.trim()) newErrors.fullName = "Họ và trên không được trống";
    if (!title.trim()) newErrors.title = "Chức danh không được trống";
    if (!typeUser) newErrors.typeUser = "Kiểu người dùng không được trống";
    if (!department && typeUser === UserType.BUSINESS)
      newErrors.listDepartment = "Doanh nghiệp không được trống";
    if (!role.trim() && typeUser === UserType.ADMIN)
      newErrors.role = "Vai trò không được trống";
    if (!province.trim())
      newErrors.province = "Tỉnh/Thành pphố DKKD không được trống";
    if (!district.trim())
      newErrors.district = "Quận/huyện DKKD không được trống";
    if (!ward.trim()) newErrors.ward = "Phường/xã DKKD không được trống";
    if (!email.trim()) newErrors.email = "Email không được trống";

    const isAccountExists = await UserService.checkAccount(account);

    if (isAccountExists && isCreate) newErrors.account = "Tài khoản đã tồn tại";

    const isEmailExists = await UserService.checkEmail(email);

    if (isEmailExists && isCreate) newErrors.email = "Email đã tồn tại";

    if (password.trim().length < 8 && isCreate)
      newErrors.password = "Mật khẩu phải ít nhất 8 ký tự";

    console.log(newErrors);

    if (Object.keys(newErrors).length > 0) {
      console.log(newErrors.account);
      setErrors((prev) => ({ ...prev, ...newErrors }));
      return;
    }

    if (isCreate) {
      const user = new CreateUserModel(
        account,
        password,
        name,
        title,
        typeUser as UserType,
        gender as Gender,
        new Date(dateOfBirth),
        (avatar?.url as string) || userImgDefault,
        email,
        province,
        district,
        ward,
        address,
        department,
        role
      );

      try {
        const response = await UserService.create(user);

        console.log(response);
        if (response) {
          onCreateSuccess(response as UserModel);

          handleDialogClose();

          setCase("Create_Success");
          setType("success");
          setMessage("Thêm người dùng thành công");
        }
      } catch (error) {
        console.error("Failed to create user:", error);
        handleDialogClose();

        setCase("Fail");
        setType("error");
        setMessage("Thêm người dùng không thành công");
      } finally {
        setOpenDialogSuccess(true);
      }
    }

    if (!isCreate) {
      const user = new UpdateUserModel(
        name,
        title,
        new Date(dateOfBirth),
        (avatar?.url as string) || userImgDefault,
        province,
        district,
        ward,
        address
      );

      try {
        const response = await UserService.update(id, user);

        console.log(response);
        if (response) {
          onCreateSuccess(response as UserModel);

          handleDialogClose();

          setCase("Update_Success");
          setType("success");
          setMessage("Chỉnh người dùng thành công");
        }
      } catch (error) {
        console.error("Failed to update user:", error);
        handleDialogClose();

        setCase("Fail");
        setType("error");
        setMessage("Chỉnh người dùng không thành công");
      } finally {
        setOpenDialogSuccess(true);
      }
    }
  };

  const handleStatus = async (id: string) => {
    setActive(!active);

    await UserService.active(id);
  };

  return (
    <>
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
          {isEdit ? "Chỉnh sửa người dùng" : "Thêm mới người dùng"}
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
            {/* <CloseIcon /> */}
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
              position: "relative", // cần để định vị nút X
            }}
          >
            <Box sx={{ position: "relative", width: 150, height: 150 }}>
              <Avatar
                src={avatarPreview || ""}
                sx={{
                  width: 150,
                  height: 150,
                  mb: 1,
                  bgcolor: "grey.200",
                }}
              >
                {!avatarPreview && (
                  <CloudUploadIcon sx={{ fontSize: 60, color: "grey.400" }} />
                )}
              </Avatar>

              {/* Nút X */}
              {avatarPreview && (
                <IconButton
                  size="small"
                  onClick={() => {
                    setAvatarPreview("");
                    setAvatar(null);
                  }}
                  sx={{
                    position: "absolute",
                    top: 4,
                    right: 4,
                    bgcolor: "rgba(255,255,255,0.8)",
                    "&:hover": { bgcolor: "rgba(255,255,255,1)" },
                  }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              )}
            </Box>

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

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography
                sx={{
                  color: "#212B36",
                  fontWeight: "bold",
                  fontSize: "14px",
                  lineHeight: "22px",
                }}
              >
                Active
              </Typography>
              <Switch
                checked={active || false}
                onChange={() => {
                  handleStatus(searchParams.get("id") as string);
                }}
              />
            </Box>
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
                  label="Tài khoản"
                  fullWidth
                  required
                  value={account}
                  onChange={(e) => {
                    setAccount(e.target.value);
                  }}
                  error={Boolean(errors.account)}
                  helperText={errors.account}
                  size="small"
                  FormHelperTextProps={{ sx: { marginBottom: -3 } }}
                  autoComplete="off"
                  disabled={isEdit}
                />
              </Grid>
              <Grid size={6}>
                {isCreate && (
                  <TextField
                    label="Mật khẩu"
                    type={showPassword ? "text" : "password"}
                    fullWidth
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                    }}
                    autoComplete="off"
                    error={Boolean(errors.password)}
                    helperText={errors.password}
                    FormHelperTextProps={{ sx: { marginBottom: -3 } }}
                    size="small"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={togglePasswordVisibility}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                )}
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
                  error={Boolean(errors.fullName)}
                  helperText={errors.fullName}
                  FormHelperTextProps={{ sx: { marginBottom: -3 } }}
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
                  error={Boolean(errors.title)}
                  helperText={errors.title}
                  FormHelperTextProps={{ sx: { marginBottom: -3 } }}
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
                    setTypeUser(e.target.value as UserType);
                  }}
                  error={Boolean(errors.typeUser)}
                  helperText={errors.typeUser}
                  size="small"
                  FormHelperTextProps={{ sx: { marginBottom: -3 } }}
                  disabled={isEdit}
                >
                  <MenuItem value="">
                    <em>Không chọn</em>
                  </MenuItem>

                  {Object.entries(UserType).map(([key, value]) => (
                    <MenuItem key={key} value={value}>
                      {value}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid size={6}>
                <Autocomplete
                  options={departments || []}
                  getOptionLabel={(option) => option?.name || ""}
                  value={
                    departments?.find((dp) => dp.id === department) || null
                  }
                  onChange={(event, newValue) => {
                    if (newValue) {
                      setDepartment(newValue.id);
                      setEmail(newValue.detail?.email || "");
                    } else {
                      setDepartment("");
                      setEmail("");
                    }
                  }}
                  disabled={isEdit || typeUser !== UserType.BUSINESS}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      name="danhSachDoanhNghiep"
                      label="Danh sách doanh nghiệp"
                      required
                      size="small"
                      error={Boolean(errors.listDepartment)}
                      helperText={errors.listDepartment}
                      FormHelperTextProps={{ sx: { marginBottom: -3 } }}
                    />
                  )}
                  isOptionEqualToValue={(option, value) =>
                    option.id === value.id
                  }
                />
              </Grid>
              <Grid size={6}>
                <Autocomplete
                  options={roles || []}
                  getOptionLabel={(option) => option?.name || ""}
                  value={roles?.find((r) => r.id === role) || null}
                  onChange={(event, newValue) => {
                    if (newValue) {
                      setRole(newValue.id);
                    } else {
                      setRole("");
                    }
                  }}
                  disabled={isEdit || typeUser !== UserType.ADMIN}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      name="vaiTro"
                      label="Vai trò"
                      required
                      size="small"
                      error={Boolean(errors.role)}
                      helperText={errors.role}
                      FormHelperTextProps={{ sx: { marginBottom: -3 } }}
                    />
                  )}
                  isOptionEqualToValue={(option, value) =>
                    option.id === value.id
                  }
                />
              </Grid>
              <Grid size={6}>
                {dateOfBirth && (
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    {dateOfBirth && (
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          label="Ngày sinh"
                          value={dateOfBirth}
                          onChange={(newValue) => {
                            if (newValue) setDateOfBirth(newValue as Date);
                          }}
                          maxDate={isEdit ? undefined : new Date()}
                          format="dd/MM/yyyy"
                          slotProps={{
                            textField: { fullWidth: true, size: "small" },
                          }}
                        />
                      </LocalizationProvider>
                    )}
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
                  FormHelperTextProps={{ sx: { marginBottom: -3 } }}
                  disabled={isEdit}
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
                  error={Boolean(errors.province)}
                  helperText={errors.province}
                  required
                  size="small"
                  FormHelperTextProps={{ sx: { marginBottom: -3 } }}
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
                  error={Boolean(errors.district)}
                  helperText={errors.district}
                  required
                  // error={errors.district}
                  disabled={province !== "TP. Hồ Chí Minh"}
                  size="small"
                  FormHelperTextProps={{ sx: { marginBottom: -3 } }}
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
                  error={Boolean(errors.district)}
                  helperText={errors.district}
                  size="small"
                  FormHelperTextProps={{ sx: { marginBottom: -3 } }}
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
                  error={Boolean(errors.email)}
                  helperText={errors.email}
                  FormHelperTextProps={{ sx: { marginBottom: -3 } }}
                  disabled={isEdit}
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
                  FormHelperTextProps={{ sx: { marginBottom: -3 } }}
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
        <AlertDialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          message={messageError}
        />
      </Dialog>

      <NotificationDialog {...notificationDialogProps} />
    </>
  );
}
