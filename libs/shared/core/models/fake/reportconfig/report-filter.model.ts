import { PageFilter } from "../../page/page-filter.model";

export class ReportFilterModel extends PageFilter {
  year?: Date;
  name?: string;
  period?: string;
  startTime?: Date;
  endTime?: Date;
  active?: boolean;

  constructor(
    page?: number,
    limit?: number,
    sortOrder?: "ASC" | "DESC",
    year?: Date,
    name?: string,
    period?: string,
    startTime?: Date,
    endTime?: Date,
    status?: boolean
  ) {
    super(page, limit, sortOrder);

    this.year = year;
    this.name = name;
    this.period = period;
    this.startTime = startTime;
    this.endTime = endTime;
    this.active = status;
  }
}
