import axios from "axios";
import { DepartmentModel } from "@libs/shared/core/models/department/department.model";
import { CreateDepartmentModel } from "@libs/shared/core/models/department/create-department.model";
import { DepartmentFilterModel } from "@libs/shared/core/models/department/department-filter.model";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { UpdateDepartmentModel } from "@libs/shared/core/models/department/update-department.model";
// import { FileModel } from "@libs/shared/core/models/file/file.model";
import { FileResponseModel } from "@libs/shared/core/models/file/file-response.model";
import Cookies from "js-cookie";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const TOKEN = Cookies.get("accessToken");

export const DepartmentService = {
  getAll: async (): Promise<DepartmentModel[] | null> => {
    try {
      const response = await axios.get(`${API_URL}/api/departments`);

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
      await axios.delete(`${API_URL}/api/departments`, {
        headers: {
          Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
        },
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
      const response = await axios.post(`${API_URL}/api/departments`, data, {
        headers: {
          Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Failed to create department:", error);
      return null;
    }
  },
  update: async (id: string, data: UpdateDepartmentModel): Promise<boolean> => {
    try {
      console.log(JSON.stringify(data));
      await axios.put(
        `${API_URL}/api/departments/${id}`,
        {
          data,
        },
        {
          headers: {
            Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
          },
        }
      );
      return true;
    } catch (error) {
      console.error(`Failed to update department with id ${id}:`, error);
      return false;
    }
  },

  import: async (file: File): Promise<boolean> => {
    try {
      // Create a new FormData object to send the file
      const formData = new FormData();
      // Append the file to the FormData object.
      // The key 'file' should match what your backend expects for the file upload.
      formData.append("file", file);

      // Make a POST request to the import API endpoint
      const response = await axios.post(
        `${API_URL}/api/departments/import/excel`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
          },
        }
      );

      // Check if the response indicates success (e.g., status 200, 201)
      // You might want to add more specific checks based on your backend's response structure.
      if (response.status === 200 || response.status === 201) {
        console.log("File imported successfully:", response.data);
        return true;
      } else {
        console.error(
          "File import failed with status:",
          response.status,
          response.data
        );
        return false;
      }
    } catch (error) {
      console.error("Failed to import file:", error);
      return false;
    }
  },

  exportExcel: async (selectedIds: string[]): Promise<void> => {
    try {
      const response = await axios.get(
        `${API_URL}/api/departments/export/excel`,
        {
          params: { ids: selectedIds }, // gửi danh sách id như query string
          paramsSerializer: (params) => {
            // Tùy backend, nếu nó nhận kiểu: ?ids=1&ids=2&ids=3
            return params.ids.map((id: string) => `ids=${id}`).join("&");
          },
          responseType: "blob",
          headers: {
            Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
          },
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

  activate: async (id: string): Promise<boolean> => {
    try {
      await axios.put(
        `${API_URL}/api/departments/${id}/active`,
        {},
        {
          headers: {
            Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
          },
        }
      );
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
      console.log(filters);
      // Retrieve token from cookies

      // console.log(token);

      // Create params, remove undefined values
      const paramsCleaned = Object.fromEntries(
        Object.entries({
          ...filters,
          page: filters.page ?? 1,
        }).filter(([v]) => v !== undefined)
      );

      // Make API request with Authorization header
      const response = await axios.get<PageResponse<DepartmentModel>>(
        `${API_URL}/api/departments/search`,
        {
          headers: {
            Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
          },
          params: paramsCleaned,
        }
      );

      console.log(response.data);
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
      const response = await axios.get(`${API_URL}/api/departments/${id}`, {
        headers: {
          Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
        },
      });

      const departmentModel: DepartmentModel = response.data;
      return departmentModel;
    } catch (error) {
      console.error(`Failed to get department with id ${id}:`, error);
      return null;
    }
  },
  checkTaxCode: async (taxCode: string): Promise<boolean> => {
    try {
      // console.log(TOKEN);
      const response = await axios.post(
        `${API_URL}/api/departments/check-tax-form`,
        {
          taxForm: taxCode,
        },
        {
          headers: {
            Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
          },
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
      // console.log(TOKEN);
      const response = await axios.post(
        `${API_URL}/api/departments/check-email`,
        {
          email: email,
        },
        {
          headers: {
            Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
          },
        }
      );
      // console.log(response.data);

      return response.data;
    } catch (error) {
      console.error("Failed to check email:", error);
      return false;
    }
  },
  uploadFile: async (file: File): Promise<FileResponseModel> => {
    const formData = new FormData();

    // const blob = new Blob([file.url], { type: "application/octet-stream" });
    formData.append("file", file, file.name);

    try {
      const response = await axios.post<FileResponseModel>(
        `${API_URL}/api/storage/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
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
    const formData = new FormData();
    formData.append("file", file, file.name);

    try {
      const response = await axios.post<FileResponseModel>(
        `${API_URL}/api/storage/upload`,
        {
          formData,
          headers: {
            Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
          },
        }
      );

      if (response.data && response.data.name && response.data.url) {
        return { name: response.data.name, url: response.data.url };
      } else {
        throw new Error("Invalid response data from server.");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorMessage =
          error.response?.data?.message || error.message || "Unknown API error";
        const statusCode = error.response?.status || "N/A";
        throw new Error(
          `File upload failed: ${errorMessage} (Status: ${statusCode})`
        );
      } else {
        throw new Error(
          `An unexpected error occurred: ${(error as Error).message}`
        );
      }
    }
  },
};
