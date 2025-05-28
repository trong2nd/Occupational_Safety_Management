import { BusinessType } from "../../enums/business-type,enum";
import { FileModel } from "../file/file.model";
import { DepartmentDetailModel } from "./department-detail.model";

export class CreateDepartmentModel {
  name: string;

  taxForm: string;

  businessType: BusinessType;

  businessMain: string;

  licenseDate: Date;

  province: string;

  district: string;

  ward: string;

  address: string;

  detail: DepartmentDetailModel;

  files?: FileModel[];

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
  ) {
    this.name = name;
    this.taxForm = taxForm;
    this.businessType = businessType;
    this.businessMain = businessMain;
    this.licenseDate = licenseDate;
    this.province = province;
    this.district = district;
    this.ward = ward;
    this.address = address;
    this.detail = detail;
    this.files = files;
  }
}
