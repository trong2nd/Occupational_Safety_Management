"use client";
import { useState } from "react";
// import Field from "../../components/Field/Field";

import Input from "../../components/Input/Input";

export default function Login() {
    
    const [username, setUsername] =useState('');
    const [password, setPassword] = useState('');
    const [department, setDepartment] =useState('');

    return (
    <>
    
    {/* <Field type="success" message="Chưa nhập tên đăng nhập" caseType="SendEmailSuccess" onClose={() => {}} />
    <Field type="error" message="Tài khoản hoặc mật khẩu không đúng. Xin vui lòng thử lại" caseType="Incorect_Username_Password" onClose={() => {}} />
    <Field type="error" message="Vui lòng nhập đầy đủ thông tin" caseType="Miss_Username_Password" onClose={() => {}} />
    <Field type="error" message="Email chưa đăng ký trong hệ thống. Xin vui lòng thử lại sau" caseType="NotExistEmailInSystem" onClose={() => {}} />
    <Field type="error" message="Vui lòng nhập đúng định dạng email, Định dạng đúng … @..." caseType="FormatEmail" onClose={() => {}} /> */}

    {/* <Input type="text" label="Tên tài khoản" name="usernameusername" placeholder="Nhập email" required value={username} onChange={(e) => setUsername(e.target.value)} />
    <Input type="password" label="Mật khẩu" name="password" placeholder="Nhập mật khẩu" required value={password}  onChange={(e) => setPassword(e.target.value)}/>
    <Input type="select" label="Đơn vị" name="role" placeholder="Vai trò" option={[{label:"Admin",value:"admin"},{label:"User",value:"user"}]}
    value={department}
    onChange={(e) => setDepartment(e.target.value)}
    required /> */}

    </>
    );
}