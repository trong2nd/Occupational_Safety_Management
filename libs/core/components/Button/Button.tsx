"use client"

type TypeButton = "button" | "submit" | "reset" | undefined

interface ButtonProps {
    type?: TypeButton;
    message: string;
    background: string;
    color: string;
    borderColor:string;
    onClick?: () => void;
}

const Button :React.FC<ButtonProps> = ({type, message, onClick, background, color, borderColor}) => {

    return (
        <button type={type} onClick={onClick}
         className={`w-[447px] h-[40px] bg-[${background}] text-[${color}] border-1 border-[${borderColor}]
           font-bold leading-6.5 text-[15px] px-2.5 py-5 rounded-lg
           flex items-center justify-center `}>
            {message}
        </button>
    );
}
export default Button;