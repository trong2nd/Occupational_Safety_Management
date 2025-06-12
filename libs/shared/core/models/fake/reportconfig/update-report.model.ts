export class UpdateReportModel {
  startTime: Date;
  endTime: Date;
  active: boolean;

  constructor(startTime: Date, endTime: Date, status: boolean) {
    this.startTime = startTime;
    this.endTime = endTime;
    this.active = status;
  }
}
