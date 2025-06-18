"use client";

import LoginPage from "./login/page";
// import useProtectPage from "../libs/core/hooks/useProtectPage";

export default function Home() {
  // useProtectPage();
  return (
    <>
      <div className="w-full relative">
        <LoginPage />
      </div>
    </>
  );
}
