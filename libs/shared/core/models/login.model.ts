
export class LoginModel {

  account: string;


  password: string;


  departmentId: string;

  constructor(account: string, password: string, departmentId: string) {
    this.account = account;
    this.password = password;
    this.departmentId = departmentId;
  }
}
