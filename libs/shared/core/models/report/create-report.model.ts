import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PeriodReport } from 'libs/shared/core/enums/period-report.enum';
import { ReportConfig, ReportDetail, Department } from 'src/entities';
import { ReportStatus } from 'libs/shared/core/enums/report-status.enum';

export class CreateReportModel {

  status: ReportStatus = ReportStatus.WAITING;

  // departmentId: string;

  reportConfig: ReportConfig;
  
}
