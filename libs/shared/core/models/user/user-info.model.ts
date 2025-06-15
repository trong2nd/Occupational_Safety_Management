import { Gender } from "@libs/shared/core/enums/gender.enum";
import { UserType } from "@libs/shared/core/enums/user-type.enum";
import { RoleModel } from "../role/role.model";

export class UserInfoModel {
  id?: string;

  account?: string;

  fullName?: string;

  jobTitle?: string;

  type?: UserType;

  gender?: Gender;

  birthday?: Date;

  avatar?: string;

  email?: string;

  province?: string;

  district?: string;

  ward?: string;

  address?: string;

  departmentId?: string;

  role?: RoleModel;

  active?: boolean;
}
