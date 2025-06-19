import {
  AccidentDataDto,
  OccupationalDiseasesDto,
  HealthClassificationDto,
  TrainDataDto,
  EquipDataDto,
  OverBonusDataDto,
  BonusDataDto,
  MonSamplesDto,
  CostDataDto,
  ServiceDataDto,
  LaborDto,
} from "./update-report-detail.model";
export class ReportDetailModel {
  id?: string;

  laborData?: LaborDto;

  accidentData?: AccidentDataDto;

  occupationalDiseases?: OccupationalDiseasesDto;

  healthClassification?: HealthClassificationDto;

  trainData?: TrainDataDto;

  equipData?: EquipDataDto;

  overBonusData?: OverBonusDataDto;

  bonusData?: BonusDataDto;

  monSamples?: MonSamplesDto;

  costData?: CostDataDto;

  serviceData?: ServiceDataDto;

  evalDate?: Date;

  reportId?: string;
}
