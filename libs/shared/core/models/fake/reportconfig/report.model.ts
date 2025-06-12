export class ReportModel {
  id: string;
  year: Date;
  name: string;
  period: string;
  startTime: Date;
  endTime: Date;
  active: boolean;

  constructor(
    id: string,
    year: Date,
    name: string,
    period: string,
    startTime: Date,
    endTime: Date,
    status: boolean
  ) {
    this.id = id;
    this.year = year;
    this.name = name;
    this.period = period;
    this.startTime = startTime;
    this.endTime = endTime;
    this.active = status;
  }
}
