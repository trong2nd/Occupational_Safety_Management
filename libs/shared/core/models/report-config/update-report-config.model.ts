export class UpdateReportConfigModel {
  startDate: Date;

  endDate: Date;

  active: boolean;

  constructor(startDate: Date, endDate: Date, active: boolean) {
    this.startDate = startDate;
    this.endDate = endDate;
    this.active = active;
  }
}
