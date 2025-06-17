"use client";

import { axiosInstance } from "@libs/Antoanvesinhlaodong/services/api/axiosInstance";

import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { ReportConfigFilterModel } from "@libs/shared/core/models/report-config/report-config-filter.model";
import { ReportConfigModel } from "@libs/shared/core/models/report-config/report-config.model";
import { CreateReportConfigModel } from "@libs/shared/core/models/report-config/create-report-config.model";
import { UpdateReportConfigModel } from "@libs/shared/core/models/report-config/update-report-config.model";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const ReportConfigService = {
  getAll: async (): Promise<ReportConfigModel[]> => {
    try {
      const response = await axiosInstance.get(`${API_URL}/api/report-configs`);

      console.table(response);

      return response.data;
    } catch (error) {
      console.error("Fail to get all report", error);
      return [];
    }
  },
  getById: async (id: string): Promise<ReportConfigModel> => {
    try {
      const response = await axiosInstance.get(
        `${API_URL}/api/report-configs/${id}`
      );
      console.log(response);
      return response.data;
    } catch (error) {
      console.error("Failed to get user by Id", error);
      return {} as ReportConfigModel;
    }
  },
  create: async (data: CreateReportConfigModel): Promise<ReportConfigModel> => {
    try {
      const response = await axiosInstance.post(
        `${API_URL}/api/report-configs`,
        data
      );
      console.table(response);
      return response.data;
    } catch (error) {
      console.error("Failed to create user:", error);
      return {} as ReportConfigModel;
    }
  },
  checkYear: async (year: number): Promise<boolean> => {
    try {
      const response = await axiosInstance.post(
        `${API_URL}/api/report-configs/check-year`,
        {
          year: year,
        }
      );

      console.log(response.data);
      return response.data;
    } catch (error) {
      console.error("Failed to check year", error);
      return false;
    }
  },
  update: async (
    id: string,
    data: UpdateReportConfigModel
  ): Promise<ReportConfigModel> => {
    try {
      const response = await axiosInstance.put(
        `${API_URL}/api/report-configs/${id}`,
        data
      );
      // console.table(response);
      return response.data;
    } catch (error) {
      console.error("Failed to update user:", error);
      return {} as ReportConfigModel;
    }
  },
  active: async (id: string): Promise<boolean> => {
    try {
      const response = await axiosInstance.put(
        `${API_URL}/api/report-configs/${id}/active`
      );

      console.log("active");
      return response.data;
    } catch (error) {
      console.error("Failed to active ", error);
      return false;
    }
  },

  search: async (
    filter: ReportConfigFilterModel
  ): Promise<PageResponse<ReportConfigModel>> => {
    try {
      const pageFromUI = filter.page ?? 1;

      const params = Object.fromEntries(
        Object.entries({
          ...filter,
          page: pageFromUI,
        }).filter(([, val]) => val !== undefined)
      );

      const response = await axiosInstance.get<PageResponse<ReportConfigModel>>(
        `${API_URL}/api/report-configs/search`,
        {
          params,
        }
      );
      return response.data;
    } catch (error) {
      console.error("Failed to search user", error);
      return {} as PageResponse<ReportConfigModel>;
    }
  },
};

export default ReportConfigService;
