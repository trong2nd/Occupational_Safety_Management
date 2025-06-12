"use client";
import { Box, Typography } from "@mui/material";
import React, { useRef } from "react";
import { IoMdClose } from "react-icons/io";
import Draggable from "react-draggable";
import { DepartmentService } from "@libs/Antoanvesinhlaodong/services/DepartmentService";
import DeleteDialogs from "@libs/Antoanvesinhlaodong/components/Department/Form/Popup/DeleteDialogs";
import { usePathname } from "next/navigation";
import RoleService from "@libs/Antoanvesinhlaodong/services/RoleService";
import UserService from "@libs/Antoanvesinhlaodong/services/UserService";
interface PopUpProps {
  selectedIds: string[];
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  onDeleted: () => void;
}

const PopUp: React.FC<PopUpProps> = ({
  selectedIds,
  setSelectedIds,
  onDeleted,
}) => {
  const boxSx = {
    position: "absolute",
    top: "calc(96%)",
    left: "calc(50%)",
    zIndex: 1300,
    cursor: "move",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 2,
    backgroundColor: "var(--text-primary)",
    borderRadius: 1,
    boxShadow: 3,
    userSelect: "none", // tránh chọn text khi kéo
  };

  const typographySx = {
    width: "40px",
    height: "37px",
    backgroundColor: "var(--primary)",
    borderTopLeftRadius: "4px",
    borderBottomLeftRadius: "4px",
    boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "var(--text-primary)",
  };

  const nodeRef = useRef<HTMLElement>(null); // CHỈ 1 ref duy nhất

  const pathname = usePathname(); // ví dụ "/dashboard/roles"

  const isRoles =
    pathname === "/dashboard/roles" || pathname.startsWith("/dashboard/roles/");

  const isDepartment =
    pathname === "/dashboard/departments" ||
    pathname.startsWith("/dashboard/departments/");

  const isUsers =
    pathname === "/dashboard/users" || pathname.startsWith("/dashboard/users/");

  const handleDelete = async (idsToDelete: string[]) => {
    try {
      // console.log("Deleting:", JSON.stringify(idsToDelete));

      let res;

      if (isDepartment) {
        console.log("Deleting:", JSON.stringify(idsToDelete));
        res = await DepartmentService.delete(idsToDelete);
      }

      if (isRoles) {
        res = await RoleService.delete(idsToDelete);
      }

      if (isUsers) {
        res = await UserService.delete(idsToDelete);
      }

      if (res) {
        // Xóa thành công: cập nhật lại danh sách selectedIds
        setSelectedIds((prev) =>
          prev.filter((id) => !idsToDelete.includes(id))
        );

        onDeleted();
      }
    } catch (error) {
      console.error("Lỗi khi xóa:", error);
      alert("Đã xảy ra lỗi khi xóa!");
    }
  };

  if (selectedIds.length === 0) return null;

  return (
    <Draggable nodeRef={nodeRef} bounds="body">
      <Box ref={nodeRef as React.Ref<HTMLDivElement>} sx={boxSx}>
        <Typography sx={typographySx}>{selectedIds.length}</Typography>
        <Typography
          sx={{ display: "flex", alignItems: "center", fontSize: "14px" }}
        >
          dữ liệu được chọn
        </Typography>

        <DeleteDialogs handelDelete={() => handleDelete(selectedIds)} />
        <IoMdClose
          onClick={() => setSelectedIds([])}
          className="w-[24px] h-[24px] flex items-center justify-center cursor-pointer hover:text-gray-500"
        />
      </Box>
    </Draggable>
  );
};

export default PopUp;
