
'use client';
import React, { useRef, useState, useEffect } from 'react';
import { FaArrowLeft } from "react-icons/fa";
interface OTPVerificationProps {
  length?: number;           // số lượng ô, mặc định 4
  onConfirm: (code: string) => void;
  resendInterval?: number;   // giây để resend, mặc định 60
  phone?: string;            // hiển thị số Zalo
  setStep: React.Dispatch<React.SetStateAction<'login' | 'auth' | 'forgot' | 'otp' | 'verify' | 'generate'>>;
}

const OTPVerification: React.FC<OTPVerificationProps> = ({
  length = 4,
  onConfirm,
  resendInterval = 60,
  phone = '',
  setStep
}) => {
  const [values, setValues] = useState<string[]>(Array(length).fill(''));
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const [seconds, setSeconds] = useState(resendInterval);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (seconds > 0) {
      const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [seconds]);

  const handleChange = (idx: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    if (!val) return;
    const newVals = [...values];
    newVals[idx] = val.charAt(val.length - 1);
    setValues(newVals);
    if (idx < length - 1) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (values[idx]) {
        const newVals = [...values];
        newVals[idx] = '';
        setValues(newVals);
      } else if (idx > 0) {
        inputsRef.current[idx - 1]?.focus();
        const newVals = [...values];
        newVals[idx - 1] = '';
        setValues(newVals);
      }
    }
  };

  const handleResend = () => {
    setSeconds(resendInterval);
    setCanResend(false);
    // TODO: call resend API
  };

  const handleConfirm = () => {
    const code = values.join('');
    onConfirm(code);
    setStep('generate');
  };

  const allFilled = values.every(v => v !== '');

  return (
    <div className="w-full max-w-md bg-white rounded-lg p-6 shadow-lg">
      <div className='flex items-center justify-center relative'>
      <button
      onClick={() => setStep('verify')}
    title="Submit Form"
      className="mb-4 text-left text-gray-500 hover:text-gray-700">
        <FaArrowLeft className='absolute left-0'/>
      </button>
      <h2 className="text-center text-xl font-bold text-gray-800 mb-2">Nhập mã xác thực</h2>
      </div>
      <p className="text-center text-sm text-gray-600 mb-4">
        Mã xác thực OTP đã được gửi qua SĐT Zalo: <span className="font-medium">
        {phone || '0978999000'}</span>
      </p>
      <div className="flex justify-center space-x-3 mb-6">
        {values.map((val, idx) => (
          <input
            key={idx}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={val}
            ref={(el) => {inputsRef.current[idx] = el}}
            onChange={e => handleChange(idx, e)}
            onKeyDown={e => handleKeyDown(idx, e)}
            placeholder=""
            title={`OTP digit ${idx + 1}`}
            aria-label={`OTP digit ${idx + 1}`}
            className="w-12 h-12 text-center text-lg border border-gray-300 rounded focus:border-blue-500 focus:outline-none"
          />
        ))}
      </div>
      <button
        disabled={!allFilled}
        onClick={handleConfirm}
        className={`w-full h-10 mb-4 rounded bg-blue-600 text-white font-medium transition
          ${allFilled ? 'opacity-100' : 'opacity-50 cursor-not-allowed'}`}
      >
        Xác nhận
      </button>
      <div className="text-center text-sm text-gray-600">
        {canResend ? (
          <button onClick={handleResend} className="text-blue-600 hover:underline">
            Gửi lại mã
          </button>
        ) : (
          <span>Gửi yêu cầu lần tiếp theo: <span className="text-blue-600">{seconds}s</span></span>
        )}
      </div>
    </div>
  );
};

export default OTPVerification;