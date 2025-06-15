"use client";
import axios from "axios";
import { RoleModel } from "@libs/shared/core/models/role/role.model";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { RoleFilterModel } from "@libs/shared/core/models/role/role-filter.model";
import { CreateRoleModel } from "@libs/shared/core/models/role/create-role.model";
import { UpdateRoleModel } from "@libs/shared/core/models/role/update-role.model";

import Cookies from "js-cookie";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const TOKEN = Cookies.get("accessToken");

const RoleService = {
  getAll: async (): Promise<RoleModel[]> => {
    try {
      const response = await axios.get(`${API_URL}/api/roles`);

      // console.table(response.data);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch roles:", error);
      return [];
    }
  },
  search: async (
    filters: RoleFilterModel = new RoleFilterModel(1, 10)
  ): Promise<PageResponse<RoleModel>> => {
    try {
      // 1) Lấy page từ filters (đã là 1-based), mặc định = 1
      const pageFromUI = filters.page ?? 1;
      // 2) Giữ nguyên 1-based để gửi lên server
      const params = Object.fromEntries(
        Object.entries({
          ...filters,
          page: pageFromUI,
        }).filter(([, val]) => val !== undefined)
      );

      // 3) Gọi API
      const response = await axios.get<PageResponse<RoleModel>>(
        `${API_URL}/api/roles/search`,
        {
          params,
          headers: {
            Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
          },
        }
      );

      // 4) Trả về PageResponse giữ nguyên page 1-based
      return {
        items: response.data.items,
        page: response.data.page, // 1-based
        limit: response.data.limit,
        totalPages: response.data.totalPages,
        totalItems: response.data.totalItems,
      };
    } catch (error) {
      console.error("Failed to fetch roles:", error);
      return {
        items: [],
        page: 1,
        limit: filters.limit ?? 10,
        totalPages: 1,
        totalItems: 0,
      };
    }
  },
  delete: async (selectedIds: string[]): Promise<boolean> => {
    try {
      await axios.delete(`${API_URL}/api/roles`, {
        data: { ids: selectedIds },
      });

      return true;
    } catch (error) {
      console.error("Failed to delete role:", error);
      return false;
    }
  },
  checkCode: async (code: string): Promise<boolean> => {
    try {
      const response = await axios.post(`${API_URL}/api/roles/check-code`, {
        code: code,
      });
      return response.data;
    } catch (error) {
      console.error("Failed to check code:", error);
      return false;
    }
  },
  getById: async (id: string): Promise<RoleModel | null> => {
    try {
      const response = await axios.get(`${API_URL}/api/roles/${id}`, {
        headers: {
          Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Failed to get role with id:", error);
      return null;
    }
  },
  create: async (data: CreateRoleModel): Promise<RoleModel | null> => {
    try {
      const response = await axios.post(`${API_URL}/api/roles`, data);
      return response.data;
    } catch (error) {
      console.error("Failed to create role:", error);
      return null;
    }
  },
  update: async (
    id: string,
    data: UpdateRoleModel
  ): Promise<RoleModel | null> => {
    try {
      const response = await axios.put(`${API_URL}/api/roles/${id}`, data, {
        headers: {
          Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Failed to update role:", error);
      return null;
    }
  },
};

export default RoleService;
