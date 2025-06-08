

export class UserModel {
  id: string;
  account: string;
  fullName: string;
  jobTitle: string;
  type: string;
  gender: string;
  birthday: Date;
  email: string;
  province: string;
  district: string;
  ward: string;
  address: string;
  departmentId: string;
  roleId: string;
  active: boolean;
  avatar: string;

  constructor(
    id: string,
    account: string,
    fullName: string,
    jobTitle: string,
    gender: string,
    birthday: Date,
    email: string,
    province: string,
    district: string,
    ward: string,
    departmentId: string,
    active: boolean = true,
    type: string ,
    roleId: string,
    address: string,
    avatar: string
  ) {
    this.id = id;
    this.account = account;
    this.fullName = fullName;
    this.jobTitle = jobTitle;
    this.gender = gender;
    this.birthday = birthday;
    this.email = email;
    this.province = province;
    this.district = district;
    this.ward = ward;
    this.departmentId = departmentId;
    this.active = active;
    this.type = type;
    this.roleId = roleId;
    this.address = address
    this.avatar = avatar
  }


}
