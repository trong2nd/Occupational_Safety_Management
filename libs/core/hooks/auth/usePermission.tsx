import { useContext } from "react";
import AuthContext from "@libs/Antoanvesinhlaodong/Context/AuthContext_1";

export const usePermission = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("AuthContext chưa được cung cấp");

  const { user } = context;

  const hasPermission = (permissionCode: string): boolean => {
    return (
      user?.role?.subPermissions?.some(
        (permission) => permission.code === permissionCode
      ) ?? false
    );
  };

  return { hasPermission };
};

// import { usePermission } from "@/hooks/usePermission";

// const UserPage = () => {
//   const { hasPermission } = usePermission();

//   if (!hasPermission("ADMIN_C_USER_VIEW")) {
//     return <p>Bạn không có quyền truy cập trang này.</p>;
//   }

//   return (
//     <div>
//       <h1>Danh sách người dùng</h1>
//       {/* Nội dung */}
//     </div>
//   );
// };

// {
//   hasPermission("ADMIN_C_USER_CREATE") && (
//     <Button onClick={() => openCreateModal()}>Tạo người dùng</Button>
//   );
// }

// {
//   hasPermission("ADMIN_C_REPORT_VIEW") && <Link href="/report">Báo cáo</Link>;
// }

// import { usePermission } from "@/hooks/usePermission";
// import { useRouter } from "next/navigation";
// import { useEffect } from "react";

// const ProtectedRoute = ({
//   children,
//   permissionCode,
// }: {
//   children: React.ReactNode;
//   permissionCode: string;
// }) => {
//   const { hasPermission } = usePermission();
//   const router = useRouter();

//   useEffect(() => {
//     if (!hasPermission(permissionCode)) {
//       router.push("/403"); // Trang báo lỗi không đủ quyền
//     }
//   }, []);

//   return <>{children}</>;
// };
// <ProtectedRoute permissionCode="ADMIN_C_ROLE_UPDATE">
//   <RoleEditPage />
// </ProtectedRoute>;
