import { PageFilter } from "@libs/shared/core/models/page/page-filter.model";
import { PeriodReport } from "@libs/shared/core/enums/period-report.enum";

import { ReportStatus } from "@libs/shared/core/enums/report-status.enum";

export class ReportFilterModel extends PageFilter {
  departmentId?: string;

  year: string;

  departmentName?: string;

  period?: PeriodReport;

  status?: ReportStatus;

  startDate?: Date;

  endDate?: Date;

  updatedDate?: Date;

  updatedBy?: string;

  constructor(
    year: string,
    departmentId?: string,
    page?: number,
    limit?: number,
    sortOrder?: "ASC" | "DESC",
    departmentName?: string,
    period?: PeriodReport,
    status?: ReportStatus,
    startDate?: Date,
    endDate?: Date,
    updatedDate?: Date,
    updatedBy?: string
  ) {
    super(page, limit, sortOrder);
    this.departmentId = departmentId;
    this.year = year;
    this.departmentName = departmentName;
    this.period = period;
    this.status = status;
    this.startDate = startDate;
    this.endDate = endDate;
    this.updatedDate = updatedDate;
    this.updatedBy = updatedBy;
  }
}
