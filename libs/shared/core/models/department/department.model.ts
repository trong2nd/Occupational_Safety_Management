import { BusinessType } from "../../enums/business-type,enum";
import { FileModel } from "../file/file.model";
import { DepartmentDetailModel } from "./department-detail.model";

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
  createdAt: Date;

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
    active: boolean,
    detail: DepartmentDetailModel,
    files: FileModel[],
    createdAt: Date
  ) {
    this.id = id;
    this.name = name;
    this.taxForm = taxForm;
    this.businessType = businessType;
    this.businessMain = businessMain;
    this.licenseDate = licenseDate;
    this.province = province;
    this.district = district;
    this.ward = ward;
    this.address = address;
    this.active = active;
    this.detail = detail;
    this.files = files;
    this.createdAt = createdAt;
  }
}
