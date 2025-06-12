"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export const useProtectPage = () => {
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get("accessToken");
    if (!token) {
      router.push("/login");
    } else {
      const currentPath = window.location.pathname;
      const isDashboardPage = currentPath.startsWith("/dashboard");

      if (!isDashboardPage) {
        console.log("isDashboardPage", isDashboardPage);
        router.push("/dashboard/departments");
      }
    }
  }, []);
};

export default useProtectPage;
