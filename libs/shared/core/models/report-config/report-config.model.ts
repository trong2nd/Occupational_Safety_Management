import { PeriodReport } from "@libs/shared/core/enums/period-report.enum";

export class ReportConfigModel {
  id: string;
  year: string;
  name: string;
  period: PeriodReport;
  startDate: Date;
  endDate: Date;
  active: boolean;

  constructor(
    id: string,
    year: string,
    name: string,
    period: PeriodReport,
    startDate: Date,
    endDate: Date,
    active: boolean
  ) {
    this.id = id;
    this.year = year;
    this.name = name;
    this.period = period;
    this.startDate = startDate;
    this.endDate = endDate;
    this.active = active;
  }
}
