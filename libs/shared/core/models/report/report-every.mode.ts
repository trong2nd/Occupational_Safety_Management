import { ReportStatus } from "@libs/shared/core/enums/report-status.enum";
import { ReportDetailModel } from "./report-detail.model";

import { DepartmentModel } from "../department/department.model";
import { ReportConfigModel } from "../report-config/report-config.model";

export class ReportEveryModel {
  id: string;

  updatedDate: Date;

  updatedBy: string;

  status: ReportStatus;

  reportConfig: ReportConfigModel;

  department: DepartmentModel;

  detail: ReportDetailModel;

  constructor(
    id: string,
    updatedDate: Date,
    updatedBy: string,
    status: ReportStatus,
    reportConfig: ReportConfigModel,
    department: DepartmentModel,
    detail: ReportDetailModel
  ) {
    this.id = id;
    this.updatedDate = updatedDate;
    this.updatedBy = updatedBy;
    this.status = status;
    this.reportConfig = reportConfig;
    this.department = department;
    this.detail = detail;
  }
}
