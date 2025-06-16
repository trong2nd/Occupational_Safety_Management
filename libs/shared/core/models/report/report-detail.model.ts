// import { PeriodReport } from "@libs/shared/core/enums/period-report.enum";
// import { ReportStatus } from "@libs/shared/core/enums/report-status.enum";

export class ReportDetailModel {
  id: string;

  reportId: string;

  constructor(id: string, reportId: string) {
    this.id = id;
    this.reportId = reportId;
  }
}
