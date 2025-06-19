"use client";

import { axiosInstance } from "@libs/Antoanvesinhlaodong/services/api/axiosInstance";

import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { ReportDetailModel } from "@libs/shared/core/models/report/report-detail.model";
import { ReportFilterModel } from "@libs/shared/core/models/report/report-filter.model";
import { ReportEveryModel } from "../../shared/core/models/report/report-every.mode";
// import { ReportModel } from "@libs/shared/core/models/report/report.model";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const ReportService = {
  getDetail: async (id: string): Promise<ReportDetailModel> => {
    try {
      const response = await axiosInstance.get(
        `${API_URL}/api/reports/${id}/detail`
      );

      return response.data;
    } catch (error) {
      console.error("Failed to get user by Id", error);
      return {} as ReportDetailModel;
    }
  },
  search: async (
    filter: ReportFilterModel
  ): Promise<PageResponse<ReportEveryModel>> => {
    try {
      const pageFromUI = filter.page ?? 1;

      const params = Object.fromEntries(
        Object.entries({
          ...filter,
          page: pageFromUI,
        }).filter(([, val]) => val !== undefined)
      );

      const response = await axiosInstance.get<PageResponse<ReportEveryModel>>(
        `${API_URL}/api/reports/search`,
        {
          params,
        }
      );
      return response.data;
    } catch (error) {
      console.error("Failed to search user", error);
      return {} as PageResponse<ReportEveryModel>;
    }
  },

  submit: async (id: string) => {
    try {
      const response = await axiosInstance.put(
        `${API_URL}/api/reports/detail/${id}/submit`
      );

      return response.data;
    } catch (error) {
      console.error("Failed to get user by Id", error);
      return false;
    }
  },
  update: async (id: string): Promise<boolean> => {
    try {
      await axiosInstance.put(`${API_URL}/api/reports/detail/${id}/update`);
      return true;
    } catch (error) {
      console.error(`Failed to update report with id ${id}:`, error);
      return false;
    }
  },
  years: async (): Promise<string[]> => {
    try {
      const response = await axiosInstance.get(`${API_URL}/api/reports/years`);
      return response.data;
    } catch (error) {
      console.error("Failed to get user by Id", error);
      return [];
    }
  },
};

export default ReportService;
