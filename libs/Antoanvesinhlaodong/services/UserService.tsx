"use client";
import axios from "axios";

import { UserModel } from "@libs/shared/core/models/user/user.model";
import { CreateUserModel } from "@libs/shared/core/models/user/create-user.model";
import { UpdateUserModel } from "@libs/shared/core/models/user/update-user.model";
import { UserFilterModel } from "@libs/shared/core/models/user/user-filter.model";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { ChangePwUserModel } from "@libs/shared/core/models/user/change-pw-user.model";
import { ImportResponse } from "@libs/shared/core/models/import/import-response.model";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const UserService = {
  getAll: async (): Promise<UserModel[]> => {
    try {
      const response = await axios.get(`${API_URL}/api/users`);

      // console.table(response.data);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch users:", error);
      return [];
    }
  },
  getById: async (id: string): Promise<UserModel> => {
    try {
      const response = await axios.get(`${API_URL}/api/users/${id}`);
      // console.log(response);
      return response.data;
    } catch (error) {
      console.error("Failed to get user by Id", error);
      return {} as UserModel;
    }
  },
  create: async (data: CreateUserModel): Promise<UserModel> => {
    try {
      const response = await axios.post(`${API_URL}/api/users`, data);
      return response.data;
    } catch (error) {
      console.error("Failed to create user:", error);
      return {} as UserModel;
    }
  },
  checkEmail: async (email: string): Promise<boolean> => {
    try {
      const response = await axios.post(`${API_URL}/api/users/check-email`, {
        email: email,
      });

      console.log(response.data);

      return response.data;
    } catch (error) {
      console.error("Failed to check email", error);
      return false;
    }
  },
  checkAccount: async (account: string): Promise<boolean> => {
    try {
      const response = await axios.post(`${API_URL}/api/users/check-account`, {
        account: account,
      });

      // console.log(response.data);

      return response.data;
    } catch (error) {
      console.error("Failed to check  account", error);
      return false;
    }
  },
  update: async (
    id: string,
    update: UpdateUserModel
  ): Promise<UpdateUserModel> => {
    try {
      const response = await axios.put(`${API_URL}/api/users/${id}`, update);

      return response.data;
    } catch (error) {
      console.error("Failed to update user", error);
      return {} as UpdateUserModel;
    }
  },
  active: async (id: string): Promise<boolean> => {
    try {
      const response = await axios.put(`${API_URL}/api/users/${id}/active`);

      // console.log("active");
      return response.data;
    } catch (error) {
      console.error("Failed to active ", error);
      return false;
    }
  },
  resetPassword: async (id: string): Promise<ChangePwUserModel> => {
    try {
      const response = await axios.put(
        `${API_URL}/api/users/${id}/reset-password`
      );

      console.log(response.data.newPassword);
      return response.data.newPassword;
    } catch (error) {
      console.error("Failed to reset password ", error);
      return { newPassword: "" };
    }
  },
  delete: async (selectedIds: string[]): Promise<boolean> => {
    try {
      await axios.delete(`${API_URL}/api/users`, {
        data: { ids: selectedIds },
      });
      return true;
    } catch (error) {
      console.error("Failed to delete user", error);
      return false;
    }
  },

  search: async (filter: UserFilterModel): Promise<PageResponse<UserModel>> => {
    try {
      const pageFromUI = filter.page ?? 1;

      const params = Object.fromEntries(
        Object.entries({
          ...filter,
          page: pageFromUI,
        }).filter(([, val]) => val !== undefined)
      );

      const response = await axios.get<PageResponse<UserModel>>(
        `${API_URL}/api/users/search`,
        {
          params,
        }
      );
      return response.data;
    } catch (error) {
      console.error("Failed to search user", error);
      return {} as PageResponse<UserModel>;
    }
  },

  importExcel: async (file: File): Promise<ImportResponse> => {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await axios.post(
        `${API_URL}/api/users/import/excel`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // console.log(response.data);

      return response.data;
    } catch (error) {
      console.error("Failed to import Excel file", error);
      return {
        statusCode: 500,
        data: {
          totalProcessed: 0,
          failed: 0,
          success: 0,
          errors: [],
        },
      } as ImportResponse;
    }
  },

  exportExcel: async (selectedIds: string[]): Promise<boolean> => {
    // console.log(selectedIds);
    try {
      const response = await axios.get(`${API_URL}/api/users/export/excel`, {
        params: { ids: selectedIds }, // gửi danh sách id như query string
        paramsSerializer: (params) => {
          // Tùy backend, nếu nó nhận kiểu: ?ids=1&ids=2&ids=3
          return params.ids.map((id: string) => `ids=${id}`).join("&");
        },
        responseType: "blob",
      });

      const blob = new Blob([response.data], {
        type: response.headers["content-type"],
      });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;

      const contentDisposition = response.headers["content-disposition"];
      const fileNameMatch = contentDisposition?.match(/filename="?(.+)"?/);
      const fileName =
        fileNameMatch?.[1] || `users${new Date().getTime()}.xlsx`;

      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      console.log(response.data);

      return true;
    } catch (error) {
      console.error("Failed to export Excel file:", error);
      return false;
    }
  },
  // exportExcel: async (filter: {
  //   page: number;
  //   limit: number;
  //   sortBy: string;
  //   sortOrder: string;
  //   fullName?: string;
  //   account: string;
  //   email: string;
  //   jobTitle?: string;
  //   roleId: string;
  //   active: boolean;
  // }): Promise<Blob | null> => {
  //   try {
  //     const query = qs.stringify(filter, { skipNulls: true });

  //     const response = await axios.get(
  //       `${API_URL}/api/users/export/excel?${query}`,
  //       {
  //         responseType: "blob", // Nhận về file
  //       }
  //     );

  //     return response.data; // File dạng blob
  //   } catch (error) {
  //     console.error("Failed to export Excel", error);
  //     return null;
  //   }
  // },
};

export default UserService;

// const handleExport = async () => {
//   const blob = await UserService.exportExcel({
//     page: 1,
//     limit: 100,
//     sortBy: "fullName",
//     sortOrder: "asc",
//     fullName: "",
//     account: "",
//     email: "",
//     jobTitle: "",
//     roleId: "some-role-id",
//     active: true,
//   });

//   if (blob) {
//     const url = window.URL.createObjectURL(new Blob([blob]));
//     const link = document.createElement("a");
//     link.href = url;
//     link.setAttribute("download", "users.xlsx");
//     document.body.appendChild(link);
//     link.click();
//     link.remove();
//   } else {
//     alert("Export thất bại!");
//   }
// };
