"use client";
import React from "react";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { Box, Button } from "@mui/material";
import { RiCheckDoubleFill } from "react-icons/ri";
import { BusinessType } from "@libs/shared/core/enums/business-type,enum";
import { DepartmentService } from "@libs/Antoanvesinhlaodong/services/DepartmentService";
import { FileModel } from "../../../../shared/core/models/file/file.model";
import { DepartmentDetailModel } from "@libs/shared/core/models/department/department-detail.model";
import { CreateDepartmentModel } from "@libs/shared/core/models/department/create-department.model";
import { useSearchParams } from "next/navigation";
import { UpdateDepartmentModel } from "@libs/shared/core/models/department/update-department.model";
import { DisplayFieldType } from "@libs/core/components/Field/Field";

export interface FooterDepartmentProps {
  confirm: boolean;
  setStep: React.Dispatch<
    React.SetStateAction<"manage" | "container" | "confirm" | "edit">
  >;
  setForm: React.Dispatch<React.SetStateAction<"add" | "confirm" | "edit">>;
  handleNextStep: () => void;
  setDisplayField: React.Dispatch<React.SetStateAction<string | undefined>>;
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
const FooterDepartment: React.FC<FooterDepartmentProps> = ({
  confirm,
  setStep,
  setForm,
  handleNextStep,
  setDisplayField,
  data,
}) => {
  const searchParams = useSearchParams();
  const pageType = searchParams.get("view"); // kiểm tra xem "view" có trong URL không
  const isView = pageType !== null;
  const id = searchParams.get("id");
  // const router = useRouter();

  const handlePreviousPage = () => {
    if (confirm) {
      setStep("container");
      setForm(id ? "edit" : "add");
    } else {
      setStep("manage");
    }
  };
  const handleConfirm = async () => {
    if (!confirm) {
      handleNextStep();
      confirm = true;
      return;
    }

    const fileModels = data.files.map(
      (file) => new FileModel(file.name, file.url)
    );
    const address = `${data.province}, ${data.district}, ${data.ward}, ${data.address}`;

    const departmentDetail: DepartmentDetailModel = new DepartmentDetailModel(
      data.foreignName,
      data.email,
      data.phone,
      data.businessProvince,
      data.businessDistrict,
      data.businessWard,
      data.businessAddress,
      data.leaderName
    );

    const departmentModel = id
      ? new UpdateDepartmentModel(
          data.name,
          data.businessType,
          data.businessMain,
          data.licenseDate,
          data.province,
          data.district,
          data.ward,
          address,
          departmentDetail,
          fileModels
        )
      : new CreateDepartmentModel(
          data.name,
          data.taxForm,
          data.businessType,
          data.businessMain,
          data.licenseDate,
          data.province,
          data.district,
          data.ward,
          address,
          departmentDetail,
          fileModels
        );

    const result = await (id
      ? DepartmentService.update(id, departmentModel)
      : DepartmentService.create(departmentModel as CreateDepartmentModel));

    if (result) {
      setStep("manage");
      setDisplayField(
        id
          ? DisplayFieldType.UpdateSuccess
          : DisplayFieldType.SuccessfulDeclaration
      );
    }
  };

  // const handleConfirm = async () => {
  //   if (confirm) {
  //     const fileModels: FileModel[] = data.files.map(
  //       (file) => new FileModel(file.name, file.url)
  //     );
  //     const address =
  //       data.province +
  //       ", " +
  //       data.district +
  //       ", " +
  //       data.ward +
  //       ", " +
  //       data.address;

  //     const DepartmentDetail: DepartmentDetailModel = new DepartmentDetailModel(
  //       data.foreignName,
  //       data.email,
  //       data.phone,
  //       data.businessProvince,
  //       data.businessDistrict,
  //       data.businessWard,
  //       data.businessAddress,
  //       data.leaderName
  //     );

  //     const departmentModel: CreateDepartmentModel = new CreateDepartmentModel(
  //       data.name,
  //       data.taxForm,
  //       data.businessType,
  //       data.businessMain,
  //       data.licenseDate,
  //       data.province,
  //       data.district,
  //       data.ward,
  //       address,
  //       DepartmentDetail,
  //       fileModels
  //     );

  //     const updateDepartmentModel: UpdateDepartmentModel =
  //       new UpdateDepartmentModel(
  //         data.name,
  //         data.businessType,
  //         data.businessMain,
  //         data.licenseDate,
  //         data.province,
  //         data.district,
  //         data.ward,
  //         address,
  //         DepartmentDetail,
  //         fileModels
  //       );

  //     if (!id) {
  //       const result = await DepartmentService.create(departmentModel);
  //       if (result) {
  //         alert("Thêm đơn vị vào hệ thống thành công");
  //         setStep("manage");
  //       }
  //     }

  //     if (id) {
  //       const result = await DepartmentService.update(
  //         id,
  //         updateDepartmentModel
  //       );
  //       if (result) {
  //         alert("Update successfully");
  //         setStep("manage");
  //       }
  //     }

  //     return;
  //   }

  //   handleNextStep();

  //   confirm = true;
  // };

  return (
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
          handlePreviousPage();
        }}
        variant="text"
        sx={{ mr: 2, color: "var(--color-primary)" }}
      >
        {confirm || isView ? "Trở về" : "Hủy bỏ"}
      </Button>
      {!isView && (
        <Button
          onClick={() => {
            handleConfirm();
          }}
          variant="contained"
          sx={{ borderRadius: "8px", backgroundColor: "var(--color-primary)" }}
          startIcon={!confirm ? <ArrowForwardIosIcon /> : <RiCheckDoubleFill />}
        >
          {confirm ? "Xác nhận" : "Tiếp tục"}
        </Button>
      )}
    </Box>
  );
};

export default FooterDepartment;
