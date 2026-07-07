import React, { useState } from "react";
import { post } from "../services/api.js";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    const r = await post("/auth/register", { username, password, email });
    if (r.token) {
      localStorage.setItem("token", r.token);
      localStorage.setItem("username", r.username);
      nav("/app");
    } else {
      setErr(r.message || "Register failed");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>注册</h2>
      <form onSubmit={submit}>
        <div><input placeholder="用户名" value={username} onChange={e=>setUsername(e.target.value)} /></div>
        <div><input placeholder="邮箱(可选)" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><input type="password" placeholder="密码" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <button type="submit">注册</button>
      </form>
      <div style={{ color: "red" }}>{err}</div>
      <div>已有账号？ <a href="/login">去登录</a></div>
    </div>
  );
}
