import { axiosInstance } from "@libs/Antoanvesinhlaodong/services/api/axiosInstance";

import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { PermissionFilterModel } from "@libs/shared/core/models/permission/permission-filter.model";
import { PermissionModel } from "@libs/shared/core/models/permission/permission.model";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const PermissionService = {
  getAll: async (): Promise<PermissionModel[] | []> => {
    try {
      const response = await axiosInstance.get(`${API_URL}/api/permissions`);

      const permissions: PermissionModel[] = response.data;
      return permissions;
    } catch (error) {
      console.error("Failed to fetch permissions:", error);
      return [];
    }
  },
  search: async (
    filter: PermissionFilterModel = new PermissionFilterModel(1, 10)
  ): Promise<PageResponse<PermissionModel>> => {
    try {
      const pageFromUI = filter.page ?? 1;

      const paramsCleaned = Object.fromEntries(
        Object.entries({
          ...filter,
          page: pageFromUI,
        }).filter(([v]) => v !== undefined)
      );

      const response = await axiosInstance.get<PageResponse<PermissionModel>>(
        `${API_URL}/api/permissions/search`,
        {
          params: paramsCleaned,
        }
      );

      const permissions: PermissionModel[] = response.data.items;

      const pageResponse: PageResponse<PermissionModel> = {
        items: permissions,
        page: response.data.page,
        limit: response.data.limit,
        totalPages: response.data.totalPages,
        totalItems: response.data.totalItems,
      };

      return pageResponse;
    } catch (error) {
      console.error("Failed to fetch permissions:", error);
      return {
        items: [],
        page: 1,
        limit: filter.limit ?? 10,
        totalPages: 1,
        totalItems: 0,
      };
    }
  },
};

export default PermissionService;
