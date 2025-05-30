
import { SubPermissionModel } from '../permission/sub-permission.model';


export class UpdateRoleModel {

  name: string;

  subPermissions?: SubPermissionModel[] = [];

  constructor(name: string, subPermissions?: SubPermissionModel[]) {
    this.name = name;
    this.subPermissions = subPermissions;
  }
}
