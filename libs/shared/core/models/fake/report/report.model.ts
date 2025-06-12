import { ReportStatus } from "../enums/report-status.enum";

export class ReportModel {
  id: string;
  status?: ReportStatus;
  name?: string; // <--- Add the question mark here
  startTime?: Date;
  endTime?: Date;
  period?: string;
  dayUpdate?: Date;
  userEdit?: string;

  constructor(
    id: string,
    status?: ReportStatus,
    name?: string,
    startTime?: Date,
    endTime?: Date,
    period?: string,
    dayUpdate?: Date,
    userEdit?: string
  ) {
    this.id = id;
    this.status = status;
    this.name = name;
    this.startTime = startTime;
    this.endTime = endTime;
    this.period = period;
    this.dayUpdate = dayUpdate;
    this.userEdit = userEdit;
  }
}
