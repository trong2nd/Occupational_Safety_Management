import { UserModel } from "../../user/user.model";
import { ReportStatus } from "../enums/report-status.enum";

export class CreateReportModel {
  status?: ReportStatus;
  name?: string; // <--- Add the question mark here
  startTime?: Date;
  endTime?: Date;
  period?: string;
  dayUpdate?: Date;
  userEdit?: UserModel;

  constructor(
    status?: ReportStatus,
    name?: string,
    startTime?: Date,
    endTime?: Date,
    period?: string,
    dayUpdate?: Date,
    userEdit?: UserModel
  ) {
    this.status = status;
    this.name = name;
    this.startTime = startTime;
    this.endTime = endTime;
    this.period = period;
    this.dayUpdate = dayUpdate;
    this.userEdit = userEdit;
  }
}
