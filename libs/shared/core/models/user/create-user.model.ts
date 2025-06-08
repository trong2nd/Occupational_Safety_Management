import { Gender } from '@libs/shared/core/enums/gender.enum';
import { UserType } from '@libs/shared/core/enums/user-type.enum';


export class CreateUserModel {

  account: string;


  password: string;


  fullName: string;


  jobTitle: string;


  type: UserType;


  gender: Gender;


  birthday: Date;


  avatar: string;


  email: string;


  province: string;


  district: string;


  ward: string;


  address: string;


  departmentId: string;


  roleId: string;

  constructor(
    account: string,
    password: string,
    fullName: string,
    jobTitle: string,
    type: UserType,
    gender: Gender,
    birthday: Date,
    avatar: string,
    email: string,
    province: string,
    district: string,
    ward: string,
    address: string,
    departmentId: string,
    roleId: string,
  ) {
    this.account = account;
    this.password = password;
    this.fullName = fullName;
    this.jobTitle = jobTitle;
    this.type = type;
    this.gender = gender;
    this.birthday = birthday;
    this.avatar = avatar;
    this.email = email;
    this.province = province;
    this.district = district;
    this.ward = ward;
    this.address = address;
    this.departmentId = departmentId;
    this.roleId = roleId;
  }
}
