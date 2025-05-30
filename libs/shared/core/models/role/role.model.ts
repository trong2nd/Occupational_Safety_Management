import { SubPermissionModel } from "../permission/sub-permission.model";

export class RoleModel {
  id: string;
  code: string;
  name: string;
    subPermissions
  ?: SubPermissionModel[] = [];
  constructor(id: string, code: string, name: string , subPermissions?: SubPermissionModel[]) {
    this.id = id;
    this.code = code;
    this.name = name;
    this.subPermissions = subPermissions
  }
}
