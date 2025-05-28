

export class DepartmentDetailModel {

  name: string;


  email: string;


  phone: string;


  province: string;


  district: string;


  ward: string;


  address: string;


  representativeName: string;

  constructor(
    // id: string,
    name: string,
    email: string,
    phone: string,
    province: string,
    district: string,
    ward: string,
    address: string,
    representativeName: string,
  ) {
    // this.id = id;
    this.name = name;
    this.email = email;
    this.phone = phone;
    this.province = province;
    this.district = district;
    this.ward = ward;
    this.address = address;
    this.representativeName = representativeName;
  }
}
