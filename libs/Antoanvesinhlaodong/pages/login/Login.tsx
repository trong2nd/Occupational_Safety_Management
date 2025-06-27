"use client";
import { ErrorInfo, useEffect, useState } from "react";

import Field, {
  DisplayFieldType,
  FieldMessages,
} from "@libs/core/components/Field/Field";
import Image from "next/image";
import Input from "@libs/core/components/Input/Input";
import Button from "@libs/core/components/Button/Button";
import Checkbox from "@libs/core/components/Checkbox/CheckBox";

import LogoPageLogin from "@images/logo_pageLogin .png";
import LogoCHXNCN from "@images/logo_CHXHCNVN.png";

import { AuthService } from "@libs/Antoanvesinhlaodong/services/AuthService";
import { LoginModel } from "@libs/shared/core/models/auth/login.model";

import { FieldType } from "@libs/core/components/Field/Field";
import { step } from "@app/login/page";
import CryptoJS from "crypto-js";
import Cookies from "js-cookie";

import { useRouter } from "next/navigation";
// import { jwtDecode } from "jwt-decode";
// import { DecodedToken } from "../../../../middleware";

import { useAuth } from "@libs/Antoanvesinhlaodong/Context/AuthContext";

import { UserInfoModel } from "@libs/shared/core/models/user/user-info.model";
import { PermissionModel } from "@libs/shared/core/models/permission/permission.model";
import Error from "next/error";

const Secret_key = process.env.SECRET_KEY ?? "default-secret-key";

interface FieldProps {
  setStep: React.Dispatch<React.SetStateAction<step>>;
  displayField: string;
  setDisplayField: React.Dispatch<React.SetStateAction<string>>;
}

const Login: React.FC<FieldProps> = ({
  setStep,
  displayField,
  setDisplayField,
}) => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [remember, setRemember] = useState<boolean>(false);

  const [userCurrent, setUserCurrent] = useState<UserInfoModel | null>(null);
  const [permissionCurrent, setPermissionCurrent] = useState<string[]>([]);

  const router = useRouter();

  const { user, setUser, setPermissions } = useAuth();
  useEffect(() => {
    const savedAccount = localStorage.getItem("savedAccount");
    const encryptedPassword = localStorage.getItem("savedPassword");
    const savedRemember = localStorage.getItem("savedRemember");

    if (savedAccount && encryptedPassword && savedRemember === "true") {
      const password = CryptoJS.AES.decrypt(
        encryptedPassword,
        Secret_key
      ).toString(CryptoJS.enc.Utf8);

      setUsername(savedAccount);
      setPassword(password);
      setRemember(true);
    }
  }, []);

  useEffect(() => {
    if (displayField && displayField !== DisplayFieldType.LoginSuccess) {
      const timer = setTimeout(() => {
        setDisplayField("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [displayField]);

  useEffect(() => {
    if (userCurrent) {
      // console.log("userCurrent", userCurrent);
      setUser(userCurrent);
    }
  }, [userCurrent, setUserCurrent]);

  useEffect(() => {
    if (permissionCurrent) {
      setPermissions(permissionCurrent);
    }
  }, [permissionCurrent, setPermissionCurrent]);

  const handleLogin = async () => {
    if (!username || !password) {
      console.log("Missing username or password");
      setDisplayField(DisplayFieldType.MissUsernamePassword);
      return;
    }

    if (password.length < 8) {
      console.log("Password must be at least 8 characters");
      setDisplayField(DisplayFieldType.PasswordLength);
      return;
    }

    try {
      const loginData = new LoginModel(username.trim(), password.trim());

      const response = await AuthService.login(loginData);

      if (!response || !("access_token" in response)) {
        setDisplayField(DisplayFieldType.IncorrectUsernamePassword);
        return;
      }

      Cookies.remove("accessToken");

      Cookies.set("accessToken", response.access_token, {
        expires: 1,
        path: "/",
        sameSite: "lax",
        secure: false,
      });

      if (remember) {
        const encryptedPassword = CryptoJS.AES.encrypt(
          password,
          Secret_key
        ).toString();
        localStorage.setItem("savedAccount", username);
        localStorage.setItem("savedPassword", encryptedPassword);
        localStorage.setItem("savedRemember", "true");
      } else {
        localStorage.removeItem("savedAccount");
        localStorage.removeItem("savedPassword");
        localStorage.removeItem("savedRemember");
      }

      const user_res = await AuthService.getUserInfo();

      setUserCurrent(user_res);

      setPermissionCurrent(
        user_res?.role?.subPermissions?.map((p: PermissionModel) => p.code) ||
          []
      );

      router.push("/dashboard");

      router.refresh();
    } catch (error) {
      console.error(error);
      setDisplayField(DisplayFieldType.IncorrectUsernamePassword);
    } finally {
      setUsername("");
      setPassword("");
    }
  };

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user]);

  const styleLogin =
    "flex xl:justify-center items-center justify-center m-auto verscroll-y-none fixed inset-0 w-screen h-screen overflow-hidden bg-white z-60";

  const status: FieldType =
    displayField === DisplayFieldType.LoginSuccess ? "success" : "error";

  return (
    <div className="w-full relative">
      {displayField === DisplayFieldType.MissUsernamePassword && (
        <>
          <Field
            type={status}
            message={FieldMessages.MissUsernamePassword}
            caseType={DisplayFieldType.MissUsernamePassword}
            onClose={() => setDisplayField("")}
          />
        </>
      )}
      {displayField === DisplayFieldType.PasswordLength && (
        <Field
          type={status}
          message={FieldMessages.PasswordLength}
          caseType={DisplayFieldType.PasswordLength}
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
          type={"success"}
          message={FieldMessages.SendEmailSuccess}
          caseType={DisplayFieldType.SendEmailSuccess}
          onClose={() => setDisplayField("")}
        />
      )}

      {!(displayField === DisplayFieldType.LoginSuccess) && (
        <div className={styleLogin}>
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
                <div className="flex flex-col items-center">
                  <h2 className="font-roboto font-bold text-[20px] items-center ">
                    Phần Mềm Quản Lý - Tạo Lập Cơ Sở Dữ Liệu
                  </h2>
                  <h2 className="font-roboto font-bold text-[20px] items-center ">
                    An Toàn Vệ Sinh Lao Động
                  </h2>
                </div>
              </div>

              <div className="w-[487px] h-[360px] flex flex-col items-start">
                <h2 className="font-roboto font-semibold text-[16px] text-[var(--color-primary)] ml-[20px]">
                  ĐĂNG NHẬP
                </h2>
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
                    onClick={() => {
                      setStep("auth");
                    }}
                    className="font-publicsans font-semibold text-[14px] text-[var(--color-primary)] cursor-pointer "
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
      )}
    </div>
  );
};

export default Login;
