"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Divider,
  IconButton,
  Paper,
  Button,
  Table,
} from "@mui/material";
import { RiCheckDoubleFill } from "react-icons/ri";
import { IoMdClose } from "react-icons/io"; // Assumi
import { TextField, MenuItem } from "@mui/material";
import { Grid } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { BusinessType } from "@libs/shared/core/enums/business-type,enum";
import { hcmDistricts, hcmWards } from "@address/address";
import { useRouter, useSearchParams } from "next/navigation";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import {
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  // Button,
} from "@mui/material";
import { Visibility, Delete } from "@mui/icons-material";
import PublishIcon from "@mui/icons-material/Publish";
import { FileModel } from "@libs/shared/core/models/file/file.model";
import { DepartmentService } from "@libs/Antoanvesinhlaodong/services/DepartmentService";
import { DepartmentDetailModel } from "@libs/shared/core/models/department/department-detail.model";
import { CreateDepartmentModel } from "@libs/shared/core/models/department/create-department.model";
import { UpdateDepartmentModel } from "@libs/shared/core/models/department/update-department.model";
import NotificationDialog, {
  FieldCase,
  FieldType,
} from "@libs/components/Dialog/NotificationDialog";

const closeIconWidth = 24;
const paperSx = {
  p: 3,
  border: "1px solid #cce4ff",
  // height: "100%",
  display: "flex",
  flexDirection: "column",
  height: "100vh",
};
const boxMainSx = {
  flexGrow: 1,
  // overflowY: "auto",
  width: "100%",
  height: "100vh",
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
  width: "100%",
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

const FormAdd = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const id = searchParams.get("id");

  const isAdd = searchParams.get("add");
  const isView = searchParams.get("view") ? true : false;
  const isEdit = searchParams.get("edit") ? true : false;
  const isCofirm = searchParams.get("confirm") ? true : false;

  const [openDialog, setOpenDialog] = React.useState(false);
  const [type, setType] = useState<FieldType>("success");
  const [caseType, setCaseType] = useState<FieldCase>("Reset_Success");
  const [message, setMessage] = useState<string>("");

  const [confirm, setConfirm] = React.useState(false);

  const [name, setName] = React.useState<string>("");
  const [taxForm, setTaxForm] = React.useState<string>("");
  const [businessType, setBusinessType] = React.useState<string>("");
  const [businessMain, setBusinessMain] = React.useState<string>("");
  const [licenseDate, setLicenseDate] = React.useState<Date>(new Date());
  const [province, setProvince] = React.useState<string>("");
  const [district, setDistrict] = React.useState<string>("");
  const [ward, setWard] = React.useState<string>("");
  const [address, setAddress] = React.useState<string>("");
  const [foreignName, setForeignName] = React.useState<string>("");
  const [email, setEmail] = React.useState<string>("");
  const [phone, setPhone] = React.useState<string>("");
  const [businessProvince, setBusinessProvince] = React.useState<string>("");
  const [businessDistrict, setBusinessDistrict] = React.useState<string>("");
  const [businessWard, setBusinessWard] = React.useState<string>("");
  const [businessAddress, setBusinessAddress] = React.useState<string>("");
  const [leaderName, setLeaderName] = React.useState<string>("");
  const [leaderPhone, setLeaderPhone] = React.useState<string>("");

  // const [files, setFiles] = React.useState<FileModel[]>([]);

  const [fileGPKD, setFileGPKD] = React.useState<FileModel | null>(null);
  const [fileGiayTo, setFileGiayTo] = React.useState<FileModel | null>(null);

  const [errors, setErrors] = useState<{
    name?: string;
    taxForm?: string;
    businessMain?: string;
    businessType?: string;
    province?: string;
    district?: string;
    ward?: string;
    email?: string;
    phone?: string;
    address?: string;
  }>({});

  // const loadData = async () => {
  //   const departmentModel: DepartmentModel | null =
  //     await DepartmentService.getById(id ?? "");

  //   // console.log(departmentModel);

  //   setName(departmentModel?.name ?? "");
  //   setTaxForm(departmentModel?.taxForm ?? "");
  //   setBusinessMain(departmentModel?.businessMain ?? "");
  //   setBusinessType(departmentModel?.businessType ?? "");
  //   setProvince(departmentModel?.province ?? "");
  //   setDistrict(departmentModel?.district ?? "");
  //   setWard(departmentModel?.ward ?? "");
  //   setAddress(departmentModel?.address ?? "");
  //   setForeignName(departmentModel?.detail?.name ?? "");
  //   setEmail(departmentModel?.detail?.email ?? "");
  //   setPhone(departmentModel?.detail?.phone ?? "");
  //   setBusinessProvince(departmentModel?.detail?.province ?? "");
  //   setBusinessDistrict(departmentModel?.detail?.district ?? "");
  //   setBusinessWard(departmentModel?.detail?.ward ?? "");
  //   setBusinessAddress(departmentModel?.detail?.address ?? "");
  //   setLeaderName(departmentModel?.detail?.name ?? "");
  //   setLeaderPhone(departmentModel?.detail?.phone ?? "");

  //   // setFiles(departmentModel?.files ?? []);

  //   console.log(departmentModel?.files);

  //   const fileGPKD = departmentModel?.files?.find(
  //     (file) => file.information === "GPKD"
  //   );
  //   const fileGiayTo = departmentModel?.files?.find(
  //     (file) => file.information === "GiayTo"
  //   );

  //   setFileGPKD(fileGPKD ?? null);
  //   setFileGiayTo(fileGiayTo ?? null);

  //   console.log(departmentModel?.files);
  // };

  // useEffect(() => {
  //   if (isView || isEdit) {
  //     loadData();
  //   }
  // }, []);

  useEffect(() => {
    const loadData = async () => {
      // Khôi phục dữ liệu từ local storage khi ở chế độ xác nhận
      const savedData = localStorage.getItem("departmentFormData");

      console.log("Check ", Boolean(savedData));
      if ((isView || isEdit) && !savedData) {
        // Tải dữ liệu từ server khi xem hoặc chỉnh sửa

        console.log("edit");
        const departmentModel = await DepartmentService.getById(id ?? "");
        setName(departmentModel?.name ?? "");
        setTaxForm(departmentModel?.taxForm ?? "");
        setBusinessMain(departmentModel?.businessMain ?? "");
        setBusinessType(departmentModel?.businessType ?? "");
        setProvince(departmentModel?.province ?? "");
        setDistrict(departmentModel?.district ?? "");
        setWard(departmentModel?.ward ?? "");
        setAddress(departmentModel?.address ?? "");
        setForeignName(departmentModel?.detail?.name ?? "");
        setEmail(departmentModel?.detail?.email ?? "");
        setPhone(departmentModel?.detail?.phone ?? "");
        setBusinessProvince(departmentModel?.detail?.province ?? "");
        setBusinessDistrict(departmentModel?.detail?.district ?? "");
        setBusinessWard(departmentModel?.detail?.ward ?? "");
        setBusinessAddress(departmentModel?.detail?.address ?? "");
        setLeaderName(departmentModel?.detail?.name ?? "");
        setLeaderPhone(departmentModel?.detail?.phone ?? "");

        const fileGPKD = departmentModel?.files?.find(
          (file) => file.information === "GPKD"
        );
        const fileGiayTo = departmentModel?.files?.find(
          (file) => file.information === "GiayTo"
        );
        setFileGPKD(fileGPKD ?? null);
        setFileGiayTo(fileGiayTo ?? null);
      } else if (isCofirm || savedData) {
        console.log("confirm");
        const formData = JSON.parse(savedData ?? "{}");
        setName(formData.name || "");
        setTaxForm(formData.taxForm || "");
        setBusinessType(formData.businessType || "");
        setBusinessMain(formData.businessMain || "");
        setLicenseDate(
          formData.licenseDate ? new Date(formData.licenseDate) : new Date()
        );
        setProvince(formData.province || "");
        setDistrict(formData.district || "");
        setWard(formData.ward || "");
        setAddress(formData.address || "");
        setForeignName(formData.foreignName || "");
        setEmail(formData.email || "");
        setPhone(formData.phone || "");
        setBusinessProvince(formData.businessProvince || "");
        setBusinessDistrict(formData.businessDistrict || "");
        setBusinessWard(formData.businessWard || "");
        setBusinessAddress(formData.businessAddress || "");
        setLeaderName(formData.leaderName || "");
        setLeaderPhone(formData.leaderPhone || "");
        setFileGPKD(formData.fileGPKD || null);
        setFileGiayTo(formData.fileGiayTo || null);
      }
    };

    loadData();
  }, [isView, isEdit, isCofirm, id]);

  const handleConfirm = async () => {
    const newErrors: {
      name?: string;
      taxForm?: string;
      businessMain?: string;
      businessType?: string;
      province?: string;
      district?: string;
      ward?: string;
      email?: string;
      phone?: string;
      address?: string;
    } = {};

    if (!name.trim()) newErrors.name = "Vui lòng nhập tên doanh nghiệp";
    if (!taxForm.trim()) newErrors.taxForm = "Vui lòng nhập mã số thuế";
    if (!businessType.trim())
      newErrors.businessType = "Vui lòng chọn loại hình doanh nghiệp";
    if (!businessMain.trim())
      newErrors.businessMain = "Vui lòng nhập doanh nghiệp chính";
    if (!province.trim()) newErrors.province = "Vui lòng chọn tỉnh/thành phố";
    if (!district.trim()) newErrors.district = "Vui lòng chọn quận/huyện";
    if (!ward.trim()) newErrors.ward = "Vui lòng chọn phường/xã";

    if (!address.trim()) newErrors.address = "Vui lòng nhập địa chỉ";

    if (!email.trim()) newErrors.email = "Vui lòng nhập email";
    if (!phone.trim()) newErrors.phone = "Vui lòng nhập số điện thoại cơ quan";

    const isValidTax = await DepartmentService.checkTaxCode(taxForm);

    // console.log(isValidTax);

    if ((isValidTax && isAdd) || isView) {
      console.log("isValidTax");
      newErrors.taxForm = "Mã số thuế đã tồn tại";
    }

    const isEmailExists = await DepartmentService.checkEmail(email);

    if (isEmailExists && isAdd) newErrors.email = "Email đã tồn tại";

    if (phone.trim().length < 10)
      newErrors.phone = "Số điện thoại phải có 10 số";

    // console.log("halllo");
    // console.log(newErrors);

    if (Object.keys(newErrors).length > 0) {
      // console.log("halllo");
      setErrors((prev) => ({ ...prev, ...newErrors }));
      // console.log("halllo");
      return;
    }

    setErrors({});

    const formData = {
      name,
      taxForm,
      businessType,
      businessMain,
      licenseDate,
      province,
      district,
      ward,
      address,
      foreignName,
      email,
      phone,
      businessProvince,
      businessDistrict,
      businessWard,
      businessAddress,
      leaderName,
      leaderPhone,
      fileGPKD,
      fileGiayTo,
    };
    localStorage.setItem("departmentFormData", JSON.stringify(formData));

    setConfirm(true);

    router.push(
      `/dashboard/departments?confirm=true${isEdit ? `&id=${id}` : ""}`
    );
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
    setFile: React.Dispatch<React.SetStateAction<FileModel | null>>,
    name: string
  ) => {
    const input = event.target;

    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];

    try {
      const uploaded = await DepartmentService.uploadFile(file);

      setFile(new FileModel(uploaded.name, uploaded.url, name));
    } catch (error) {
      console.error("Upload failed:", error);
      setFile(null);
    } finally {
      input.value = ""; // để user có thể chọn lại file cũ
    }
  };

  // 3. Hàm xử lý file đẻ xóa
  const handleDeleteFileGPKD = () => {
    setFileGPKD(null);
  };

  const handleDeleteFileGiayto = () => {
    setFileGiayTo(null);
  };

  // 4. Hàm xem file
  const handleViewFile = (fileUrl: string) => {
    if (fileUrl) {
      window.open(fileUrl, "_blank"); // Mở URL trong tab/cửa sổ mới
    } else {
      alert("Không có đường dẫn file để xem.");
    }
  };

  useEffect(() => {
    if (!taxForm) return;

    if (isView || isEdit) return;

    if (taxForm) {
      setErrors((prev) => ({ ...prev, taxForm: "" }));
    }

    if (isAdd) {
      const delayDebounce = setTimeout(async () => {
        const isValidTax = await DepartmentService.checkTaxCode(taxForm);

        // console.log(isValidTax);

        const notice = !isValidTax || isView ? "" : "Mã số thuế đã tồn tại";

        setErrors((prev) => ({ ...prev, taxForm: notice }));
      }, 500); // debounce 500ms

      return () => clearTimeout(delayDebounce);
    }
  }, [taxForm]);

  useEffect(() => {
    if (!email) return;

    if (isView || isEdit) return;

    if (email) {
      setErrors((prev) => ({ ...prev, email: "" }));
    }

    if (isAdd) {
      const delayDebounce = setTimeout(async () => {
        const isEmailExists = await DepartmentService.checkEmail(email);

        const notice = isEmailExists ? "Email đã tồn tại" : "";

        setErrors((prev) => ({ ...prev, email: notice }));
      }, 500); // debounce 500ms

      return () => clearTimeout(delayDebounce);
    }
  }, [email]);

  useEffect(() => {
    if (name) {
      setErrors((prev) => ({ ...prev, name: "" }));
    }
  }, [name]);

  useEffect(() => {
    if (taxForm) {
      setErrors((prev) => ({ ...prev, taxForm: "" }));
    }
  }, [taxForm]);

  useEffect(() => {
    if (businessType) {
      setErrors((prev) => ({ ...prev, businessType: "" }));
    }
  }, [businessType]);

  useEffect(() => {
    if (businessMain) {
      setErrors((prev) => ({ ...prev, businessMain: "" }));
    }
  }, [businessMain]);

  useEffect(() => {
    if (province) {
      setErrors((prev) => ({ ...prev, province: "" }));
    }
  }, [province]);

  useEffect(() => {
    if (district) {
      setErrors((prev) => ({ ...prev, district: "" }));
    }
  }, [district]);

  useEffect(() => {
    if (ward) {
      setErrors((prev) => ({ ...prev, ward: "" }));
    }
  }, [ward]);

  useEffect(() => {
    if (phone) {
      setErrors((prev) => ({ ...prev, phone: "" }));
    }
  }, [phone]);

  // const handleSubmit = async () => {
  //   if (isAdd || isCofirm) {
  //     const departmentDetail = new DepartmentDetailModel(
  //       foreignName,
  //       email,
  //       phone,
  //       businessProvince,
  //       businessDistrict,
  //       businessWard,
  //       businessAddress,
  //       leaderName
  //     );

  //     const updatedFiles = [fileGPKD, fileGiayTo].filter(
  //       (file): file is FileModel => file !== null
  //     );

  //     const departmentModel = id
  //       ? new UpdateDepartmentModel(
  //           name,
  //           businessType as BusinessType,
  //           businessMain,
  //           licenseDate,
  //           province,
  //           district,
  //           ward,
  //           address,
  //           departmentDetail,
  //           updatedFiles
  //         )
  //       : new CreateDepartmentModel(
  //           name,
  //           taxForm,
  //           businessType as BusinessType,
  //           businessMain,
  //           licenseDate,
  //           province,
  //           district,
  //           ward,
  //           address,
  //           departmentDetail,
  //           updatedFiles
  //         );

  //     try {
  //       const response = await (id
  //         ? DepartmentService.update(id, departmentModel)
  //         : DepartmentService.create(departmentModel as CreateDepartmentModel));

  //       if (!response) {
  //         setMessage("Doanh nghiệp không được tạo.");
  //         setType("error");
  //         setOpenDialog(true);
  //         setCaseType("Fail");
  //       }

  //       const notice = id ? "cập nhật" : "tạo";

  //       if (response) {
  //         setMessage("Doanh nghiệp được " + notice + " thành công.");
  //         setType("success");
  //         setOpenDialog(true);
  //         setCaseType(
  //           notice === "cập nhật" ? "Update_Success" : "Create_Success"
  //         );
  //       }
  //     } catch (error) {
  //       console.log("error", error);
  //       setMessage("Doanh nghiệp không được tạo.");
  //       setType("error");
  //       setOpenDialog(true);
  //       setCaseType("Fail");
  //     }
  //     router.push("/dashboard/departments");
  //   } else {
  //     router.push("/dashboard/departments?add=true");
  //     setConfirm(false);
  //   }
  // };
  const handleSubmit = async () => {
    if (isAdd || isCofirm) {
      const departmentDetail = new DepartmentDetailModel(
        foreignName,
        email,
        phone,
        businessProvince,
        businessDistrict,
        businessWard,
        businessAddress,
        leaderName
      );

      const updatedFiles = [fileGPKD, fileGiayTo].filter(
        (file) => file !== null
      );

      const departmentModel = id
        ? new UpdateDepartmentModel(
            name,
            businessType as BusinessType,
            businessMain,
            licenseDate,
            province,
            district,
            ward,
            address,
            departmentDetail,
            updatedFiles
          )
        : new CreateDepartmentModel(
            name,
            taxForm,
            businessType as BusinessType,
            businessMain,
            licenseDate,
            province,
            district,
            ward,
            address,
            departmentDetail,
            updatedFiles
          );

      try {
        const response = await (id
          ? DepartmentService.update(id, departmentModel)
          : DepartmentService.create(departmentModel as CreateDepartmentModel));

        if (response) {
          localStorage.removeItem("departmentFormData");
          setMessage(
            "Doanh nghiệp được " + (id ? "cập nhật" : "tạo") + " thành công."
          );
          setType("success");

          setCaseType(id ? "Update_Success" : "Create_Success");
        } else {
          setMessage("Doanh nghiệp không được tạo.");
          setType("error");

          setCaseType("Fail");
        }
      } catch (error) {
        console.log("error", error);
        setMessage("Doanh nghiệp không được tạo.");
        setType("error");

        setCaseType("Fail");
      }
      setOpenDialog(true);

      setTimeout(() => {
        router.push("/dashboard/departments");
      }, 1000);
    } else {
      router.push("/dashboard/departments?add=true");
      setConfirm(false);
    }
  };
  return (
    <>
      <Paper sx={paperSx}>
        <Box sx={boxMainSx} width="100%" height="100vh">
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between", // Distribute items: left, center, right
              width: "100%", // Ensure it takes full width for space-between to work
            }}
          >
            {/* Left Placeholder - to visually center the middle content */}
            <Box sx={{ width: closeIconWidth }} />

            <Box sx={{ display: "flex", alignItems: "center" }}>
              {/* Step 1 */}
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    bgcolor: "var(--color-primary)", // Blue for active step
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    mr: 1,
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{ color: "white", fontWeight: "bold" }}
                  >
                    {confirm || confirm ? <RiCheckDoubleFill /> : 1}
                  </Typography>
                </Box>
                <Typography
                  variant="body1"
                  sx={{ color: "#333", whiteSpace: "nowrap" }}
                >
                  Thông tin doanh nghiệp
                </Typography>
                {isView ?? (
                  <Box>
                    <Divider
                      sx={{
                        width: "134px",
                        mx: 2,
                        borderColor: "#bdbdbd",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }} // Set fixed width and remove flexGrow
                      orientation="horizontal"
                      variant="middle"
                      flexItem
                    />
                  </Box>
                )}
              </Box>

              {/* Step 2 */}
              {isView ?? (
                <>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        bgcolor: `${
                          confirm || isCofirm
                            ? "var(--color-primary)"
                            : "#B0BEC5"
                        }`, // Grey for inactive step
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        mr: 1,
                      }}
                    >
                      <Typography
                        variant="body1"
                        sx={{ color: "white", fontWeight: "bold" }}
                      >
                        2
                      </Typography>
                    </Box>
                    <Typography
                      variant="body1"
                      sx={{ color: "#777", whiteSpace: "nowrap" }}
                    >
                      Xác nhận đăng ký
                    </Typography>
                  </Box>
                  <Box>
                    <Divider
                      sx={{
                        width: "134px",
                        mx: 2,
                        borderColor: "#bdbdbd",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }} // Set fixed width and remove flexGrow
                      orientation="horizontal"
                      variant="middle"
                      flexItem
                    />
                  </Box>
                </>
              )}
            </Box>

            {/* Close Icon on the far right */}
            <Box
              // onClick={() => setStep("manage")}
              sx={{
                display: "flex",
                alignItems: "center",
                visibility: "hidden",
              }}
            >
              <IconButton
                sx={{
                  color: "grey.700",
                  "&:hover": {
                    color: "grey.900",
                  },
                }}
                // You can add an onClick handler here for the close action
              >
                <IoMdClose
                  style={{ width: closeIconWidth, height: closeIconWidth }}
                />
              </IconButton>
            </Box>
          </Box>

          <>
            {confirm || isCofirm ? (
              <>
                <Box sx={{ height: "100vh" }}>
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
                        {taxForm}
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
                        {name}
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
                        {foreignName}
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
                        {new Date(licenseDate).toLocaleDateString("vi-VN")}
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
                        {email}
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
                        {businessType}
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
                        {businessMain}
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
                        {address ? `${address} ,` : ""}
                        {ward}, {district},{province}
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
                        {businessAddress ? `${businessAddress} ,` : ""}
                        {businessWard ? `${businessWard} ,` : ""}
                        {businessDistrict ? `${businessDistrict} ,` : ""}
                        {businessProvince ? `${businessProvince} ,` : ""}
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
                        {leaderName}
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
                        {leaderPhone}
                      </Typography>
                    </Grid>
                  </Grid>

                  {/* File đinh kem */}
                  <Box
                    sx={{
                      mt: 2,
                      border: "1px solid #E0E0E0",
                      borderRadius: "8px",
                    }}
                  >
                    <Table size="small" sx={{ borderRadius: "8px" }}>
                      <TableHead sx={{ backgroundColor: "#F4F6F8" }}>
                        <TableRow>
                          <TableCell sx={{ width: 200 }}>Tên file</TableCell>
                          <TableCell
                            sx={{
                              width: 300,
                              maxWidth: 300,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            Thông tin file
                          </TableCell>
                          <TableCell>Thao tác</TableCell>
                        </TableRow>
                      </TableHead>

                      {/* Giấy phép kinh doanh */}
                      <TableBody>
                        <TableRow>
                          <TableCell sx={{ width: 200 }}>
                            Giấy phép kinh doanh
                          </TableCell>
                          <TableCell
                            sx={{
                              width: 300,
                              maxWidth: 300,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {fileGPKD?.name ? fileGPKD.name : "Chưa có file"}
                          </TableCell>

                          <TableCell sx={{ width: 150 }}>
                            <IconButton
                              disabled={isView}
                              onClick={() => {
                                handleViewFile(fileGPKD?.url || "");
                              }}
                            >
                              <Visibility fontSize="small" />
                            </IconButton>

                            <IconButton
                              disabled={isView}
                              component="label"
                              sx={{
                                visibility:
                                  confirm || isCofirm ? "hidden" : "visible",
                              }}
                            >
                              <PublishIcon fontSize="small" />
                              <input
                                type="file"
                                multiple
                                hidden
                                onChange={(e) =>
                                  handleFileChange(e, setFileGPKD, "GPKD")
                                }
                              />
                            </IconButton>

                            <IconButton
                              sx={{
                                visibility:
                                  confirm || isCofirm ? "hidden" : "visible",
                              }}
                              disabled={isView}
                              onClick={() => {
                                handleDeleteFileGPKD();
                              }}
                            >
                              <Delete fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>

                        {/* Giấy tờ khác */}
                        <TableRow>
                          <TableCell sx={{ width: 200 }}>
                            Giấy tờ khác
                          </TableCell>
                          <TableCell
                            sx={{
                              width: 300,
                              maxWidth: 300,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {fileGiayTo?.name
                              ? fileGiayTo.name
                              : "Chưa có file"}{" "}
                          </TableCell>

                          <TableCell>
                            <IconButton
                              disabled={isView}
                              onClick={() => {
                                handleViewFile(fileGiayTo?.url || "");
                                console.log(fileGiayTo?.url);
                              }}
                            >
                              <Visibility fontSize="small" />
                            </IconButton>

                            <IconButton
                              disabled={isView}
                              component="label"
                              sx={{
                                visibility:
                                  confirm || isCofirm ? "hidden" : "visible",
                              }}
                            >
                              <PublishIcon fontSize="small" />
                              <input
                                type="file"
                                hidden
                                onChange={(event) => {
                                  handleFileChange(
                                    event,
                                    setFileGiayTo,
                                    "GiayTo"
                                  );
                                }}
                              />
                            </IconButton>

                            <IconButton
                              disabled={isView}
                              onClick={() => {
                                handleDeleteFileGiayto();
                              }}
                              sx={{
                                visibility:
                                  confirm || isCofirm ? "hidden" : "visible",
                              }}
                            >
                              <Delete fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </Box>

                  {/* Button */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      mt: 1,
                      flexShrink: 0,
                    }}
                  >
                    <Button
                      onClick={() => {
                        if (isCofirm) {
                          if (id) {
                            router.push(
                              `/dashboard/departments?edit=true&id=${id}`
                            );
                          } else {
                            router.push("/dashboard/departments?add=true");
                          }
                          setConfirm(false);
                        } else {
                          localStorage.removeItem("departmentFormData");
                          router.push("/dashboard/departments");
                        }
                      }}
                      variant="text"
                      sx={{ mr: 2, color: "var(--color-primary)" }}
                    >
                      {isCofirm ? "Trở về" : "Hủy bỏ"}
                    </Button>

                    {!isView && (
                      <Button
                        onClick={() => {
                          if (confirm || isCofirm) {
                            console.log("submit");
                            handleSubmit();
                          } else {
                            console.log("confirm");
                            handleConfirm();
                          }
                        }}
                        variant="contained"
                        sx={{
                          borderRadius: "8px",
                          backgroundColor: "var(--color-primary)",
                        }}
                        startIcon={
                          !confirm || !isCofirm ? (
                            <ArrowForwardIosIcon />
                          ) : (
                            <RiCheckDoubleFill />
                          )
                        }
                      >
                        {confirm || isCofirm ? "Xác nhận" : "Tiếp tục"}
                      </Button>
                    )}
                  </Box>
                </Box>
              </>
            ) : (
              // form add
              <>
                <Box>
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
                          error={Boolean(errors.name)}
                          helperText={errors.name}
                          disabled={isView}
                          FormHelperTextProps={{ sx: { marginBottom: -3 } }}
                        />
                      </Grid>

                      <Grid size={4}>
                        <TextField
                          fullWidth
                          label="Mã số thuế "
                          value={taxForm}
                          onChange={(e) => setTaxForm(e.target.value)}
                          required
                          error={Boolean(errors.taxForm)}
                          helperText={errors.taxForm}
                          disabled={isView || isEdit}
                          FormHelperTextProps={{ sx: { marginBottom: -3 } }}
                        />
                      </Grid>

                      <Grid size={4}>
                        <TextField
                          fullWidth
                          label="Loại hình kinh doanh "
                          select
                          value={businessType}
                          onChange={(e) =>
                            setBusinessType(e.target.value as BusinessType)
                          }
                          error={Boolean(errors.businessType)}
                          helperText={errors.businessType}
                          FormHelperTextProps={{ sx: { marginBottom: -3 } }}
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
                          error={Boolean(errors.businessMain)}
                          helperText={errors.businessMain}
                          disabled={isView}
                          FormHelperTextProps={{ sx: { marginBottom: -3 } }}
                        />
                      </Grid>

                      <Grid size={4}>
                        {licenseDate && (
                          <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DatePicker
                              label="Ngày cấp GPKD"
                              value={licenseDate}
                              onChange={(newValue) => {
                                if (newValue) setLicenseDate(newValue as Date);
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
                          error={Boolean(errors.province)}
                          helperText={errors.province}
                          disabled={isView}
                          FormHelperTextProps={{ sx: { marginBottom: -3 } }}
                        >
                          <MenuItem value="">Chọn</MenuItem>
                          <MenuItem value="TP. Hồ Chí Minh">
                            TP. Hồ Chí Minh
                          </MenuItem>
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
                          error={Boolean(errors.district)}
                          helperText={errors.district}
                          disabled={province !== "TP. Hồ Chí Minh" || isView}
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
                          error={Boolean(errors.ward)}
                          helperText={errors.ward}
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
                          error={Boolean(errors.address)}
                          helperText={errors.address}
                          FormHelperTextProps={{ sx: { marginBottom: -3 } }}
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
                          label="Email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          error={Boolean(errors.email)}
                          helperText={errors.email}
                          disabled={isView || isEdit}
                          FormHelperTextProps={{ sx: { marginBottom: -2 } }}
                        />
                      </Grid>

                      <Grid size={4}>
                        <TextField
                          fullWidth
                          label="Số điện thoại cơ quan"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          error={Boolean(errors.phone)}
                          helperText={errors.phone}
                          disabled={isView}
                          FormHelperTextProps={{ sx: { marginBottom: -2 } }}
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
                          <MenuItem value="TP. Hồ Chí Minh">
                            TP. Hồ Chí Minh
                          </MenuItem>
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
                          disabled={
                            businessProvince !== "TP. Hồ Chí Minh" || isView
                          }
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
                          disabled={isView}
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
                    <Box
                      sx={{
                        mt: 2,
                        border: "1px solid #E0E0E0",
                        borderRadius: "8px",
                      }}
                    >
                      {(!confirm || !isCofirm) && (
                        <Typography
                          variant="h6"
                          sx={{
                            typographyAttachedFileSx,
                          }}
                        >
                          File đính kèm
                        </Typography>
                      )}

                      <Table size="small" sx={{ borderRadius: "8px" }}>
                        <TableHead sx={{ backgroundColor: "#F4F6F8" }}>
                          <TableRow>
                            <TableCell sx={{ width: 200 }}>Tên file</TableCell>
                            <TableCell
                              sx={{
                                width: 300,
                                maxWidth: 300,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              Thông tin file
                            </TableCell>
                            <TableCell>Thao tác</TableCell>
                          </TableRow>
                        </TableHead>

                        {/* Giấy phép kinh doanh */}

                        <TableBody>
                          <TableRow>
                            <TableCell sx={{ width: 200 }}>
                              Giấy phép kinh doanh
                            </TableCell>

                            <TableCell
                              sx={{
                                width: 300,
                                maxWidth: 300,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {fileGPKD?.name ? fileGPKD.name : "Chưa có file"}
                            </TableCell>

                            <TableCell sx={{ width: 150 }}>
                              <IconButton
                                // disabled={isView}
                                onClick={() =>
                                  handleViewFile(fileGPKD?.url || "")
                                }
                              >
                                <Visibility fontSize="small" />
                              </IconButton>

                              <IconButton
                                disabled={isView}
                                component="label"
                                sx={{
                                  visibility:
                                    confirm || isCofirm || isView
                                      ? "hidden"
                                      : "visible",
                                }}
                              >
                                <PublishIcon fontSize="small" />
                                <input
                                  type="file"
                                  multiple
                                  hidden
                                  onChange={(e) =>
                                    handleFileChange(e, setFileGPKD, "GPKD")
                                  }
                                />
                              </IconButton>

                              <IconButton
                                sx={{
                                  visibility:
                                    confirm || isCofirm || isView
                                      ? "hidden"
                                      : "visible",
                                }}
                                disabled={isView}
                                onClick={() => handleDeleteFileGPKD()}
                              >
                                <Delete fontSize="small" />
                              </IconButton>
                            </TableCell>
                          </TableRow>

                          {/* Giấy tờ khác */}
                          <TableRow>
                            <TableCell sx={{ width: 200 }}>
                              Giấy tờ khác
                            </TableCell>

                            <TableCell
                              sx={{
                                width: 300,
                                maxWidth: 300,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {fileGiayTo?.name
                                ? fileGiayTo.name
                                : "Chưa có file"}
                            </TableCell>

                            <TableCell sx={{ width: 150 }}>
                              <IconButton
                                // disabled={isView}
                                onClick={() => {
                                  handleViewFile(fileGiayTo?.url || "");
                                }}
                              >
                                <Visibility fontSize="small" />
                              </IconButton>

                              <IconButton
                                disabled={isView}
                                component="label"
                                sx={{
                                  visibility:
                                    confirm || isCofirm || isView
                                      ? "hidden"
                                      : "visible",
                                }}
                              >
                                <PublishIcon fontSize="small" />
                                <input
                                  type="file"
                                  hidden
                                  onChange={(event) =>
                                    handleFileChange(
                                      event,
                                      setFileGiayTo,
                                      "GiayTo"
                                    )
                                  }
                                />
                              </IconButton>

                              <IconButton
                                disabled={isView}
                                onClick={handleDeleteFileGiayto}
                                sx={{
                                  visibility:
                                    confirm || isCofirm || isView
                                      ? "hidden"
                                      : "visible",
                                }}
                              >
                                <Delete fontSize="small" />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </Box>

                    {/* Button */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        mt: 1,
                        flexShrink: 0,
                      }}
                    >
                      <Button
                        onClick={() => {
                          if (isCofirm) {
                            router.push("/dashboard/departments?add=true");
                            setConfirm(false);
                          } else {
                            localStorage.removeItem("departmentFormData");
                            router.push("/dashboard/departments");
                          }
                        }}
                        variant="text"
                        sx={{ mr: 2, color: "var(--color-primary)" }}
                      >
                        {isAdd ? "Hủy bỏ" : "Trở về"}
                      </Button>

                      {!isView && (
                        <Button
                          onClick={() => {
                            if (confirm || isCofirm) {
                              handleSubmit();
                            } else {
                              handleConfirm();
                            }
                          }}
                          variant="contained"
                          sx={{
                            borderRadius: "8px",
                            backgroundColor: "var(--color-primary)",
                          }}
                          startIcon={
                            !confirm || !isCofirm ? (
                              <ArrowForwardIosIcon />
                            ) : (
                              <RiCheckDoubleFill />
                            )
                          }
                        >
                          {confirm || isCofirm ? "Xác nhận" : "Tiếp tục"}
                        </Button>
                      )}
                    </Box>
                  </Box>
                </Box>
              </>
            )}
          </>
        </Box>
      </Paper>
      <NotificationDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        type={type}
        caseType={caseType}
        message={message}
      />
    </>
  );
};

export default FormAdd;
