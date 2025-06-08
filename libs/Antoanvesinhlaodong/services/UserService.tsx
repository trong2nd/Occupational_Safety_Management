import axios from "axios";

import { UserModel } from "@libs/shared/core/models/user/user.model";
import { CreateUserModel } from "@libs/shared/core/models/user/create-user.model";
import { UpdateUserModel } from "@libs/shared/core/models/user/update-user.model";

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
  resetPassword: async (id: string): Promise<{ newPassword: string }> => {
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
};

export default UserService;
