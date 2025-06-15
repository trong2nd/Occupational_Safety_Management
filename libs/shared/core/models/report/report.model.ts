import { ReportStatus } from 'libs/shared/core/enums/report-status.enum';
import { ReportDetailModel } from './report-detail.model';
import { Department } from 'src/entities';
import { DepartmentModel } from '../department/department.model';

export class ReportModel {
  id: string;

  updatedDate: Date;

  updatedBy: string;

  status: ReportStatus;

  reportConfigId: string;

  department: DepartmentModel;

  detail: ReportDetailModel;
}
