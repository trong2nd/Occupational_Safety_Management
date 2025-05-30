import axios from "axios";
import { RoleModel } from "@libs/shared/core/models/role/role.model";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { RoleFilterModel } from "@libs/shared/core/models/role/role-filter.model";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const RoleService = {
  getAll: async (): Promise<RoleModel[]> => {
    try {
      const response = await axios.get(`${API_URL}/api/roles`);
      console.log(response.data);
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
      // Lấy page từ filters, nếu undefined thì mặc định 1
      const pageFromUI = filters.page ?? 1;
      // Chuyển 1-based → 0-based
      const pageIndex = pageFromUI > 1 ? pageFromUI - 1 : 1;

      // Tạo params, loại bỏ undefined
      const paramsCleaned = Object.fromEntries(
        Object.entries({
          ...filters,
          page: pageIndex,
        }).filter(([v]) => v !== undefined)
      );

      const response = await axios.get<PageResponse<RoleModel>>(
        `${API_URL}/api/roles/search`,
        { params: paramsCleaned }
      );

      const roles: RoleModel[] = response.data.items;

      const pageResponse: PageResponse<RoleModel> = {
        items: roles,
        page: pageIndex + 1,
        limit: response.data.limit,
        totalPages: response.data.totalPages,
        totalItems: response.data.totalItems,
      };

      return pageResponse;
    } catch (error) {
      console.error("Failed to fetch roles:", error);
      return {
        items: [],
        page: 1,
        limit: 10,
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
};

export default RoleService;
