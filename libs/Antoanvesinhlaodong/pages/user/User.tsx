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

  // console.log(users ?? "");
  return (
    <>
      <Box sx={boxSx}>
        <Header
          onCreateSuccess={(newUser) => {
            setUsers((prev) => [newUser, ...(prev || [])]);
            setPage(0);
            setRefreshFlag((f) => !f);
          }}
          onImportSuccess={(users: UserModel[]) => {
            setUsers(users);
            setPage(0);
            setRefreshFlag((f) => !f);
          }}
        />
        <Content
          page={page}
          setPage={setPage}
          refreshFlag={refreshFlag}
          users={users}
          setUsers={setUsers}
          onSaveSuccess={(newUser) => {
            if (newUser) {
              setUsers((prevUsers) => {
                const existingUserIndex = prevUsers.findIndex(
                  (user) => user.id === newUser.id
                );

                if (existingUserIndex !== -1) {
                  const updatedUsers = [...prevUsers];
                  updatedUsers[existingUserIndex] = newUser;
                  return updatedUsers;
                } else {
                  return [newUser, ...(prevUsers || [])];
                }
              });
              setPage(0);
              setRefreshFlag((f) => !f);
            }
          }}
        />
      </Box>
    </>
  );
};

export default User;
