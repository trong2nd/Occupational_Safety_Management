export class UpdateUserModel {


  fullName: string;

  jobTitle: string;

  birthday: Date;

  avatar: string;

  province: string;

  district: string;

  ward: string;

  address: string;

  constructor(
    fullName: string,
    jobTitle: string,
    birthday: Date,
    avatar: string,
    province: string,
    district: string,
    ward: string,
    address: string,
  ) {
    this.fullName = fullName;
    this.jobTitle = jobTitle;
    this.birthday = birthday;
    this.avatar = avatar;
    this.province = province;
    this.district = district;
    this.ward = ward;
    this.address = address;
  }
}
