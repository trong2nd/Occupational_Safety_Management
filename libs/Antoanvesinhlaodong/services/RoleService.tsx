"use client";
import { axiosInstance } from "@libs/Antoanvesinhlaodong/services/api/axiosInstance";

import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { RoleModel } from "@libs/shared/core/models/role/role.model";
import { RoleFilterModel } from "@libs/shared/core/models/role/role-filter.model";
import { CreateRoleModel } from "@libs/shared/core/models/role/create-role.model";
import { UpdateRoleModel } from "@libs/shared/core/models/role/update-role.model";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const RoleService = {
  getAll: async (): Promise<RoleModel[]> => {
    try {
      const response = await axiosInstance.get(`${API_URL}/api/roles`);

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
      const pageFromUI = filters.page ?? 1;

      const params = Object.fromEntries(
        Object.entries({
          ...filters,
          page: pageFromUI,
        }).filter(([, val]) => val !== undefined)
      );

      const response = await axiosInstance.get<PageResponse<RoleModel>>(
        `${API_URL}/api/roles/search`,
        {
          params,
        }
      );

      return {
        items: response.data.items,
        page: response.data.page,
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
      await axiosInstance.delete(`${API_URL}/api/roles`, {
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
      const response = await axiosInstance.post(
        `${API_URL}/api/roles/check-code`,
        {
          code: code,
        }
      );
      return response.data;
    } catch (error) {
      console.error("Failed to check code:", error);
      return false;
    }
  },
  getById: async (id: string): Promise<RoleModel | null> => {
    try {
      const response = await axiosInstance.get(`${API_URL}/api/roles/${id}`);
      return response.data;
    } catch (error) {
      console.error("Failed to get role with id:", error);
      return null;
    }
  },
  create: async (data: CreateRoleModel): Promise<RoleModel | null> => {
    try {
      const response = await axiosInstance.post(`${API_URL}/api/roles`, data);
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
      const response = await axiosInstance.put(
        `${API_URL}/api/roles/${id}`,
        data
      );
      return response.data;
    } catch (error) {
      console.error("Failed to update role:", error);
      return null;
    }
  },
};

export default RoleService;
