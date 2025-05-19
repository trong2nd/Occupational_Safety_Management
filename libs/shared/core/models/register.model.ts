
export class RegisterModel {

  account: string;


  password: string;


  email: string;


  departmentId: string;

  constructor(account: string, password: string, email: string, departmentId: string) {
    this.account = account;
    this.password = password;
    this.email = email;
    this.departmentId = departmentId;
  }
}
