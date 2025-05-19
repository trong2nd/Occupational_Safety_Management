"use client";
import { useEffect, useState } from "react";
import Field from "../../../core/components/Field/Field";
import Image from "next/image";
import Input from "../../../core/components/Input/Input";
import LogoPageLogin from "../../../../public/assets/images/logo_pageLogin .png";
import LogoCHXNCN from "../../../../public/assets/images/logo_CHXHCNVN.png";
import Button from "../../../core/components/Button/Button";
import Checkbox from "../../../core/components/Checkbox/CheckBox";
import { DepartmentModel } from "../../../shared/core/models/department.model";
import { DepartmentService } from "../../services/DepartmentService";

interface FieldProps {
  setStep: React.Dispatch<React.SetStateAction<'login' | 'auth' | 'forgot' | 'otp' | 'verify' | 'generate'>>;
  displayField: string;
  setDisplayField: React.Dispatch<React.SetStateAction<string>>
}

const Login: React.FC<FieldProps> = ({ setStep,displayField, setDisplayField }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [departments, setDepartments] = useState<DepartmentModel[]>([]);
  const [selectedDepartments, setSelectedDepartments] = useState<DepartmentModel[]>([]);
  const [remember, setRemember] = useState(false);

  useEffect(() => {
    if (displayField && displayField !== "Login_Success") {
      const timer = setTimeout(() => {
        setDisplayField("");
      }, 3000);
  
      return () => clearTimeout(timer);
    }
  }, [displayField]);

  useEffect(() => {
    DepartmentService.getAll()
      .then((res: DepartmentModel[]) => setDepartments(res))
      .catch((error: Error) => console.error(error));
  }, []);

  const handleLogin = async () => {
    if (!username || !password || selectedDepartments.length === 0) {
      setDisplayField("Miss_Username_Password");
      return;
    }

    try {
      const data = {
        account: username,
        password,
        departmentId: selectedDepartments[0].id, // or handle multiple
      };

      const res = await fetch(
        "https://be-sample-b2z3.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      if (res.ok) {
        const json = await res.json();
        localStorage.setItem("token", json.access_token);
        localStorage.setItem("username", username);
        localStorage.setItem(
          "department",
          selectedDepartments.map(d => d.name).join(",")
        );
        setDisplayField("Login_Success");

      } else {
        setDisplayField("Incorect_Username_Password");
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

  return (
    <div className="w-full relative">
      {displayField === "Miss_Username_Password" && (
        <Field
          type="error"
          message="Vui lòng nhập đầy đủ thông tin"
          caseType="Miss_Username_Password"
          onClose={() => setDisplayField("")}
        />
      )}
      {displayField === "Incorect_Username_Password" && (
        <Field
          type="error"
          message="Tài khoản hoặc mật khẩu không đúng. Xin vui lòng thử lại"
          caseType="Incorect_Username_Password"
          onClose={() => setDisplayField("")}
        />
      )}
      {displayField === "FormatEmail" && (
      <Field
       type="error" 
       message="Vui lòng nhập đúng định dạng email, Định dạng đúng … @..." 
       caseType="FormatEmail"  
      onClose={() => setDisplayField("")} 
      />
    )}
    {displayField ==='NotExistEmailInSystem' && (
        <Field type="error" message="Email chưa đăng ký trong hệ thống. Xin vui lòng thử lại sau" caseType="NotExistEmailInSystem" onClose={() => {}} />
    )}
    {
        displayField===`SendEmailSuccess` &&(
            <Field type="success" message="Gửi email thành công" caseType="SendEmailSuccess" onClose={() => setDisplayField("")} /> 
        )
    }


    {!(displayField === "Login_Success") ? (
      <div className="flex xl:justify-around items-center justify-center m-auto">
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
              <h2 className="font-roboto font-bold text-[20px]">DTI digital conversion system</h2>
            </div>

            <div className="w-[487px] h-[360px] flex flex-col items-start">
              <h2 className="font-roboto font-semibold text-[16px] text-[var(--color-primary)] ml-[20px]">
                ĐĂNG NHẬP
              </h2>
              <div className="m-4">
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
              </div>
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
      <div className="fixed inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.4)]  z-60"> Login Success</div>
        )
}
    </div>
  );
};

export default Login;
