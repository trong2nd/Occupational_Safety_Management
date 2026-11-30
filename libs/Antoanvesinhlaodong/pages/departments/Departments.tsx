"use client";

import { useParams } from "next/navigation";
import { Box } from "@mui/material";
import { boxSx } from "../role/Role";
import ManageDepartment from "@libs/Antoanvesinhlaodong/components/Departments/Manager/ManageDepartment";
import FormAdd from "@libs/Antoanvesinhlaodong/components/Departments/Form/FormAdd";
import { Suspense } from "react";

const Departments = () => {
  const { pageType } = useParams<{ pageType?: string }>();
  const isActionPage = ["add", "confirm", "view", "edit"].includes(
    pageType ?? ""
  );

  return (
    <>
      <Box sx={boxSx}>
        <Suspense fallback={<div>Đang tải...</div>}>
          {!isActionPage && <ManageDepartment />}
          {isActionPage && <FormAdd />}
        </Suspense>
      </Box>
    </>
  );
};

export default Departments;
