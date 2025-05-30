
import { SubPermissionModel } from '../permission/sub-permission.model';

export class CreateRoleModel {

  code: string;

  name: string;

  subPermissions?: SubPermissionModel[] = [];

  constructor(code: string, name: string, subPermissions?: SubPermissionModel[]) {
    this.code = code;
    this.name = name;
    this.subPermissions = subPermissions;
  }
}
