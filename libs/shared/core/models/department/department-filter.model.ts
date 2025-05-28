// src/department/department-filter.dto.ts
;
import { BusinessType } from '../../enums/business-type,enum';
import { PageFilter } from '../page/page-filter.model';

export class DepartmentFilterModel extends PageFilter {

  taxForm?: string;


  name?: string;

  businessType?: BusinessType;


  businessMain?: string;

  district?: string;

  ward?: string;

  constructor (
    page: number,
    pageSize: number,
    taxForm?: string,
    name?: string,
    businessType?: BusinessType,
    businessMain?: string,
    district?: string,
    ward?: string,
  ) {
    super( page, pageSize, 'DESC');
    this.taxForm = taxForm;
    this.name = name;
    this.businessType = businessType;
    this.businessMain = businessMain;
    this.district = district;
    this.ward = ward;
  }

  
}