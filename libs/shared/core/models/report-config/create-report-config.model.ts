import { PeriodReport } from "@libs/shared/core/enums/period-report.enum";

export class CreateReportConfigModel {
  name: string;

  year: string;

  period: PeriodReport;

  startDate: Date;

  endDate: Date;

  active: boolean;

  constructor(
    name: string,
    year: string,
    period: PeriodReport,
    startDate: Date,
    endDate: Date,
    active: boolean
  ) {
    this.name = name;
    this.year = year;
    this.period = period;
    this.startDate = startDate;
    this.endDate = endDate;
    this.active = active;
  }
}
