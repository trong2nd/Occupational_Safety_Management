"use client"

import Button from "../../../../core/components/Button/Button"

interface AuthFormProps {
    setStep: React.Dispatch<React.SetStateAction<'login' | 'auth' | 'forgot' | 'otp' | 'verify' | 'generate'>>;
}
const AuthForm:React.FC<AuthFormProps> = ({setStep}) => {
    return (
        <div className="relative w-[531px] h-[209px] rounded-[8px] bg-[#fff] shadow-2xl px-2.5 py-0.75 gap-2.5 flex flex-col items-center z-11">
            <span className="w-[613px h-[36px] font-bold leading-9 text-[24px] text-[#212B36] font-sans gap-2">Vui lòng chọn phương thức</span>
            
            <div className="w-[447px] h-[40px] flex flex-col items-center justify-between gap-3.75">
                <Button
                 type="button"
                 message="Gửi mã xác thực qua Zalo"
                 onClick={() => {setStep('verify')}} 
                 color="#ffffff"
                background="var(--color-primary)"
                borderColor="#1890FF7A"
                />

                <Button
                 type="button"
                  message="Gửi mã xác thực qua Email" 
                  onClick={() => {setStep('forgot')}} 
                  background={`var(--text-primary)`}
                color="var(--color-primary)"
                borderColor="#1890FF7A"
                  />
            
            <span className="text-[14px] leading-9 font-normal text-[#919EAB] font-sans">
                Bạn đã có tài khoản ? 
                
                <a 
                onClick={() => {setStep('login')}}
                className="text-[var(--color-primary)] select-none">
                Đăng nhập
                </a>
            </span>
            </div>

        </div>
    )
}

export default AuthForm