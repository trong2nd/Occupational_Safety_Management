import React from "react";
import {
  Box,
  Grid,
  //  Paper,
  Typography,
  Divider,
} from "@mui/material";
import { BusinessType } from "@libs/shared/core/enums/business-type,enum";
import Confirmfile from "../../AttachedFile/ComfirmFile";
import { FileModel } from "@libs/shared/core/models/file/file.model";
const typogrphyStyleRight = {
  fontWeight: "700",
  fontSize: "18px",
  lineHeight: "28px",
  color: "#000000",
};

const typogrphyStyleLeft = {
  fontWeight: "600",
  fontSize: "18px",
  lineHeight: "28px",
  color: "#000000",
};

interface BusinessInfoFormProps {
  setStep: React.Dispatch<
    React.SetStateAction<"manage" | "container" | "confirm" | "edit">
  >;
  data: {
    name: string;
    taxForm: string;
    businessMain: string;
    licenseDate: Date;
    businessType: BusinessType;
    province: string;
    district: string;
    ward: string;
    address: string;
    foreignName: string;
    email: string;
    phone: string;
    businessProvince: string;
    businessDistrict: string;
    businessWard: string;
    businessAddress: string;
    leaderName: string;
    leaderPhone: string;
    files: FileModel[];
  };
}

const BusinessInfoForm: React.FC<BusinessInfoFormProps> = ({ data }) => {
  console.log(data.address);
  return (
    <Box sx={{ p: 3 }}>
      <Typography sx={typogrphyStyleRight} gutterBottom>
        Thông tin về hồ sơ
      </Typography>

      <Grid container spacing={2}>
        {/* Business Information Section */}
        <Grid size={6}>
          <Typography
            sx={typogrphyStyleRight}
            variant="body2"
            color="text.secondary"
          >
            Mã số thuế :
          </Typography>
        </Grid>
        <Grid size={6}>
          <Typography sx={typogrphyStyleRight} variant="body1">
            {data.taxForm}
          </Typography>
        </Grid>

        <Grid size={6}>
          <Typography
            sx={typogrphyStyleRight}
            variant="body2"
            color="text.secondary"
          >
            Tên doanh nghiệp :
          </Typography>
        </Grid>
        <Grid size={6}>
          <Typography sx={typogrphyStyleLeft} variant="body1">
            {data.name}
          </Typography>
        </Grid>

        <Grid size={6}>
          <Typography
            sx={typogrphyStyleRight}
            variant="body2"
            color="text.secondary"
          >
            Tên viết bằng tiếng nước ngoài :
          </Typography>
        </Grid>
        <Grid size={6}>
          <Typography sx={typogrphyStyleLeft} variant="body1">
            {data.foreignName}
          </Typography>
        </Grid>

        <Grid size={6}>
          <Typography
            sx={typogrphyStyleRight}
            variant="body2"
            color="text.secondary"
          >
            Ngày cấp GPKD:
          </Typography>
        </Grid>
        <Grid size={6}>
          <Typography sx={typogrphyStyleLeft} variant="body1">
            {new Date(data.licenseDate).toLocaleDateString("vi-VN")}
          </Typography>{" "}
        </Grid>

        <Grid size={6}>
          <Typography
            sx={typogrphyStyleRight}
            variant="body2"
            color="text.secondary"
          >
            Email :
          </Typography>
        </Grid>
        <Grid size={6}>
          <Typography sx={typogrphyStyleLeft} variant="body1">
            {data.email}
          </Typography>
        </Grid>

        <Grid size={6}>
          <Typography
            sx={typogrphyStyleRight}
            variant="body2"
            color="text.secondary"
          >
            Loại hình kinh doanh:
          </Typography>
        </Grid>
        <Grid size={6}>
          <Typography sx={typogrphyStyleLeft} variant="body1">
            {data.businessType}
          </Typography>
        </Grid>

        <Grid size={6}>
          <Typography
            sx={typogrphyStyleRight}
            variant="body2"
            color="text.secondary"
          >
            Ngành nghề kinh doanh :
          </Typography>
        </Grid>
        <Grid size={6}>
          <Typography sx={typogrphyStyleLeft} variant="body1">
            {data.businessMain}
          </Typography>
        </Grid>

        <Grid size={6}>
          <Typography
            sx={typogrphyStyleRight}
            variant="body2"
            color="text.secondary"
          >
            Địa chỉ đăng kí giấy phép kinh doanh :
          </Typography>
        </Grid>
        <Grid size={6}>
          <Typography sx={typogrphyStyleLeft} variant="body1">
            {data.address}, {data.ward}, {data.district}, {data.province}
          </Typography>
        </Grid>

        <Grid size={6}>
          <Typography
            sx={typogrphyStyleRight}
            variant="body2"
            color="text.secondary"
          >
            Địa điểm kinh doanh :
          </Typography>
        </Grid>

        <Grid size={6}>
          <Typography sx={typogrphyStyleLeft} variant="body1">
            {data.businessAddress}, {data.businessWard}, {data.businessDistrict}
            , {data.businessProvince}
          </Typography>
        </Grid>

        <Grid size={6}>
          <Typography
            sx={typogrphyStyleRight}
            variant="body2"
            color="text.secondary"
          >
            Người đứng đầu doanh nghiệp
          </Typography>
        </Grid>
        <Grid size={6}>
          <Typography sx={typogrphyStyleLeft} variant="body1">
            {data.leaderName}
          </Typography>
        </Grid>

        <Grid size={6}>
          <Typography
            sx={typogrphyStyleRight}
            variant="body2"
            color="text.secondary"
          >
            SĐT người đứng đầu
          </Typography>
        </Grid>
        <Grid size={6}>
          <Typography sx={typogrphyStyleLeft} variant="body1">
            {data.leaderPhone}
          </Typography>
        </Grid>
      </Grid>

      <Divider sx={{ my: 3 }} />

      {/* File Information Section */}
      <Confirmfile file={data.files} />
    </Box>
  );
};

export default BusinessInfoForm;
