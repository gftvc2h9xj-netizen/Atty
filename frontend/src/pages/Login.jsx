import React, { useState } from "react";
import { post } from "../services/api.js";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    const r = await post("/auth/login", { username, password });
    if (r.token) {
      localStorage.setItem("token", r.token);
      localStorage.setItem("username", r.username);
      nav("/app");
    } else {
      setErr(r.message || "Login failed");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>登录</h2>
      <form onSubmit={submit}>
        <div>
          <input placeholder="用户名" value={username} onChange={e=>setUsername(e.target.value)} />
        </div>
        <div>
          <input type="password" placeholder="密码" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <button type="submit">登录</button>
      </form>
      <div style={{ color: "red" }}>{err}</div>
      <div>
        没有账号？ <a href="/register">去注册</a>
      </div>
    </div>
  );
}
