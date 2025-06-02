"use client";

import Header from "@libs/Antoanvesinhlaodong/components/User/Header/Header";
import { Box } from "@mui/material";
import React, { useState } from "react";
import { boxSx } from "../role/Role";
import { UserModel } from "@libs/shared/core/models/user/user.model";
import Content from "@libs/Antoanvesinhlaodong/components/User/Content/Content";

const User = () => {
  const [users, setUsers] = useState<UserModel[]>([]);
  const [page, setPage] = useState<number>(0);
  const [refreshFlag, setRefreshFlag] = useState(false);

  console.log(users);
  return (
    <>
      <Box sx={boxSx}>
        <Header
          onCreateSuccess={(newUser) => {
            setUsers((prev) => [newUser, ...prev]);
            setPage(0);
            setRefreshFlag((f) => !f);
          }}
        />
        <Content page={page} setPage={setPage} refreshFlag={refreshFlag} />
      </Box>
    </>
  );
};

export default User;
