import AuthForm from "../libs/Antoanvesinhlaodong/components/Form/AuthForm/AuthForm";
import ForgotPasswordForm from "../libs/Antoanvesinhlaodong/components/Form/ForgotPasswordForm/ForgotPasswordForm";
// import Login from "../libs/Antoanvesinhlaodong/pages/login/Login";


export default function Home() {
  return (
  <>
  {/* <div className="text-red-500 text-3xl font-bold underline m-5">hee
    </div> */}
    <div className="w-full h-full">
    {/* <Login /> */}
    <div  className="m-5">
    <AuthForm />
    </div>

    <div  className="m-5">
    <ForgotPasswordForm />
    </div>
    </div>
    </>
  );
}
