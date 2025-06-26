"use client";
import React, { ChangeEvent } from "react";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";

export type FieldType = "text" | "password" | "select";

interface Option {
  label: string;
  value: string;
}

interface InputProps {
  type: FieldType;
  label: string;
  name: string;
  value?: string | number | readonly string[];
  onChange: (
    e:
      | ChangeEvent<HTMLInputElement>
      | ChangeEvent<HTMLSelectElement>
      | ChangeEvent<HTMLInputElement>
  ) => void;
  placeholder?: string;
  option?: Option[];
  required?: boolean;
  className?: string;
  showPassword?: boolean;
  multiple?: boolean;
}

const Input: React.FC<InputProps> = ({
  type = "text",
  label,
  name,
  value,
  onChange,
  placeholder = "",
  required = false,
  option = [],
  className = "",
  showPassword,
}) => {
  const isPassword = type === "password";
  const [internalShow, setInternalShow] = React.useState(false);
  const show = showPassword ?? internalShow;
  const toggleShow = () => setInternalShow((prev) => !prev);
  const selectedOption = option[0];
  return (
    <div className={`flex flex-col space-y-1 ${className}`}>
      <label
        htmlFor={name}
        className="text-[12px] text-[var(--text-top-input)] h-[18px] pr-0.5 pl-0.5 gap-[3px] absolute z-5 transform translate-y-[-50%] translate-x-[10%] bg-[#fff]"
      >
        {label}
        {required && <span className="text-[var(--text-top-input)]"> *</span>}
      </label>

      {type === "select" ? (
        <select
          id={name}
          name={name}
          defaultValue={selectedOption?.value}
          onChange={(e) => onChange(e)}
          className="w-[447px] h-[40px] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary text-[16px] leading-6"
        >
          <option value="" disabled hidden>
            {placeholder}
          </option>
          {option.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <div className="flex items-center relative">
          <input
            id={name}
            name={name}
            type={isPassword ? (show ? "text" : "password") : type}
            value={value as string | number | undefined}
            onChange={(e) => onChange(e)}
            placeholder={placeholder}
            required={required}
            className="w-[447px] h-[40px] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {isPassword && (
            <div
              onClick={toggleShow}
              className="absolute right-3 cursor-pointer"
            >
              {internalShow ? (
                <>
                  <IoEyeOffOutline className="w-[24px] h-[22px] text-[var(--text-top-input)]" />
                </>
              ) : (
                <>
                  <IoEyeOutline className="w-[24px] h-[22px] text-[var(--text-top-input)]" />
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Input;
