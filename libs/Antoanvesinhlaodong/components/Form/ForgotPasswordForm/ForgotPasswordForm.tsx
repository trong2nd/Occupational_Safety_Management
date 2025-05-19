"use client";
import { useEffect, useState } from "react";
import Input from "../../../../core/components/Input/Input";
import Button from "../../../../core/components/Button/Button";
import { isValidEmail } from "utils";
import { ForgotPasswordModel } from "../../../../shared/core/models/forgot-pw.model";

interface FieldProps {
    setStep: React.Dispatch<React.SetStateAction<'login' | 'auth' | 'forgot' | 'otp' | 'verify' | 'generate'>>;
    step: 'login' | 'auth' | 'forgot' | 'otp' | 'verify' | 'generate';

    setDisplayField: React.Dispatch<React.SetStateAction<string>>
}


const ForgotPasswordForm:React.FC<FieldProps> = ({setStep , step,  setDisplayField}) => {
    const [email, setEmail] = useState<string>("");
    const [requestAgain, setRequestAgain] = useState<boolean>(false);
    const [countdown, setCountdown] = useState<number>(60);

    useEffect(() => {
        let timer: NodeJS.Timeout;
      
        if (countdown > 0) {
          timer = setInterval(() => {
            setCountdown(prev => prev - 1);
          }, 1000);
        } else if (countdown === 0 && requestAgain) {
          setRequestAgain(false); // Cho phép gửi lại sau khi hết thời gian
        }
      
        return () => clearInterval(timer);
      }, [countdown, requestAgain]);


  const api = "https://be-sample-b2z3.onrender.com/api/auth/forgot-password";

  const handleForgotPassword = async () => {
    if (step !== "forgot") {
      setStep('otp');
      return;
    }

    // Kiểm tra email rỗng
    if (email.trim() === "") {
      setDisplayField('Miss_Email');
      return;
    }

    // Kiểm tra định dạng
    if (!isValidEmail(email)) {
      setDisplayField('FormatEmail');
      return;
    }

    // Tạo model payload
    const payload = new ForgotPasswordModel(email.trim());

    try {
      const res = await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setDisplayField('SendEmailSuccess');
        setRequestAgain(true);
        setCountdown(60); // Bắt đầu đếm ngược 60s
      } else {
        setDisplayField('NotExistEmailInSystem');
      }
    } catch (error) {
      console.error(error);
      setDisplayField('RequestError');
    }
  };

    return <div className=" w-[624px]  shadow-2xl rounded-[8px] flex flex-col items-center z-11 bg-[#fff]">
        <span className="text-[24px] font-bold leading-9 text-[#212B36] mb-1.5 mt-2">Quên mật khẩu</span>
        <span className="text-[14px] font-normal leading-9 text-[#919EAB] mb-1.5">Vui lòng nhập email đã đăng ký tài khoản</span>
        
        <div className="mb-3.5">
        {
            step === "forgot" ? (
                <Input type="text" label="Email" name="usernameusername" placeholder="Nhập email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            ):(    <Input type="text" label="SĐT" name="phone" placeholder="Nhập SĐT" required value={email} onChange={(e) => setEmail(e.target.value)} />)
        }

        </div>
        
        <div className="mb-1.5">
            <Button 
                    type="submit"
                     message="Gửi yêu cầu"
                      onClick={() => {
                        handleForgotPassword();
                      }} 
                      background="#919EAB3D" 
                      color="#919EABCC"
                      borderColor="#919EAB52"
                      value={email}
                    disabled = {email.trim() === "" || requestAgain}
                      />
        </div>

        <div className="mb-1.5">
        <span className="text-[14px] font-normal leading-9 text-[#212B36]">
            Gửi yêu cầu lần tiếp theo: {" "}
            <a className="text-[var(--color-primary)]">
            {countdown}s
            </a>
        </span>

        </div>

        <div className="mb-1.5">
    
            <span className="text-[14px] leading-9 font-normal text-[#919EAB] font-sans">
                Bạn đã có tài khoản ? 
                <a 
                onClick={() => {setStep('login')}}
                className="text-[var(--color-primary)] cursor-pointer select-none">
                Đăng nhập
                </a>
            </span>
        </div>
    </div>;
};

export default ForgotPasswordForm;