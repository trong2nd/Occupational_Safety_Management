"use  client";
import { JSX } from "react";

import { MdError } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import { FaCircleCheck } from "react-icons/fa6";

// Định nghĩa union type cho các trường hợp
export type FieldCase =
  | "Miss_Username_Password"
  | "Incorect_Username_Password"
  | "Password_Length"
  | "SendEmailSuccess"
  | "NotExistEmailInSystem"
  | "FormatEmail"
  | "Successful_declaration"
  | "Update_Success"
  | "Account_Block";

// Map từ case → className width
const widthMap: Record<FieldCase, string> = {
  Miss_Username_Password: "w-[680px]",
  Incorect_Username_Password: "w-[540px]",
  SendEmailSuccess: "w-[629px]",
  NotExistEmailInSystem: "w-[624px]",
  FormatEmail: "w-[621px]",
  Successful_declaration: "w-[500px]",
  Update_Success: "w-[500px]",
  Password_Length: "w-[500px]",
  Account_Block: "w-[500px]",
};

const colorTextMap: Record<FieldCase, string> = {
  Miss_Username_Password: "var(--color-fail-text)",
  Incorect_Username_Password: "var(--color-fail-text)",
  SendEmailSuccess: "var(--color-success-text)",
  NotExistEmailInSystem: "var(--color-fail-text)",
  FormatEmail: "var(--color-fail-text)",
  Successful_declaration: "var(--color-success-text)",
  Update_Success: "var(--color-success-text)",
  Password_Length: "var(--color-fail-text)",
  Account_Block: "var(--color-fail-text)",
};

// Định nghĩa loại Field
export const DisplayFieldType = {
  MissUsernamePassword: "Miss_Username_Password",
  IncorrectUsernamePassword: "Incorect_Username_Password",
  FormatEmail: "FormatEmail",
  NotExistEmailInSystem: "NotExistEmailInSystem",
  SendEmailSuccess: "SendEmailSuccess",
  SuccessfulDeclaration: "Successful_declaration",
  LoginSuccess: "Login_Success",
  UpdateSuccess: "Update_Success",
  PasswordLength: "Password_Length",
  AccountBlock: "Account_Block",
} as const;

export type DisplayFieldTypeKey = keyof typeof DisplayFieldType;
export type DisplayFieldTypeValue =
  (typeof DisplayFieldType)[DisplayFieldTypeKey];

// constants/fieldMessages.ts
export const FieldMessages = {
  MissUsernamePassword: "Vui lòng nhập đầy đủ thông tin",
  IncorrectUsernamePassword:
    "Tài khoản, mật khẩu không đúng hoặc đã bị khóa . Xin vui lòng thử lại",
  FormatEmail: "Vui lòng nhập đúng định dạng email, Định dạng đúng … @...",
  NotExistEmailInSystem:
    "Email chưa đăng ký trong hệ thống. Xin vui lòng thử lại sau",
  SuccessfulDeclaration: "Khai báo thành công",
  SendEmailSuccess: "Gửi email thành công",
  UpdateSuccess: "Cập nhật thành công",
  PasswordLength: "Mật khâu phải nhất 8 ký tự",
  AccountBlock: "Tài khoản đã bị khóa",
};

// Map icon theo từng loại Field
const iconMap: Record<FieldType, JSX.Element> = {
  error: (
    <MdError className="w-[20px] h-[20px] text-[var(--color-fail-icon)] outline-[var(--color-fail-icon)] rounded-full" />
  ),
  success: (
    <FaCircleCheck className="w-[20px] h-[20px] text-[var(--color-success-icon)] outline-[var(--color-success-icon)] rounded-full" />
  ),
};

const backgroundMap: Record<FieldType, string> = {
  error: "var(--color-fail-bg)",
  success: "var(--color-success-bg)",
};

export type FieldType = "error" | "success";

// Định nghĩa kiểu dữ liệu prop truyền vào
export interface FieldProps {
  type: FieldType;
  message: string; // nội dung hiển thị
  caseType: FieldCase;
  onClose?: () => void; // dấu ? nếu muốn optional
}

const Field: React.FC<FieldProps> = ({ type, caseType, message, onClose }) => {
  const background = backgroundMap[type];

  const width = widthMap[caseType];

  const colorText = colorTextMap[caseType];

  return (
    <>
      <div
        className={`${width} h-[50px] rounded-[8px] 
    gap-[12px] pr-[12px] pl-[16px] 
    flex items-center justify-between m-2 shadow-2xl absolute
    top-1/2 right-0 transform -translate-y-[-70px] transition duration-300 
    ease-in-out z-[1000]`}
        style={{ background }}
      >
        <div className="flex items-center justify-between">
          <div className="w-[24px] h-[24px] flex items-center justify-center mr-1">
            {iconMap[type]}
          </div>
          <span style={{ color: colorText }}>{message}</span>
        </div>

        <button
          onClick={onClose}
          aria-label="Name"
          className="w-[24px] h-[24px] flex items-center justify-center cursor-pointer hover:text-gray-500"
        >
          <IoMdClose
            className="w-[20px] h-[20px]"
            style={{ color: colorText }}
          />
        </button>
      </div>
    </>
  );
};
export default Field;
