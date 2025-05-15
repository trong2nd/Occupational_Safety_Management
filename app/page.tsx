// import { useState } from "react";

import { MdErrorOutline } from "react-icons/md";
import { MdOutlineCancel } from "react-icons/md";
export default function Home() {

  // const [failed, setFailed] = useState(false);

  // 1. Component notice

  const failed = false;

  const width= failed ? "w-[540px]" : "w-[680px] "; 
  return (
    <>

    <div className={`${width} h-[50px] rounded-[8px] gap-[12px] pr-[12px] pl-[16px] bg-[#FFE7D9] flex items-center justify-between`}>
    
    <div className="flex justify-between">
      <MdErrorOutline className="w-[24px] h-[24px] text-[#FF4842]"/>
      <span className="text-[#7A0C2E]">Tài khoản hoặc mật khẩu không đúng. Xin vui lòng thử lại</span>
    </div>
    
      <MdOutlineCancel className="w-[20px] h-[20px] text-[#7A0C2E]" />
    </div>
    
    </>
  );
}
