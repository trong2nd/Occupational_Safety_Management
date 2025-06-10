"use client";

import axios from "axios";
import { ReportModel } from "@libs/shared/core/models/fake/report/report.model";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const ReportService = {
  getAll: async (): Promise<ReportModel[]> => {
    try {
      const response = await axios.get(`${API_URL}/api/reports`);
      console.log(response);

      return response.data;
    } catch (error) {
      console.error("Fail to get all report", error);
      return [];
    }
  },
};

export default ReportService;
