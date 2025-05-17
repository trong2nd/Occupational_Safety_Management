"use client";
import { useState } from "react";
// import Field from "../../components/Field/Field";
import Image from 'next/image'
import Input from "../../../core/components/Input/Input";
import LogoPageLogin from "../../../../public/assets/images/logo_pageLogin .png";
import LogoCHXNCN from "../../../../public/assets/images/logo_CHXHCNVN.png";
import Button from "../../../core/components/Button/Button";
import Checkbox from "../../../core/components/Checkbox/CheckBox";

export default function Login() {
    
    const [username, setUsername] =useState('');
    const [password, setPassword] = useState('');
    const [department, setDepartment] =useState('');
      const [remember, setRemember] = useState(false);

    return (
    <>
    
    {/* <Field type="success" message="Chưa nhập tên đăng nhập" caseType="SendEmailSuccess" onClose={() => {}} />
    <Field type="error" message="Tài khoản hoặc mật khẩu không đúng. Xin vui lòng thử lại" caseType="Incorect_Username_Password" onClose={() => {}} />
    <Field type="error" message="Vui lòng nhập đầy đủ thông tin" caseType="Miss_Username_Password" onClose={() => {}} />
    <Field type="error" message="Email chưa đăng ký trong hệ thống. Xin vui lòng thử lại sau" caseType="NotExistEmailInSystem" onClose={() => {}} />
    <Field type="error" message="Vui lòng nhập đúng định dạng email, Định dạng đúng … @..." caseType="FormatEmail" onClose={() => {}} /> */}


    <div className="flex xl:justify-around items-center justify-center m-auto">
        <div className="hidden xl:block">
            {/* <img src={LogoPageLogin.src} alt="nentranglogin" className="w-[1096px] h-[1032px] top-[17px] left-[46px]"/> */}
            <Image src={LogoPageLogin} alt="nentranglogin" width={1096}
          height={1032}
          className="w-full h-auto object-contain top-[17px] left-[46px]"
          sizes="(max-width: 768px) 100vw, 1096px"/>
        </div>

        <div className="flex flex-col items-center m-24">

            <div className="w-[507px] h-[646px] rounded-[10px] p-2.5 gap-[31px]  shadow-2xl">

            <div  className="flex flex-col items-center w-[487px] h-[235px]  mb-[51px] gap-[64px] ">
                <div >
                    {/* <img src={LogoCHXNCN.src} alt="logoCHXHCN" className="w-[146px] h-[148px]" /> */}
                    <Image src={LogoCHXNCN} alt="logoCHXHCN" className="w-[146px] h-[148px]" />
                </div>
                <h2 className="font-roboto font-bold text-[20px] text-[#000000]">DTI digital conversion system</h2>
            </div>

            <div  className="w-[487px] h-[360px] flex flex-col items-start ">
                {/* Đăng nhập */}
                <div className="flex ">
                    <h2 className="font-roboto font-semibold text-[16px] lh text-[var(--color-primary)] leading-6 ml-[20px]">ĐĂNG NHẬP</h2>
                </div>

{/* Form */}
                <div className="">

    <Input type="select" label="Đơn vị" name="role" placeholder="Vai trò" option={[{label:"Ủy ban nhân dân thành phố Hồ Chí Minh",value:"admin"},{label:"User",value:"user"}]}
    value={department}
    onChange={(e) => setDepartment(e.target.value)}
    required />

                <Input type="text" label="Tên tài khoản" name="usernameusername" placeholder="Nhập email" required value={username} onChange={(e) => setUsername(e.target.value)} />
    <Input type="password" label="Mật khẩu" name="password" placeholder="Nhập mật khẩu" required value={password}  onChange={(e) => setPassword(e.target.value)}/>
                </div>

                {/* Remember and  Forgot */}
                <div className="flex justify-between items-center w-[440px] h-[40px] mb-6 ml-[20px] ">
                    <div className="flex items-center gap-[10px]">
                    <Checkbox
        checked={remember}
        onChange={setRemember}
        label="Ghi nhớ tài khoản"
      />
                    </div>
                    <div>

                    <span className="font-publicsans font-semibold leading-5.5 text-[14px] text-[var(--color-primary)]">Quên mật khẩu</span>
                    </div>
                </div>

                {/* Login button */}
                <div className="flex justify-center items-center w-[447px] h-[40px] mb-6 ml-[20px]">
                    <Button 
                    type="submit"
                     message="Đăng nhập"
                      onClick={() => console.log("Login")} 
                      background="var(--color-primary)" 
                      color="var(--text-primary)"/>
                </div>

            </div>
            </div>
        </div>
    </div>

    </>
    );
}