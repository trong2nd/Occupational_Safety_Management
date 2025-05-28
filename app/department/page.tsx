"use client";
import useProtectPage from "@libs/core/hooks/useProtectPage";
import Deapartment from "@pages/department/Department";

const DeapartmentPage = () => {
  useProtectPage();
  return <Deapartment />;
};

export default DeapartmentPage;
