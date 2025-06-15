import { IsDate, IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { PageFilter } from 'libs/shared/core/models/page/page-filter.model';
import { ApiProperty } from '@nestjs/swagger';
import { PeriodReport } from 'libs/shared/core/enums/period-report.enum';
import { Type } from 'class-transformer';
import { ReportStatus } from 'libs/shared/core/enums/report-status.enum';

export class ReportFilterModel extends PageFilter {
  @ApiProperty()
  @IsUUID()
  departmentId: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  year?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  departmentName?: string;

  @ApiProperty()
  @IsOptional()
  @IsEnum(PeriodReport)
  period?: PeriodReport;

  @ApiProperty()
  @IsOptional()
  @IsEnum(ReportStatus)
  status?: ReportStatus;

  @ApiProperty()
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  startDate?: Date;

  @ApiProperty()
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  endDate?: Date;

  @ApiProperty()
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  updatedDate?: Date;

  @ApiProperty()
  @IsOptional()
  @IsString()
  updatedBy?: string;
}
