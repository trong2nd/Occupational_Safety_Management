"use client";

import Sibar from "@libs/components/Sidebar/Sidebar";
// import AddDepartment from "@libs/Antoanvesinhlaodong/components/Department/include/Form/FormAdd/AddDepartment";
import BusinessInfoForm from "@libs/components/Department/include/Form/FormInformation/BusinessInfoForm";

const DepartmentPage = () => {
  return (
    <>
      <div className="flex justify-between items-start">
        <Sibar />
        {/* <ManageDepartment /> */}
        {/* <AddDepartment /> */}
        <BusinessInfoForm />
      </div>
    </>
  );
};

export default DepartmentPage;
