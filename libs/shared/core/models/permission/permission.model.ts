import { SubPermissionModel } from './sub-permission.model';

export class PermissionModel {
  id: string;
  code: string;
  name: string;
  sub?: SubPermissionModel[] = [];

  constructor(id: string, code: string, name: string) {
    this.id = id;
    this.code = code;
    this.name = name;
  }
}