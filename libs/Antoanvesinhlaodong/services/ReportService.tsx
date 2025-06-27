"use client";

import axiosInstance from "@libs/Antoanvesinhlaodong/services/api/axiosInstance";

import { PageResponse } from "@libs/shared/core/models/page/page-response.model";
import { ReportDetailModel } from "@libs/shared/core/models/report/report-detail.model";
import { ReportFilterModel } from "@libs/shared/core/models/report/report-filter.model";
import { ReportEveryModel } from "@libs/shared/core/models/report/report-every.mode";
import { ReportModel } from "@libs/shared/core/models/report/report.model";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const ReportService = {
  getDetail: async (id: string): Promise<ReportModel> => {
    try {
      const response = await axiosInstance.get(
        `${API_URL}/api/reports/${id}/detail`
      );

      // console.table(response.data);

      return response.data;
    } catch (error) {
      console.error("Failed to get user by Id", error);
      return {} as ReportModel;
    }
  },
  async export(id: string): Promise<boolean> {
    try {
      const response = await axiosInstance.get(
        `${API_URL}/api/reports/${id}/export/word`,
        {
          responseType: "blob", // Handle binary data
        }
      );

      // Create a Blob from the response data
      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      });

      // Create a temporary URL for the Blob
      const url = window.URL.createObjectURL(blob);

      // Create a link element to trigger download
      const link = document.createElement("a");
      link.href = url;
      link.download = `report_export-${id}${new Date().toISOString()}.docx`; // Set filename
      document.body.appendChild(link);
      link.click();

      // Clean up
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      return true;
    } catch (error) {
      console.error("Failed to export report:", error);
      return false;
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

  // ID request is reportID -button complete
  submit: async (id: string, reportDetail: ReportDetailModel) => {
    try {
      const response = await axiosInstance.put(
        `${API_URL}/api/reports/${id}/submit`,
        reportDetail
      );

      return response.status === 200;
    } catch (error) {
      console.error("Failed to get user by Id", error);
      return false;
    }
  },

  // button save
  update: async (
    id: string,
    reportDetail: ReportDetailModel
  ): Promise<boolean> => {
    try {
      const response = await axiosInstance.put(
        `${API_URL}/api/reports/${id}/update`,
        reportDetail
      );

      // console.log(response.data);

      return response.status === 200;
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

  approve: async (id: string): Promise<boolean> => {
    try {
      const response = await axiosInstance.put(
        `${API_URL}/api/reports/${id}/approve`
      );

      // console.log(response.data);

      return response.status === 200;
    } catch (error) {
      console.error(`Failed to approve report with id ${id}:`, error);
      return false;
    }
  },

  reject: async (id: string): Promise<boolean> => {
    try {
      const response = await axiosInstance.put(
        `${API_URL}/api/reports/${id}/reject`
      );

      // console.log(response.data);

      return response.status === 200;
    } catch (error) {
      console.error(`Failed to reject report with id ${id}:`, error);
      return false;
    }
  },
};

export default ReportService;
