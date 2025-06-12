export class CreateReportModel {
  year: Date;
  name: string;
  period: string;
  startTime: Date;
  endTime: Date;
  active: boolean;

  constructor(
    year: Date,
    name: string,
    period: string,
    startTime: Date,
    endTime: Date,
    status: boolean
  ) {
    this.year = year;
    this.name = name;
    this.period = period;
    this.startTime = startTime;
    this.endTime = endTime;
    this.active = status;
  }
}
