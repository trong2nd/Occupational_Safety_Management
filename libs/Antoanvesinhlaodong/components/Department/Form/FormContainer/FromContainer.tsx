import React, { useEffect, useState } from "react";
import { Paper } from "@mui/material";

import HeaderDepartment from "@libs/Antoanvesinhlaodong/components/Department/Header/HeaderDepartment";
import FooterDepartment from "@libs/Antoanvesinhlaodong/components/Department/FooterDepartment/FooterDepartment";
import { BusinessType } from "@libs/shared/core/enums/business-type,enum";
import BusinessForm_Add from "../FormAdd/BusinessForm_Add";
import BusinessInfoForm from "../FormInformation/BusinessInfoForm";
import { FileModel } from "@libs/shared/core/models/file/file.model";
import { isValidEmail, isValidPhone } from "@/utils";
import { DepartmentService } from "@libs/Antoanvesinhlaodong/services/DepartmentService";
import BusinessFormChange from "../FormChange/BussinessChange";
import { useParams, useSearchParams } from "next/navigation";

export interface BusinessForm_Add_EditProps {
  setStep: React.Dispatch<
    React.SetStateAction<"manage" | "container" | "confirm" | "edit">
  >;
  setDisplayField: React.Dispatch<React.SetStateAction<string | undefined>>;
  step: string;
}

const BusinessFormContainer: React.FC<BusinessForm_Add_EditProps> = ({
  setStep,
  step,
  setDisplayField,
}) => {
  // --- Thêm biến state cho tất cả các trường ---
  const [name, setName] = useState<string>("");
  const [taxForm, setTaxForm] = useState<string>("");
  const [businessMain, setBusinessMain] = useState<string>("");
  const [licenseDate, setLicenseDate] = useState<Date>(new Date());
  const [businessType, setBusinessType] = useState<BusinessType>(
    BusinessType.OTHER
  );
  const [province, setProvince] = useState<string>("");
  const [district, setDistrict] = useState<string>("");
  const [ward, setWard] = useState<string>("");
  const [address, setAddress] = useState<string>("");

  // Thông tin liên hệ
  const [foreignName, setForeignName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [businessProvince, setBusinessProvince] = useState<string>("");
  const [businessDistrict, setBusinessDistrict] = useState<string>("");
  const [businessWard, setBusinessWard] = useState<string>("");
  const [businessAddress, setBusinessAddress] = useState<string>("");
  const [leaderName, setLeaderName] = useState<string>("");
  const [leaderPhone, setLeaderPhone] = useState<string>("");

  const [form, setForm] = useState<"add" | "confirm" | "edit">("add");
  const [attachedFiles, setAttachedFiles] = useState<FileModel[]>([]);
  const [errors, setErrors] = useState({
    name: false,
    taxForm: false,
    businessMain: false,
    businessType: false,
    province: false,
    district: false,
    ward: false,
    email: false,
    phone: false,
  });

  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const pageType = useParams();

  const isView = pageType?.page === "view";

  useEffect(() => {
    if (id && !isView) {
      setForm("edit");
    }
  }, [id]);

  const paperSx = {
    p: 3,
    border: "1px solid #cce4ff",
    height: "100%",
    display: "flex",
    flexDirection: "column",
  };

  const businessData = {
    name,
    taxForm,
    businessMain,
    licenseDate,
    businessType,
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
    files: attachedFiles,
  };

  const isChecktax = async (taxForm: string) => {
    const res = await DepartmentService.checkTaxCode(taxForm);
    return res;
  };

  const isCheckEmail = async (email: string) => {
    const res = await DepartmentService.checkEmail(email);
    return res;
  };

  const handleNextStep = async () => {
    if (id) {
      setForm("confirm");
    }

    // Kiem tra form
    const isValidTax = await isChecktax(taxForm);
    const isExistEmail = await isCheckEmail(email);

    const newErrors = {
      name: name.trim() === "",
      taxForm: taxForm.trim() === "" || isValidTax,
      businessMain: businessMain.trim() === "",
      businessType: !businessType,
      province: province.trim() === "",
      district: district.trim() === "",
      ward: ward.trim() === "",
      email: email.trim() === "" || !isValidEmail(email) || isExistEmail,
      phone: !isValidPhone(phone),
    };
    setErrors(newErrors);
    const hasError = Object.values(newErrors).some((e) => e);
    if (!hasError) {
      // Gửi form hoặc xử lý tiếp
      setForm("confirm");
    }
  };

  return (
    <Paper sx={paperSx}>
      <HeaderDepartment
        setForm={setForm}
        setStep={setStep}
        confirm={form === "confirm"}
      />

      {/* Form add & edit bussiness */}
      {step === "container" && form === "add" && (
        <BusinessForm_Add
          name={name}
          setName={setName}
          taxForm={taxForm}
          setTaxForm={setTaxForm}
          businessMain={businessMain}
          setBusinessMain={setBusinessMain}
          licenseDate={licenseDate}
          setLicenseDate={setLicenseDate}
          businessType={businessType}
          setBusinessType={setBusinessType}
          province={province}
          setProvince={setProvince}
          district={district}
          setDistrict={setDistrict}
          ward={ward}
          setWard={setWard}
          address={address}
          setAddress={setAddress}
          foreignName={foreignName}
          setForeignName={setForeignName}
          email={email}
          setEmail={setEmail}
          phone={phone}
          setPhone={setPhone}
          businessProvince={businessProvince}
          setBusinessProvince={setBusinessProvince}
          businessDistrict={businessDistrict}
          setBusinessDistrict={setBusinessDistrict}
          businessWard={businessWard}
          setBusinessWard={setBusinessWard}
          businessAddress={businessAddress}
          setBusinessAddress={setBusinessAddress}
          leaderName={leaderName}
          setLeaderName={setLeaderName}
          leaderPhone={leaderPhone}
          setLeaderPhone={setLeaderPhone}
          setStep={setStep}
          attachedFiles={attachedFiles}
          setAttachedFiles={setAttachedFiles}
          errors={errors}
        />
      )}

      {step === "container" && form === "edit" && (
        <BusinessFormChange
          name={name}
          setName={setName}
          taxForm={taxForm}
          setTaxForm={setTaxForm}
          businessMain={businessMain}
          setBusinessMain={setBusinessMain}
          licenseDate={licenseDate}
          setLicenseDate={setLicenseDate}
          businessType={businessType}
          setBusinessType={setBusinessType}
          province={province}
          setProvince={setProvince}
          district={district}
          setDistrict={setDistrict}
          ward={ward}
          setWard={setWard}
          address={address}
          setAddress={setAddress}
          foreignName={foreignName}
          setForeignName={setForeignName}
          email={email}
          setEmail={setEmail}
          phone={phone}
          setPhone={setPhone}
          businessProvince={businessProvince}
          setBusinessProvince={setBusinessProvince}
          businessDistrict={businessDistrict}
          setBusinessDistrict={setBusinessDistrict}
          businessWard={businessWard}
          setBusinessWard={setBusinessWard}
          businessAddress={businessAddress}
          setBusinessAddress={setBusinessAddress}
          leaderName={leaderName}
          setLeaderName={setLeaderName}
          leaderPhone={leaderPhone}
          setLeaderPhone={setLeaderPhone}
          setStep={setStep}
          attachedFiles={attachedFiles}
          setAttachedFiles={setAttachedFiles}
          errors={errors}
        />
      )}

      {/* Form confirm  bussiness */}
      {step === "container" && form === "confirm" && (
        <BusinessInfoForm data={businessData} setStep={setStep} />
      )}

      {/* Footer buttons, fixed at the bottom */}
      <FooterDepartment
        setForm={setForm}
        setStep={setStep}
        confirm={form === "confirm"}
        handleNextStep={handleNextStep}
        data={businessData}
        setDisplayField={setDisplayField}
      />
    </Paper>
  );
};

export default BusinessFormContainer;
