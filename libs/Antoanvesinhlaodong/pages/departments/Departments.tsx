"use client";
import { Box } from "@mui/material";
import React, { useEffect } from "react";
import { boxSx } from "../role/Role";
import ManageDepartment from "@libs/Antoanvesinhlaodong/components/Departments/Manager/ManageDepartment";
import FormAdd from "@libs/Antoanvesinhlaodong/components/Departments/Form/FormAdd";
import { useSearchParams } from "next/navigation";

const Departments = () => {
  const searchParams = useSearchParams();
  const isAdd = searchParams.get("add");
  const isCofirm = searchParams.get("confirm");
  const isView = searchParams.get("view");
  const isEdit = searchParams.get("edit");

  useEffect(() => {}, [isAdd, isCofirm]);

  return (
    <>
      <Box sx={boxSx}>
        {!isAdd && !isCofirm && !isView && !isEdit && <ManageDepartment />}
        {(isAdd || isCofirm || isView || isEdit) && <FormAdd />}
      </Box>
    </>
  );
};

export default Departments;
