import { SubPermissionModel } from './sub-permission.model';

export class PermissionModel {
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