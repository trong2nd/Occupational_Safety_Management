import { axiosInstance } from "@libs/Antoanvesinhlaodong/services/api/axiosInstance";

import { DepartmentModel } from "@libs/shared/core/models/department/department.model";
import { CreateDepartmentModel } from "@libs/shared/core/models/department/create-department.model";
import { DepartmentFilterModel } from "@libs/shared/core/models/department/department-filter.model";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { UpdateDepartmentModel } from "@libs/shared/core/models/department/update-department.model";
import { FileResponseModel } from "@libs/shared/core/models/file/file-response.model";

import { ImportResponse } from "@libs/shared/core/models/import/import-response.model";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const DepartmentService = {
  getAll: async (): Promise<DepartmentModel[] | null> => {
    try {
      const response = await axiosInstance.get(`${API_URL}/api/departments`);

      const departments: DepartmentModel[] = response.data;

      // console.table(departments);
      return departments;
    } catch (error) {
      console.error("Failed to fetch departments:", error);
      return null;
    }
  },
  delete: async (selectedIds: string[]): Promise<boolean> => {
    try {
      await axiosInstance.delete(`${API_URL}/api/departments`, {
        data: { ids: selectedIds },
      });

      return true;
    } catch (error) {
      console.error("Failed to delete department:", error);
      return false;
    }
  },
  create: async (
    data: CreateDepartmentModel
  ): Promise<CreateDepartmentModel | null> => {
    console.log(data);

    try {
      const response = await axiosInstance.post(
        `${API_URL}/api/departments`,
        data
      );
      return response.data;
    } catch (error) {
      console.error("Failed to create department:", error);
      return null;
    }
  },
  update: async (id: string, data: UpdateDepartmentModel): Promise<boolean> => {
    try {
      console.log(JSON.stringify(data));
      await axiosInstance.put(`${API_URL}/api/departments/${id}`, data);
      return true;
    } catch (error) {
      console.error(`Failed to update department with id ${id}:`, error);
      return false;
    }
  },

  import: async (file: File): Promise<ImportResponse> => {
    try {
      const formData = new FormData();

      formData.append("file", file);

      const response = await axiosInstance.post(
        `${API_URL}/api/departments/import/excel`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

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

  exportExcel: async (selectedIds: string[]): Promise<void> => {
    try {
      const response = await axiosInstance.get(
        `${API_URL}/api/departments/export/excel`,
        {
          params: { ids: selectedIds }, // gửi danh sách id như query string
          paramsSerializer: (params) => {
            // Tùy backend, nếu nó nhận kiểu: ?ids=1&ids=2&ids=3
            return params.ids.map((id: string) => `ids=${id}`).join("&");
          },
          responseType: "blob",
        }
      );

      const blob = new Blob([response.data], {
        type: response.headers["content-type"],
      });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;

      const contentDisposition = response.headers["content-disposition"];
      const fileNameMatch = contentDisposition?.match(/filename="?(.+)"?/);
      const fileName = fileNameMatch?.[1] || "departments.xlsx";

      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Failed to export Excel file:", error);
      alert("Xuất Excel thất bại!");
    }
  },
  export: async (filters: DepartmentFilterModel): Promise<boolean> => {
    try {
      const pageFromUI = filters.page ?? 1;

      const params = Object.fromEntries(
        Object.entries({
          ...filters,
          page: pageFromUI,
        }).filter(([, val]) => val !== undefined)
      );

      const response = await axiosInstance.get(
        `${API_URL}/api/departments/export/excel`,
        {
          params: params,
          paramsSerializer: (params) => {
            return Object.entries(params)
              .map(([key, value]) => {
                if (Array.isArray(value)) {
                  return value
                    .map((v) => `${key}=${encodeURIComponent(v)}`)
                    .join("&");
                }
                return `${key}=${encodeURIComponent(value as string)}`;
              })
              .join("&");
          },
          responseType: "blob",
        }
      );

      const blob = new Blob([response.data], {
        type: response.headers["content-type"],
      });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;

      const contentDisposition = response.headers["content-disposition"];
      const fileNameMatch = contentDisposition?.match(/filename="?(.+)"?/);
      const fileName =
        fileNameMatch?.[1] || `departments_export-${new Date().getTime()}.xlsx`;

      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      return true;
    } catch (error) {
      console.error("Failed to export Excel file:", error);
      return false;
    }
  },

  activate: async (id: string): Promise<boolean> => {
    try {
      await axiosInstance.put(`${API_URL}/api/departments/${id}/active`);
      return true;
    } catch (error) {
      console.error(`Failed to activate department with id ${id}:`, error);
      return false;
    }
  },
  search: async (
    filters: DepartmentFilterModel
  ): Promise<PageResponse<DepartmentModel>> => {
    try {
      const paramsCleaned = Object.fromEntries(
        Object.entries({
          ...filters,
          page: filters.page ?? 1,
        }).filter(([v]) => v !== undefined)
      );

      const response = await axiosInstance.get<PageResponse<DepartmentModel>>(
        `${API_URL}/api/departments/search`,
        {
          params: paramsCleaned,
        }
      );

      // console.log(response.data);
      return response.data;
    } catch (error) {
      console.error("Failed to search departments:", error);
      return {
        items: [],
        page: 1,
        limit: 10,
        totalPages: 1,
        totalItems: 0,
      };
    }
  },

  getById: async (id: string): Promise<DepartmentModel | null> => {
    try {
      const response = await axiosInstance.get(
        `${API_URL}/api/departments/${id}`
      );

      const departmentModel: DepartmentModel = response.data;
      return departmentModel;
    } catch (error) {
      console.error(`Failed to get department with id ${id}:`, error);
      return null;
    }
  },
  checkTaxCode: async (taxCode: string): Promise<boolean> => {
    try {
      const response = await axiosInstance.post(
        `${API_URL}/api/departments/check-tax-form`,
        {
          taxForm: taxCode,
        }
      );

      return response.data;
    } catch (error) {
      console.error("Failed to check tax code:", error);
      return false;
    }
  },
  checkEmail: async (email: string): Promise<boolean> => {
    try {
      const response = await axiosInstance.post(
        `${API_URL}/api/departments/check-email`,
        {
          email: email,
        }
      );

      return response.data;
    } catch (error) {
      console.error("Failed to check email:", error);
      return false;
    }
  },
  uploadFile: async (file: File): Promise<FileResponseModel> => {
    const formData = new FormData();

    formData.append("file", file, file.name);

    try {
      const response = await axiosInstance.post<FileResponseModel>(
        `${API_URL}/api/storage/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(response.data);

      return new FileResponseModel(response.data.name, response.data.url);
    } catch (error) {
      console.error("📦 File upload failed:", error);
      return new FileResponseModel("", "");
    }
  },
  uploadFileUser: async (file: File): Promise<FileResponseModel> => {
    console.log(file);

    const formData = new FormData();

    formData.append("file", file, file.name);

    // Debug FormData đúng cách
    for (const pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }
    try {
      const response = await axiosInstance.post<FileResponseModel>(
        `${API_URL}/api/storage/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log(response.data);

      return new FileResponseModel(response.data.name, response.data.url);
    } catch (error) {
      console.error("📦 File upload failed:", error);
      return new FileResponseModel("", "");
    }
  },
};
