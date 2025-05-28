"use client";
import React, { useEffect, useState } from "react";

import Sibar from "@libs/Antoanvesinhlaodong/components/Sidebar/Sidebar";
import ManageDepartment from "@libs/Antoanvesinhlaodong/components/Department/Manager/ManageDepartment";
import Field, {
  DisplayFieldType,
  FieldMessages,
  FieldType,
} from "@libs/core/components/Field/Field";
import BusinessFormContainer from "@libs/Antoanvesinhlaodong/components/Department/Form/FormContainer/FromContainer";
import { Box } from "@mui/material";

export const step = {
  manage: "manage",
  add: "add",
  edit: "edit",
  info: "info",
  login: "login",
};
const Department = () => {
  const [step, setStep] = useState<"manage" | "container" | "confirm" | "edit">(
    "manage"
  );

  const [displayField, setDisplayField] = useState<string>();

  const status: FieldType = "success";

  useEffect(() => {
    if (displayField && displayField !== DisplayFieldType.LoginSuccess) {
      const timer = setTimeout(() => {
        setDisplayField("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [displayField]);
  return (
    <div className="flex justify-between items-start">
      {displayField === DisplayFieldType.SuccessfulDeclaration && (
        <Box sx={{ position: "absolute", top: 0, right: 0, width: "100%" }}>
          <Field
            type={status}
            message={FieldMessages.SuccessfulDeclaration}
            caseType={DisplayFieldType.SuccessfulDeclaration}
            onClose={() => setDisplayField("")}
          />
        </Box>
      )}
      {displayField === DisplayFieldType.UpdateSuccess && (
        <Box sx={{ position: "absolute", top: 0, right: 0, width: "100%" }}>
          <Field
            type={status}
            message={FieldMessages.UpdateSuccess}
            caseType={DisplayFieldType.UpdateSuccess}
            onClose={() => setDisplayField("")}
          />
        </Box>
      )}
      <Sibar />
      {step === "manage" && <ManageDepartment setStep={setStep} />}

      {step === "container" && (
        <BusinessFormContainer
          step={step}
          setStep={setStep}
          setDisplayField={setDisplayField}
        />
      )}
    </div>
  );
};

export default Department;
