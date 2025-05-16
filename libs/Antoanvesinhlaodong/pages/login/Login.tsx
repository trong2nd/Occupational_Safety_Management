import Field from "../../components/Field/Field";

export default function Login() {
    
    const failed = true;
    const text =  failed  ? `Tài khoản hoặc mật khẩu không đúng. Xin vui lòng thử lại` : "Vui lòng nhập đầy đủ thông tin";
    return (
    <>
    {/* <div className="text-red-500 text-3xl font-bold underline">login</div> */}
    <Field title={text} failed={failed}/>
    </>
    );
}