"use client";
import React, { useState } from "react";

import Sibar from "@libs/Antoanvesinhlaodong/components/Sidebar/Sidebar";
import ManageDepartment from "@libs/components/Department/include/Manager/ManageDepartment";
import BusinessInfoForm from "@libs/Antoanvesinhlaodong/components/Department/include/Form/FormInformation/BusinessInfoForm";
import Add_Edit_Department from "@libs/Antoanvesinhlaodong/components/Department/include/Form/FormAdd/Add_Edit_Department";
import Field, {
  DisplayFieldType,
  FieldMessages,
  FieldType,
} from "@libs/core/components/Field/Field";

export const step = {
  manage: "manage",
  add: "add",
  edit: "edit",
  info: "info",
  login: "login",
};
const Deapartment = () => {
  const [step, setStep] = useState<
    "manage" | "add" | "edit" | "info" | "login"
  >("manage");

  const [displayField, setDisplayField] = useState<string>();

  const status: FieldType = "success";
  return (
    <div className="flex justify-between items-start">
      {displayField === DisplayFieldType.SuccessfulDeclaration && (
        <Field
          type={status}
          message={FieldMessages.SuccessfulDeclaration}
          caseType={DisplayFieldType.SuccessfulDeclaration}
          onClose={() => setDisplayField("")}
        />
      )}
      <Sibar />
      {step === "manage" && <ManageDepartment setStep={setStep} />}
      {step === "add" && <Add_Edit_Department setStep={setStep} />}
      {step === "edit" && <Add_Edit_Department setStep={setStep} />}
      {step === "info" && <BusinessInfoForm setStep={setStep} />}
    </div>
  );
};

export default Deapartment;
