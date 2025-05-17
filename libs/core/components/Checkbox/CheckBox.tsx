'use client';
import React from 'react';
import { IoCheckmark } from 'react-icons/io5';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  className?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange, label, className = '' }) => {
  return (
    <label className={`inline-flex items-center cursor-pointer ${className} font-publicsans font-normal leading-5.5 text-[14px] text-[#212B36]`}>      
      <div
        className={`relative w-5 h-5 rounded-sm border-2 
          ${checked ? 'bg-[var(--color-primary)] border-[var(--color-primary)]' : 'bg-white border-gray-300'}
          flex items-center justify-center transition-colors duration-200
        `}
        onClick={() => onChange(!checked)}
      >
        {checked && (
          <IoCheckmark className="text-white w-4 h-4" />
        )}
      </div>
      {label && (
        <span className="ml-2 select-none text-gray-700">
          {label}
        </span>
      )}
      
    </label>
  );
};

export default Checkbox;