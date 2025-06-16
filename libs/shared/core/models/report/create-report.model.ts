// import { PeriodReport } from "@libs/shared/core/enums/period-report.enum";

import { ReportStatus } from "@libs/shared/core/enums/report-status.enum";
import { ReportConfigModel } from "../report-config/report-config.model";

export class CreateReportModel {
  status: ReportStatus = ReportStatus.WAITING;

  // departmentId: string;

  reportConfig?: ReportConfigModel;
}
