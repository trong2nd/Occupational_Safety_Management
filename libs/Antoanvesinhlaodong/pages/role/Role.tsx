"use client";
import LoadingScreen from "@libs/Antoanvesinhlaodong/components/Dialog/LoadingScreen";
import Content from "@libs/Antoanvesinhlaodong/components/Roles/content/Content";
import Header from "@libs/Antoanvesinhlaodong/components/Roles/Header/Header";
import { useAuth } from "@libs/Antoanvesinhlaodong/Context/AuthContext";
import RoleService from "@libs/Antoanvesinhlaodong/services/RoleService";
import { RoleModel } from "@libs/shared/core/models/role/role.model";
import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";

export const boxSx = {
  width: "100%",
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};
const Role = () => {
  const [roles, setRoles] = useState<RoleModel[]>([]);
  const [refreshFlag, setRefreshFlag] = useState(false);
  const [page, setPage] = useState<number>(0);

  const { isLoading } = useAuth();

  useEffect(() => {
    (async () => {
      const res = await RoleService.search({ page: 1, limit: 10 });
      setRoles(res.items);
    })();
  }, []);

  return (
    <LoadingScreen isLoading={isLoading}>
      <Box sx={boxSx}>
        <Header
          onCreateSuccess={(newRole) => {
            setRoles((prev) => [newRole, ...prev]);
            setPage(0);
            setRefreshFlag((f) => !f);
          }}
        />
        <Content
          page={page}
          setPage={setPage}
          roles={roles}
          setRoles={setRoles}
          refreshFlag={refreshFlag}
        />
      </Box>
    </LoadingScreen>
  );
};

export default Role;
