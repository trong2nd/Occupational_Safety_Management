"use client";

type TypeButton = "button" | "submit" | "reset" | undefined;

interface ButtonProps {
  type?: TypeButton;
  message: string;
  background: string;
  color: string;
  borderColor: string;
  value?: string;
  onClick?: () => void;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  type,
  message,
  onClick,
  background,
  color,
  borderColor,
  value = "",
  disabled = false,
}) => {
  const hasValue = value.trim() !== "";
  const finalBackground = hasValue ? "var(--color-primary)" : background;
  const finalColor = hasValue ? "#ffffff" : color;
  const finalBorder = hasValue ? "var(--color-primary)" : borderColor;
  return (
    <>
      <button
        type={type}
        onClick={onClick}
        style={{
          color: finalColor,
          background: finalBackground,
          borderColor: finalBorder,
        }}
        className={`w-[447px] h-[40px] border-1 
           font-bold leading-6.5 text-[15px] px-2.5
            py-5 rounded-lg flex items-center justify-center
             ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
            `}
      >
        {message}
      </button>
    </>
  );
};
export default Button;
