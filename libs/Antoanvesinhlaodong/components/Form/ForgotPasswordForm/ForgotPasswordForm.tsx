"use client";
import { useState } from "react";
// import { useState } from "react";
import Input from "../../../../core/components/Input/Input";
import Button from "../../../../core/components/Button/Button";

const ForgotPasswordForm = () => {
    
    const [username,setUsername]=useState('');

    return <div className="w-[624px]  shadow-2xl rounded-[8px] flex flex-col items-center">
        <span className="text-[24px] font-bold leading-9 text-[#212B36] mb-1.5 mt-2">Quên mật khẩu</span>
        <span className="text-[14px] font-normal leading-9 text-[#919EAB] mb-1.5">Vui lòng nhập email đã đăng ký tài khoản</span>
        
        <div className="mb-1.5">
        <Input type="text" label="Email" name="usernameusername" placeholder="Nhập email" required value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        
        <div className="mb-1.5">
            <Button 
                    type="submit"
                     message="Gửi yêu cầu"
                      onClick={() => console.log("Login")} 
                      background="rgba(145, 158, 171, 0.32)" 
                      color="rgba(145, 158, 171, 0.8)"
                      borderColor="rgba(145, 158, 171, 0.32)"
                      />
        </div>

        <div className="mb-6.5">
        <span className="text-[14px] font-normal leading-9 text-[#212B36]">
            Gửi yêu cầu lần tiếp theo:
            <a className="text-[var(--color-primary)]">
              60s
            </a>
        </span>

        </div>

        <div className="mb-0">
    
            <span className="text-[14px] leading-9 font-normal text-[#919EAB] font-sans">
                Bạn đã có tài khoản ? 
                
                <a className="text-[var(--color-primary)]">
                Đăng nhập
                </a>
            </span>
        </div>
    </div>;
};

export default ForgotPasswordForm;