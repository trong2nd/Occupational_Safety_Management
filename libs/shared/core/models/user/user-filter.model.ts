
import { PageFilter } from '@libs/shared/core/models/page/page-filter.model';


export class UserFilterModel extends PageFilter {

  fullName?: string;

  name?: string;

  email?: string;

  phone?: string;

  jobTitle?: string;


  roleIds?: string[];
  active?: boolean;
}