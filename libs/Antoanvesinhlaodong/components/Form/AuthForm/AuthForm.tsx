"use client"

import Button from "../../../../core/components/Button/Button"

const AuthForm = () => {
    return (
        <div className="w-[531px] h-[209px] rounded-[8px] bg-[#fff] shadow-2xl px-2.5 py-0.75 gap-2.5 flex flex-col items-center ">
            <span className="w-[613px h-[36px] font-bold leading-9 text-[24px] text-[#212B36] font-sans gap-2">Vui lòng chọn phương thức</span>
            
            <div className="w-[447px] h-[40px] flex flex-col items-center justify-between gap-3.75">
                <Button
                 type="button"
                 message="Gửi mã xác thực qua Zalo"
                 onClick={() => {}} 
                 color="var(--text-primary)"
                background="var(--color-primary)"
                borderColor="#1890FF7A"
                />

                <Button
                 type="button"
                  message="Gửi mã xác thực qua Email" 
                  onClick={() => {}} 
                  background="var(--text-primary)"
                color="var(--color-primary)"
                borderColor="#1890FF7A"
                  />
            
            <span className="text-[14px] leading-9 font-normal text-[#919EAB] font-sans">
                Bạn đã có tài khoản ? 
                
                <a className="text-[var(--color-primary)]">
                Đăng nhập
                </a>
            </span>
            </div>

        </div>
    )
}

export default AuthForm