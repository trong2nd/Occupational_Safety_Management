"use client";
import { useEffect, useState } from "react";
import Field from "@libs/core/components/Field/Field";
import Image from "next/image";
import Input from "@libs/core/components/Input/Input";
import Button from "@libs/core/components/Button/Button";
import Checkbox from "@libs/core/components/Checkbox/CheckBox";
import DepartmentPage from "@libs/Antoanvesinhlaodong/components/Department/Department";


import LogoPageLogin from "@images/logo_pageLogin .png";
import LogoCHXNCN from "@images/logo_CHXHCNVN.png";

import { DepartmentService } from "../../services/DepartmentService";

import { DepartmentModel } from "../../../shared/core/models/department.model";
import { AuthService } from "@libs/Antoanvesinhlaodong/services/AuthService";
import { LoginModel } from "@libs/shared/core/models/login.model";
// import { FieldCase } from "@libs/core/components/Field/Field";
// import { FieldProps } from "@libs/core/components/Field/Field";
import { FieldType } from "@libs/core/components/Field/Field";
interface FieldProps {
  setStep: React.Dispatch<React.SetStateAction<'login' | 'auth' | 'forgot' | 'otp' | 'verify' | 'generate'>>;
  displayField: string;
  setDisplayField: React.Dispatch<React.SetStateAction<string>>
}

export const DisplayFieldType = {
  MissUsernamePassword: "Miss_Username_Password",
  IncorrectUsernamePassword: "Incorect_Username_Password",
  FormatEmail: "FormatEmail",
  NotExistEmailInSystem: "NotExistEmailInSystem",
  SendEmailSuccess: "SendEmailSuccess",
  LoginSuccess: "Login_Success",
} as const;

export type DisplayFieldTypeKey = keyof typeof DisplayFieldType;
export type DisplayFieldTypeValue = typeof DisplayFieldType[DisplayFieldTypeKey];

// constants/fieldMessages.ts
export const FieldMessages = {
  MissUsernamePassword: "Vui lòng nhập đầy đủ thông tin",
  IncorrectUsernamePassword: "Tài khoản hoặc mật khẩu không đúng. Xin vui lòng thử lại",
  FormatEmail: "Vui lòng nhập đúng định dạng email, Định dạng đúng … @...",
  NotExistEmailInSystem: "Email chưa đăng ký trong hệ thống. Xin vui lòng thử lại sau",
  SendEmailSuccess: "Gửi email thành công",
};


const Login: React.FC<FieldProps> = ({ setStep,displayField, setDisplayField }) => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [departments, setDepartments] = useState<DepartmentModel[]>([]);
  const [selectedDepartments, setSelectedDepartments] = useState<DepartmentModel[]>([]);
  const [remember, setRemember] = useState<boolean>(false);


  useEffect(() => {
    if (displayField && displayField !==DisplayFieldType.LoginSuccess) {
      const timer = setTimeout(() => {
        setDisplayField("");
      }, 3000);
  
      return () => clearTimeout(timer);
    }
  }, [displayField]);

  useEffect(() => {
    setDisplayField("");
    DepartmentService.getAll()
      .then((res: DepartmentModel[]) => {

        setDepartments(res)
      // setSelectedDepartments([res[0]]);
      })
      .catch((error: Error) => console.error(error));
  }, []);

  const handleLogin = async () => {

    if(selectedDepartments.length === 0){
      selectedDepartments.push(departments[0]);
      // console.log(selectedDepartments);
      // setSelectedDepartments((prevDepartments) => [...prevDepartments,departments[0]]);
      // console.log(selectedDepartments);
    }

    if (!username || !password || selectedDepartments.length === 0) {
      setDisplayField("Miss_Username_Password");
      return;
    }

    try {

      const data =  new LoginModel(username, password, selectedDepartments[0].id);

      const res = await AuthService.login(data);

      if(res.status === 400){
    
        setDisplayField("Incorect_Username_Password");
        setUsername("");
        setPassword("");
        setSelectedDepartments([]);

        return;

      }

      if(!res.ok){
        setDisplayField("Incorect_Username_Password");
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }


      if(res.ok){
        console.log("Login success");
        const json = await res.json();
        localStorage.setItem("token", json.access_token);
        localStorage.setItem("username", username);
        localStorage.setItem(
          "department",
          selectedDepartments.map(d => d.name).join(",")
        );
        setDisplayField("Login_Success");
      }

    } catch (error) {
      console.error(error);
      setDisplayField("Incorect_Username_Password");
    }finally {
        setUsername("");
        setPassword("");
        setSelectedDepartments([]);
    }
  };

  const status: FieldType = displayField === DisplayFieldType.LoginSuccess ? "success" : "error";


  return (
    <div className="w-full relative">
{displayField === DisplayFieldType.MissUsernamePassword && (
  <Field
    type={status}
    message={FieldMessages.MissUsernamePassword}
    caseType={DisplayFieldType.MissUsernamePassword}
    onClose={() => setDisplayField("")}
  />
)}

{displayField === DisplayFieldType.IncorrectUsernamePassword && (
  <Field
    type={status}
    message={FieldMessages.IncorrectUsernamePassword}
    caseType={DisplayFieldType.IncorrectUsernamePassword}
    onClose={() => setDisplayField("")}
  />
)}

{displayField === DisplayFieldType.FormatEmail && (
  <Field
    type={status}
    message={FieldMessages.FormatEmail}
    caseType={DisplayFieldType.FormatEmail}
    onClose={() => setDisplayField("")}
  />
)}

{displayField === DisplayFieldType.NotExistEmailInSystem && (
  <Field
    type={status}
    message={FieldMessages.NotExistEmailInSystem}
    caseType={DisplayFieldType.NotExistEmailInSystem}
    onClose={() => {}}
  />
)}

{displayField === DisplayFieldType.SendEmailSuccess && (
  <Field
    type={status}
    message={FieldMessages.SendEmailSuccess}
    caseType={DisplayFieldType.SendEmailSuccess}
    onClose={() => setDisplayField("")}
  />
)}



    {!(displayField ===DisplayFieldType.LoginSuccess) ? (
      <div className="flex xl:justify-center 
      items-center justify-center m-auto 
      overscroll-y-none  
      fixed inset-0       
      w-screen h-screen     
      overflow-hidden        
      bg-white
      z-60">
        <div className="hidden xl:block">
          <Image
            src={LogoPageLogin}
            alt="nentranglogin"
            width={1096}
            height={1032}
            className="w-full h-auto object-contain"
          />
        </div>
        <div className="flex flex-col items-center m-24">
          <div className="w-[507px] h-[646px] rounded-[10px] p-2.5 gap-[31px] shadow-2xl">
            <div className="flex flex-col items-center w-[487px] h-[235px] mb-[51px] gap-[64px]">
              <Image
                src={LogoCHXNCN}
                alt="logoCHXHCN"
                className="w-[146px] h-[148px]"
              />
              <h2 className="font-roboto font-bold text-[20px] w-[394px] text-wrap">Phần mềm quản lý - tạo lập cơ sở dữ liệu an toàn vệ sinh lao động</h2>
            </div>

            <div className="w-[487px] h-[360px] flex flex-col items-start">
              <h2 className="font-roboto font-semibold text-[16px] text-[var(--color-primary)] ml-[20px]">
                ĐĂNG NHẬP
              </h2>
              {/* <div className="m-4">
                <Input
                  type="select"
                  multiple
                  label="Đơn vị"
                  name="department"
                  placeholder="Chọn đơn vị"
                  option={departments.map(d => ({ value: d.id, label: d.name }))}
                  value={selectedDepartments.map(d => d.id)}
                  onChange={(e) => {
                    const target = e.target as HTMLSelectElement; // 👈 Ép kiểu tại đây
                    const selectedIds = Array.from(target.selectedOptions, opt => opt.value);
                    const newSelection = departments.filter(d => selectedIds.includes(d.id));
                    setSelectedDepartments(newSelection);
                  }}
                  required
                />
              </div> */}
              <div className="m-4">
                <Input
                  type="text"
                  label="Tên tài khoản"
                  name="username"
                  placeholder="Nhập email"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                  }}
                  required
                />
              </div>
              <div className="m-4">
                <Input
                  type="password"
                  label="Mật khẩu"
                  name="password"
                  placeholder="Nhập mật khẩu"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                  }}
                  required
                />
              </div>

              <div className="flex justify-between items-center w-[440px] mb-6 ml-[20px]">
                <Checkbox
                  checked={remember}
                  onChange={setRemember}
                  label="Ghi nhớ tài khoản"
                />
                <span
                  onClick={() => setStep('auth')}
                  className="font-publicsans font-semibold text-[14px] text-[var(--color-primary)] cursor-pointer"
                >
                  Quên mật khẩu
                </span>
              </div>

              <div className="flex justify-center mb-6 ml-[20px]">
                <Button
                  type="button"
                  message="Đăng nhập"
                  onClick={handleLogin}
                  background="var(--color-primary)"
                  color="#ffffff"
                  borderColor="var(--color-primary)"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    ):(
// <LoginSuccess/>
 <DepartmentPage/> 
        )
}   
    </div>
  );
};

export default Login;
