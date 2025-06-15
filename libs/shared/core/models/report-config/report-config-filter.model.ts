import { PageFilter } from "@libs/shared/core/models/page/page-filter.model";

import { PeriodReport } from "@libs/shared/core/enums/period-report.enum";

export class ReportConfigFilterModel extends PageFilter {
  year?: number;

  name?: string;

  period?: PeriodReport;

  startDate?: string;

  endDate?: string;

  active?: boolean;

  constructor(
    page?: number,
    limit?: number,
    sortOrder?: "ASC" | "DESC",
    year?: number,
    name?: string,
    period?: PeriodReport,
    startDate?: string,
    endDate?: string,
    active?: boolean
  ) {
    super(page, limit, sortOrder);
    this.year = year;
    this.name = name;
    this.period = period;
    this.startDate = startDate;
    this.endDate = endDate;
    this.active = active;
  }
}
