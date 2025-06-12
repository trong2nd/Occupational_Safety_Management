"use client";

import axios from "axios";
import { ReportModel } from "@libs/shared/core/models/fake/reportconfig/report.model";
import { CreateReportModel } from "@libs/shared/core/models/fake/reportconfig/create-report.model";
import { UpdateReportModel } from "@libs/shared/core/models/fake/reportconfig/update-report.model";
import { ReportFilterModel } from "@libs/shared/core/models/fake/reportconfig/report-filter.model";
import { PageResponse } from "@libs/shared/core/models/page/page-response.model";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const ReportService = {
  getAll: async (): Promise<ReportModel[]> => {
    try {
      const response = await axios.get(`${API_URL}/api/reports`);

      console.table(response);

      return response.data;
    } catch (error) {
      console.error("Fail to get all report", error);
      return [];
    }
  },
  getById: async (id: string): Promise<ReportModel> => {
    try {
      const response = await axios.get(`${API_URL}/api/reports/${id}`);
      console.log(response);
      return response.data;
    } catch (error) {
      console.error("Failed to get user by Id", error);
      return {} as ReportModel;
    }
  },
  create: async (data: CreateReportModel): Promise<ReportModel> => {
    try {
      const response = await axios.post(`${API_URL}/api/reports`, data);
      console.table(response);
      return response.data;
    } catch (error) {
      console.error("Failed to create user:", error);
      return {} as ReportModel;
    }
  },
  checkYear: async (year: number): Promise<boolean> => {
    try {
      const response = await axios.post(`${API_URL}/api/reports/check-year`, {
        year: year,
      });

      console.log(response.data);
      return response.data;
    } catch (error) {
      console.error("Failed to check year", error);
      return false;
    }
  },
  update: async (id: string, data: UpdateReportModel): Promise<ReportModel> => {
    try {
      const response = await axios.put(`${API_URL}/api/reports/${id}`, data);
      console.table(response);
      return response.data;
    } catch (error) {
      console.error("Failed to update user:", error);
      return {} as ReportModel;
    }
  },
  active: async (id: string): Promise<boolean> => {
    try {
      const response = await axios.put(`${API_URL}/api/reports/${id}/active`);

      console.log("active");
      return response.data;
    } catch (error) {
      console.error("Failed to active ", error);
      return false;
    }
  },

  search: async (
    filter: ReportFilterModel
  ): Promise<PageResponse<ReportModel>> => {
    try {
      const pageFromUI = filter.page ?? 1;

      const params = Object.fromEntries(
        Object.entries({
          ...filter,
          page: pageFromUI,
        }).filter(([, val]) => val !== undefined)
      );

      const response = await axios.get<PageResponse<ReportModel>>(
        `${API_URL}/api/users/search`,
        {
          params,
        }
      );
      return response.data;
    } catch (error) {
      console.error("Failed to search user", error);
      return {} as PageResponse<ReportModel>;
    }
  },
};

export default ReportService;
