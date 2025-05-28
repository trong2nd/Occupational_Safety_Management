import { BusinessType } from '../../enums/business-type,enum';
import { FileModel } from '../file/file.model';
import { DepartmentDetailModel } from './department-detail.model';

export class DepartmentModel {
  id: string;
  name: string;
  taxForm: string;
  businessType: BusinessType;
  businessMain: string;
  licenseDate: Date;
  province: string;
  district: string;
  ward: string;
  address: string;
  active: boolean = true;
  detail?: DepartmentDetailModel;
  files?: FileModel[] = [];

  constructor(
    name: string,
    taxForm: string,
    businessType: BusinessType,
    businessMain: string,
    licenseDate: Date,
    province: string,
    district: string,
    ward: string,
    address: string,
    detail: DepartmentDetailModel,
    files: FileModel[]
  );
  constructor(
    id: string,
    name: string,
    taxForm: string,
    businessType: BusinessType,
    businessMain: string,
    licenseDate: Date,
    province: string,
    district: string,
    ward: string,
    address: string,
    detail: DepartmentDetailModel,
    files: FileModel[]
  );
  
  constructor(
    idOrName: string,
    nameOrTaxForm: string,
    taxFormOrBusinessType: BusinessType | string,
    businessTypeOrMain: BusinessType | string,
    businessMainOrDate: string | Date,
    licenseDateOrProvince: Date | string,
    provinceOrDistrict: string,
    districtOrWard: string,
    wardOrAddress: string,
    addressOrDetail: string | DepartmentDetailModel,
    detailOrFiles: DepartmentDetailModel | FileModel[],
    maybeFiles?: FileModel[]
  ) {
    if (maybeFiles) {
      // constructor with ID
      this.id = idOrName;
      this.name = nameOrTaxForm;
      this.taxForm = taxFormOrBusinessType as string;
      this.businessType = businessTypeOrMain as BusinessType;
      this.businessMain = businessMainOrDate as string;
      this.licenseDate = licenseDateOrProvince as Date;
      this.province = provinceOrDistrict;
      this.district = districtOrWard;
      this.ward = wardOrAddress;
      this.address = addressOrDetail as string;
      this.detail = detailOrFiles as DepartmentDetailModel;
      this.files = maybeFiles;
    } else {
      // constructor without ID
      this.id = '';
      this.name = idOrName;
      this.taxForm = nameOrTaxForm;
      this.businessType = taxFormOrBusinessType as BusinessType;
      this.businessMain = businessTypeOrMain as string;
      this.licenseDate = businessMainOrDate as Date;
      this.province = licenseDateOrProvince as string;
      this.district = provinceOrDistrict;
      this.ward = districtOrWard;
      this.address = wardOrAddress;
      this.detail = addressOrDetail as DepartmentDetailModel;
      this.files = detailOrFiles as FileModel[];
    }
  }
}
