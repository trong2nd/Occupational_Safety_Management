"use  client";
import { MdError } from "react-icons/md";

import { IoMdClose } from "react-icons/io";

interface FieldProps {
  title: string;
  failed?: boolean;        // dấu ? nếu muốn optional
}

const Field: React.FC<FieldProps> = ({title,failed}) =>{
         
    console.log("Field component");

  const width= failed ? "w-[540px]" : "w-[680px] "; 
    return (
        <>
     <div className={`${width} h-[50px] rounded-[8px] gap-[12px] pr-[12px] pl-[16px] bg-[#FFE7D9] flex items-center justify-between`}>
    
    <div className="flex items-center justify-between">
        <div className="w-[24px] h-[24px] flex items-center justify-center mr-1">

      <MdError className="w-[20px] h-[20px] text-[var(--color-fail-icon)] outline-[var(--color-fail-icon)] rounded-full"/>
        </div>
      <span className="text-[var(--color-fail-text)]">{title}</span>
    </div>
    
      <IoMdClose className="w-[20px] h-[20px] text-[var(--color-fail-text)]" />
    </div>
    
    </>
        
    )
}
export default Field;