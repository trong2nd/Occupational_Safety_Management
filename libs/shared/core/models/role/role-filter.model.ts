
import { PageFilter } from '@libs/shared/core/models/page/page-filter.model';

export class RoleFilterModel extends PageFilter {

  code?: string;

  name?: string;

  constructor(page: number, pageSize: number, code?: string, name?: string) {
    super(page, pageSize, 'DESC');
    this.code = code;
    this.name = name;
  }
}