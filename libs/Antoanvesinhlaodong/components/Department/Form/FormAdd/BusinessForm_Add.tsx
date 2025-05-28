import React from "react";
import {
  Box,
  TextField,
  MenuItem,
  Typography,
  // Paper,
  // InputAdornment,
} from "@mui/material";
import { Grid } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

// import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

import AttachedFile from "@libs/Antoanvesinhlaodong/components/Department/AttachedFile/AttachedFile";

import { BusinessType } from "@libs/shared/core/enums/business-type,enum";
import { hcmDistricts, hcmWards } from "@address/address";
import { FileModel } from "@libs/shared/core/models/file/file.model";
import { useEffect, useState, useCallback } from "react";
import debounce from "lodash/debounce";
import { DepartmentService } from "@libs/Antoanvesinhlaodong/services/DepartmentService";
import { useSearchParams } from "next/navigation";

interface BusinessForm_AddProps {
  setStep: React.Dispatch<
    React.SetStateAction<"manage" | "container" | "confirm" | "edit">
  >;
  // Thêm các prop state và setter
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
  taxForm: string;
  setTaxForm: React.Dispatch<React.SetStateAction<string>>;
  businessMain: string;
  setBusinessMain: React.Dispatch<React.SetStateAction<string>>;
  licenseDate: Date;
  setLicenseDate: React.Dispatch<React.SetStateAction<Date>>;
  businessType: BusinessType;
  setBusinessType: React.Dispatch<React.SetStateAction<BusinessType>>;
  province: string;
  setProvince: React.Dispatch<React.SetStateAction<string>>;
  district: string;
  setDistrict: React.Dispatch<React.SetStateAction<string>>;
  ward: string;
  setWard: React.Dispatch<React.SetStateAction<string>>;
  address: string;
  setAddress: React.Dispatch<React.SetStateAction<string>>;
  foreignName: string;
  setForeignName: React.Dispatch<React.SetStateAction<string>>;
  email: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  phone: string;
  setPhone: React.Dispatch<React.SetStateAction<string>>;
  businessProvince: string;
  setBusinessProvince: React.Dispatch<React.SetStateAction<string>>;
  businessDistrict: string;
  setBusinessDistrict: React.Dispatch<React.SetStateAction<string>>;
  businessWard: string;
  setBusinessWard: React.Dispatch<React.SetStateAction<string>>;
  businessAddress: string;
  setBusinessAddress: React.Dispatch<React.SetStateAction<string>>;
  leaderName: string;
  setLeaderName: React.Dispatch<React.SetStateAction<string>>;
  leaderPhone: string;
  setLeaderPhone: React.Dispatch<React.SetStateAction<string>>;
  onValidateRequest?: (validateFn: () => boolean) => void;
  attachedFiles: FileModel[];
  setAttachedFiles: React.Dispatch<React.SetStateAction<FileModel[]>>;
  errors: { [key: string]: boolean };
}

const BusinessForm_Add: React.FC<BusinessForm_AddProps> = ({
  name,
  setName,
  taxForm,
  setTaxForm,
  businessMain,
  setBusinessMain,
  licenseDate,
  setLicenseDate,
  businessType,
  setBusinessType,
  province,
  setProvince,
  district,
  setDistrict,
  ward,
  setWard,
  address,
  setAddress,
  foreignName,
  setForeignName,
  email,
  setEmail,
  phone,
  setPhone,
  businessProvince,
  setBusinessProvince,
  businessDistrict,
  setBusinessDistrict,
  businessWard,
  setBusinessWard,
  businessAddress,
  setBusinessAddress,
  leaderName,
  setLeaderName,
  leaderPhone,
  setLeaderPhone,
  // setStep,
  attachedFiles,
  setAttachedFiles,
  errors,
}) => {
  const searchParams = useSearchParams();
  const pageType = searchParams.get("view"); // kiểm tra xem "view" có trong URL không
  const isView = pageType !== null;
  console.log(isView);

  // const isCreate = pageType?.page === "add";
  // const isEdit = pageType?.page === "edit";

  console.log(pageType);
  console.log("add page");

  const boxMainSx = {
    flexGrow: 1,
    overflowY: "auto",
    pr: 1,
    "&::-webkit-scrollbar": {
      width: "8px",
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "#bdbdbd",
      borderRadius: "4px",
    },
    "&::-webkit-scrollbar-track": {
      backgroundColor: "#f1f1f1",
    },
  };

  const boxBusSx = {
    backgroundColor: "#ffffff",
    border: "1px solid #ffffff",
    boxShadow:
      "0px 4px 8px rgba(0, 0, 0, 0.1), 4px 0px 8px rgba(0, 0, 0, 0.1), -4px 0px 8px rgba(0, 0, 0, 0.1)",
    borderRadius: "8px",
    p: 2,
    mb: 2,
  };

  const typograpgyAddBussinessSx = {
    mb: 2,
    fontWeight: "bold",
    lineHeight: "28px",
    color: "#000000",
    fontSize: "18px",
  };

  const boxInfoSx = {
    backgroundColor: "#ffffff",
    border: "1px solid #ffffff",
    boxShadow:
      "0px 4px 8px rgba(0, 0, 0, 0.1), 4px 0px 8px rgba(0, 0, 0, 0.1), -4px 0px 8px rgba(0, 0, 0, 0.1)",
    borderRadius: "8px",
    p: 2,
    mb: 2,
  };
  const typographyInfoSx = {
    mb: 2,
    fontWeight: "bold",
    lineHeight: "28px",
    color: "#000000",
    fontSize: "18px",
  };

  const typographyAttachedFileSx = {
    mb: 1,
    fontWeight: "bold",
    fontSize: "18px",
    lineHeight: "28px",
  };

  const [errorsTax, setErrorsTax] = useState({ taxForm: false });
  const [errorsEmail, setErrorsEmail] = useState({ email: false });
  const isChecktax = async (taxForm: string) => {
    const res = await DepartmentService.checkTaxCode(taxForm);

    // trả vè true nếu trùng
    setErrorsTax({ taxForm: res });
  };

  const isCheckEmail = async (email: string) => {
    const res = await DepartmentService.checkEmail(email);
    return res;
  };

  const debouncedCheck = useCallback(debounce(isChecktax, 500), []);

  useEffect(() => {
    debouncedCheck(taxForm);
    const delayDebounce = setTimeout(async () => {
      if (email) {
        const exists = await isCheckEmail(email);

        setErrorsEmail({ email: exists });
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [taxForm, email]);

  return (
    <Box sx={boxMainSx}>
      <Box sx={boxBusSx}>
        <Typography variant="h6" sx={typograpgyAddBussinessSx}>
          Thêm mới doanh nghiệp
        </Typography>

        <Grid container spacing={3} sx={{ mb: 2 }}>
          <Grid size={4}>
            <TextField
              fullWidth
              label="Tên doanh nghiệp"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              error={errors.name}
              disabled={isView}
            />
          </Grid>

          <Grid size={4}>
            <TextField
              fullWidth
              label="Mã số thuế "
              value={taxForm}
              onChange={(e) => setTaxForm(e.target.value)}
              required
              error={errors.taxForm || errorsTax.taxForm}
              helperText={
                errors.taxForm
                  ? "Nhập mã số thuế có thể bị trùng hoặc thiếu"
                  : errorsTax.taxForm
                  ? "Mã số thuế đã tồn tại trong hệ thống"
                  : null
              }
              disabled={isView}
            />
          </Grid>

          <Grid size={4}>
            <TextField
              fullWidth
              label="Loại hình kinh doanh "
              select
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value as BusinessType)}
              required
              disabled={isView}
            >
              {Object.entries(BusinessType).map(([key, value]) => (
                <MenuItem key={key} value={value}>
                  {value}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={4}>
            <TextField
              fullWidth
              label="Ngành nghề kinh doanh chính"
              value={businessMain}
              onChange={(e) => setBusinessMain(e.target.value)}
              required
              error={errors.businessMain}
              disabled={isView}
            />
          </Grid>

          <Grid size={4}>
            {licenseDate && (
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Ngày cấp GPKD"
                  value={licenseDate}
                  onChange={(newValue) => {
                    if (newValue) setLicenseDate(newValue);
                  }}
                  maxDate={new Date()}
                  format="dd/MM/yyyy"
                  slotProps={{
                    textField: { fullWidth: true },
                  }}
                  disabled={isView}
                />
              </LocalizationProvider>
            )}
          </Grid>

          {/* <Grid container spacing={2}> */}
          {/* Tỉnh/Thành phố */}
          <Grid size={4}>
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
              error={errors.province}
              disabled={isView}
            >
              <MenuItem value="">Chọn</MenuItem>
              <MenuItem value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</MenuItem>
            </TextField>
          </Grid>

          {/* Quận/Huyện */}
          <Grid size={4}>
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
              error={errors.district}
              disabled={province !== "TP. Hồ Chí Minh" || isView}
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

          {/* Phường/Xã */}
          <Grid size={4}>
            <TextField
              fullWidth
              select
              label="Phường/xã DKKD"
              value={ward}
              onChange={(e) => setWard(e.target.value)}
              required
              disabled={!district || isView}
              error={errors.ward}
            >
              <MenuItem value="">Chọn</MenuItem>
              {(hcmWards[district] || []).map((w) => (
                <MenuItem key={w} value={w}>
                  {w}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          {/* </Grid> */}

          <Grid size={4}>
            <TextField
              fullWidth
              label="Địa chỉ"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              disabled={isView}
            />
          </Grid>
        </Grid>
      </Box>

      <Box sx={boxInfoSx}>
        <Typography variant="h6" sx={typographyInfoSx}>
          Thông tin liên hệ
        </Typography>
        <Grid container spacing={2}>
          <Grid size={4}>
            <TextField
              fullWidth
              label="Tên viết bằng tiếng nước ngoài"
              value={foreignName}
              onChange={(e) => setForeignName(e.target.value)}
              disabled={isView}
            />
          </Grid>

          <Grid size={4}>
            <TextField
              fullWidth
              required
              label="Email "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email || errorsEmail.email}
              helperText={
                errors.email
                  ? "Email không hợp lệ hoặc trùng"
                  : errorsEmail.email
                  ? "Email đã có trong hệ thống"
                  : null
              }
              disabled={isView}
            />
          </Grid>

          <Grid size={4}>
            <TextField
              fullWidth
              label="Số điện thoại cơ quan"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              error={errors.phone}
              disabled={isView}
            />
          </Grid>

          <Grid size={4}>
            <TextField
              fullWidth
              label="Tỉnh/TP hoạt động KD"
              select
              value={businessProvince}
              onChange={(e) => {
                setBusinessProvince(e.target.value);
                setBusinessDistrict(""); // Reset khi đổi tỉnh
              }}
              disabled={isView}
            >
              <MenuItem value="">Chọn</MenuItem>
              <MenuItem value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</MenuItem>
              {/* Thêm các tỉnh khác nếu cần */}
            </TextField>
          </Grid>

          <Grid size={4}>
            <TextField
              fullWidth
              label="Quận/huyện hoạt động KD"
              select
              value={businessDistrict}
              onChange={(e) => setBusinessDistrict(e.target.value)}
              disabled={businessProvince !== "TP. Hồ Chí Minh" || isView}
            >
              <MenuItem value="">Chọn</MenuItem>
              {businessProvince === "TP. Hồ Chí Minh" &&
                hcmDistricts.map((district) => (
                  <MenuItem key={district} value={district}>
                    {district}
                  </MenuItem>
                ))}
            </TextField>
          </Grid>

          <Grid size={4}>
            <TextField
              fullWidth
              label="Phường/xã hoạt động kinh doanh"
              value={businessWard}
              select
              onChange={(e) => setBusinessWard(e.target.value)}
              disabled={!businessDistrict || isView}
            >
              <MenuItem value="">Chọn</MenuItem>
              {(hcmWards[businessDistrict] || []).map((ward) => (
                <MenuItem key={ward} value={ward}>
                  {ward}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={4}>
            <TextField
              fullWidth
              label="Địa điểm kinh doanh"
              value={businessAddress}
              onChange={(e) => setBusinessAddress(e.target.value)}
              disabled={isView}
            />
          </Grid>

          <Grid size={4}>
            <TextField
              fullWidth
              label="Người đứng đầu doanh nghiệp"
              value={leaderName}
              onChange={(e) => setLeaderName(e.target.value)}
            />
          </Grid>

          <Grid size={4}>
            <TextField
              fullWidth
              label="SĐT liên hệ người đứng đầu"
              value={leaderPhone}
              onChange={(e) => setLeaderPhone(e.target.value)}
              disabled={isView}
            />
          </Grid>
        </Grid>

        {/* File đinh kem */}
        <Box sx={{ mt: 2 }}>
          <Typography variant="h6" sx={typographyAttachedFileSx}>
            File đính kèm
          </Typography>

          <AttachedFile
            attachedFiles={attachedFiles}
            setAttachedFiles={setAttachedFiles}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default BusinessForm_Add;
