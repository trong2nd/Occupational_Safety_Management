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

  useEffect(() => {
    // console.log("isAdd:", isAdd); // Debug giá trị isAdd
    // console.log("isAdd:", isCofirm); // Debug giá trị is
  }, [isAdd, isCofirm]);

  return (
    <>
      <Box sx={boxSx}>
        {!isAdd && !isCofirm && !isView && <ManageDepartment />}
        {(isAdd || isCofirm || isView) && <FormAdd />}
      </Box>
    </>
  );
};

export default Departments;
