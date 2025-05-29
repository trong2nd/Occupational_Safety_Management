"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export const useProtectPage = () => {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else {
      // Nếu đang ở trang gốc hoặc trang không hợp lệ, chuyển về dashboard
      const currentPath = window.location.pathname;
      const isDashboardPage = currentPath.startsWith("/dashboard");

      if (!isDashboardPage) {
        router.push("/dashboard/department"); // Đây là trang mặc định cho user đăng nhập
      }
    }
  }, []);
};

export default useProtectPage;
