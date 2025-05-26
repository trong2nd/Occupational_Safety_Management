"use client";

// import DepartmentPage from "@libs/Antoanvesinhlaodong/pages/department/Department";

import Login from "@pages/login/Login";
import AuthForm from "@libs/components/Form/AuthForm/AuthForm";
import ForgotPasswordForm from "@libs/components/Form/ForgotPasswordForm/ForgotPasswordForm";
import OTPVerification from "@libs/components/Form/VerificationForm/OtpVerification";
import GererateNewPasswordForm from "@libs/components/Form/GenerateNewPasswordForm/GenerateNewPasswordForm";

import { useState } from "react";

export default function Home() {
  const [step, setStep] = useState<
    "login" | "auth" | "forgot" | "otp" | "verify" | "generate"
  >("login");
  const [displayField, setDisplayField] = useState<string>("");

  return (
    <>
      <div className="w-full h-screen relative">
        <Login
          setStep={setStep}
          displayField={displayField}
          setDisplayField={setDisplayField}
        />
        {step !== "login" && (
          <div className="fixed inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.4)] opacity-0.3 bg-opacity-50 z-6">
            {step === "auth" && <AuthForm setStep={setStep} />}
            {step === "forgot" && (
              <ForgotPasswordForm
                setStep={setStep}
                step={step}
                setDisplayField={setDisplayField}
              />
            )}
            {step === "verify" && (
              <ForgotPasswordForm
                setStep={setStep}
                step={step}
                setDisplayField={setDisplayField}
              />
            )}
            {step === "otp" && (
              <OTPVerification
                length={4}
                onConfirm={() => {}}
                phone=""
                resendInterval={60}
                setStep={setStep}
              />
            )}
            {step === "generate" && (
              <GererateNewPasswordForm setStep={setStep} />
            )}
          </div>
        )}
      </div>
    </>
  );
}
