import { CreateUserModel } from "../user/create-user.model";

export interface ImportError {
  row: number;
  data: CreateUserModel;
  error: string;
}
