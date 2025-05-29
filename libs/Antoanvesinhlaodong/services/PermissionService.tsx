import { PermissionModel } from "@libs/shared/core/models/permission/permission.model";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const PermissionService = {
  getAll: async (): Promise<PermissionModel[] | []> => {
    try {
      const response = await axios.get(`${API_URL}/api/permissions`);

      const permissions: PermissionModel[] = response.data;
      return permissions;
    } catch (error) {
      console.error("Failed to fetch permissions:", error);
      return [];
    }
  },
};

export default PermissionService;
