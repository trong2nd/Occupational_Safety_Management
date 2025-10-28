import { Suspense } from "react";
import Departments from "@libs/Antoanvesinhlaodong/pages/departments/Departments";

export default function DepartmentPage() {
  return (
    <Suspense fallback={<div>Đang tải...</div>}>
      <Departments />
    </Suspense>
  );
}
