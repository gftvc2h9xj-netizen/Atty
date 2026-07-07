import React from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Generate from "./Generate.jsx";
import History from "./History.jsx";
import ArticleView from "./ArticleView.jsx";

export default function Dashboard() {
  const nav = useNavigate();
  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    nav("/login");
  }
  return (
    <div style={{ display: "flex" }}>
      <aside style={{ width: 220, padding: 20, borderRight: "1px solid #ddd" }}>
        <h3>AI 文章系统</h3>
        <div>用户: {localStorage.getItem("username")}</div>
        <nav style={{ marginTop: 10 }}>
          <div><Link to="generate">生成文章</Link></div>
          <div><Link to="history">文章历史</Link></div>
        </nav>
        <div style={{ marginTop: 20 }}><button onClick={logout}>登出</button></div>
      </aside>
      <main style={{ padding: 20, flex: 1 }}>
        <Routes>
          <Route path="/" element={<Generate/>} />
          <Route path="generate" element={<Generate/>} />
          <Route path="history" element={<History/>} />
          <Route path="article/:id" element={<ArticleView/>} />
        </Routes>
      </main>
    </div>
  );
}
