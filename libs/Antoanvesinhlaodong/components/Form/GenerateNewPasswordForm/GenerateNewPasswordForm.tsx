"use client";
import { FaArrowLeft } from "react-icons/fa";
import Button from "../../../../core/components/Button/Button";
import Input from "../../../../core/components/Input/Input";
import { useState } from "react";
const GererateNewPasswordForm = (
  {setStep}:{setStep: React.Dispatch<React.SetStateAction<'login' | 'auth' | 'forgot' | 'otp' | 'verify' | 'generate'>>}
) => {

    const [password, setPassword] = useState('');
    const [passwordAgain, setPasswordAgain] = useState('');
    return     <div className="w-[500px]  shadow-2xl rounded-[8px] flex flex-col items-center bg-[#fff]">
            
            <div className="flex items-center mb-1.5">
            <FaArrowLeft className="absolute left-2 hover:cursor-pointer hover:text-[#919EAB3D]"/>
            <span className="text-[24px] font-bold leading-9 text-[#212B36] mb-1.5 mt-2">Tạo mật khẩu mới</span>
            </div>

            <div className="flex flex-col items-center mb-1.5">
<div className="mb-4"><Input
         type="password"
          label={"Nhập mật khẩu mới"}
           name="password"
            placeholder="Nhập mật khẩu mới"
            //  required
              value={password}  
             onChange={(e) => setPassword(e.target.value)}/></div>
<div className="mb-4">
<Input
         type="password"
          label={'Nhập lại mật khẩu mới'}
           name="password"
            placeholder="Nhập lại mật khẩu mới"
            //  required
              value={passwordAgain}  
             onChange={(e) => setPasswordAgain(e.target.value)}/>
            </div>
</div>
            <div className="mb-8.5">

            <Button 
            type="submit"
             message="Hoàn thành"
              onClick={() =>{
                setStep('login');
              }} 
              background="#919EAB3D" 
              color="#919EABCC"
              borderColor="#919EAB52"
              value={password}
            disabled = {password.trim() === ""}
              />
            </div>    
    </div>
};

export default GererateNewPasswordForm;