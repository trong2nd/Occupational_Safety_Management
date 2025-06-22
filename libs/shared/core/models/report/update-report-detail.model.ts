export class LaborDto {
  totWorkers?: number;

  workersOSH?: number;

  workersMed?: number;

  femaleWorkers?: number;

  workersHaz?: number;

  underageWorkers?: number;

  workersUnder15?: number;

  disabledWorkers?: number;

  elderlyWorkers?: number;
}

export class AccidentDataDto {
  totAccidents?: number;

  fatalAccidents?: number;

  injuredWorkers?: number;

  deathsAccidents?: number;

  costAccidents?: number;

  daysLostAccidents?: number;
}

export class OccupationalDiseasesDto {
  totOccDiseases?: number;

  newOccDiseases?: number;

  daysOffDiseases?: number;

  earlyRetireDiseases?: number;

  costDiseasesYear?: number;
}

export class HealthClassificationDto {
  typeI?: number;

  typeII?: number;

  typeIII?: number;

  typeIV?: number;

  typeV?: number;
}

export class TrainDataDto {
  group1?: string;

  group2?: string;

  group3?: string;

  selfTrain?: number;

  outTrain?: number;

  group4?: string;

  group5?: string;

  group6?: string;

  totTrainCost?: number;
}

export class EquipDataDto {
  totEquip?: number;

  equipInUse?: number;

  equipNotInspected?: number;

  equipInspected?: number;

  equipNotRegistered?: number;

  equipRegistered?: number;
}

export class OverBonusDataDto {
  totOvertimeWorkers?: number;

  totOvertimeHours?: number;

  maxTotOvertimeHours?: number;
}

export class BonusDataDto {
  totBonusWorkers?: number;

  totBonusCost?: number;
}

export class MonSamplesDto {
  totSamples?: number;

  samplesNotMet?: number;

  tempNotMet?: string;

  humidNotMet?: string;

  lightNotMet?: string;

  noiseNotMet?: string;

  vibNotMet?: string;

  gasNotMet?: string;

  emfNotMet?: string;

  windNotMet?: string;

  dustNotMet?: string;

  radNotMet?: string;

  otherNotMet?: string;
}

export class CostDataDto {
  costSafety?: number;

  costHygiene?: number;

  costHealth?: number;

  costPPE?: number;

  costTrainProp?: number;

  costRiskAssess?: number;

  otherCosts?: number;
}

export class ServiceDataDto {
  oshOrgName?: string;

  medOrgName?: string;
}
