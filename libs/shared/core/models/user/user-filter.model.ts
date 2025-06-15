import { PageFilter } from "@libs/shared/core/models/page/page-filter.model";

export class UserFilterModel extends PageFilter {
  fullName?: string;

  account?: string;

  email?: string;

  jobTitle?: string;

  departmentId?: string;

  roleId?: string;

  active?: boolean;

  constructor(
    page?: number,
    limit?: number,
    sortOrder?: "ASC" | "DESC",
    fullName?: string,
    account?: string,
    email?: string,
    jobTitle?: string,
    departmentId?: string,
    roleId?: string,
    active?: boolean
  ) {
    super(page, limit, sortOrder);

    this.fullName = fullName;
    this.email = email;
    this.account = account;
    this.jobTitle = jobTitle;
    this.departmentId = departmentId;
    this.roleId = roleId;
    this.active = active;
  }
}
