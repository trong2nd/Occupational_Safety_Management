import { ReportStatus } from "@libs/shared/core/enums/report-status.enum";
import { ReportDetailModel } from "./report-detail.model";

import { DepartmentModel } from "../department/department.model";

export class ReportModel {
  id: string;

  updatedDate: Date;

  updatedBy: string;

  status: ReportStatus;

  reportConfigId: string;

  department: DepartmentModel;

  detail: ReportDetailModel;

  constructor(
    id: string,
    updatedDate: Date,
    updatedBy: string,
    status: ReportStatus,
    reportConfigId: string,
    department: DepartmentModel,
    detail: ReportDetailModel
  ) {
    this.id = id;
    this.updatedDate = updatedDate;
    this.updatedBy = updatedBy;
    this.status = status;
    this.reportConfigId = reportConfigId;
    this.department = department;
    this.detail = detail;
  }
}
