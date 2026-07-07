import React, { useEffect, useState } from "react";
import { get, del } from "../services/api.js";
import { Link } from "react-router-dom";

export default function History() {
  const [list, setList] = useState([]);
  const [q, setQ] = useState("");
  async function load() {
    const res = await get("/articles" + (q ? `?q=${encodeURIComponent(q)}` : ""));
    setList(res || []);
  }
  useEffect(()=> { load(); }, []);
  return (
    <div>
      <h2>文章历史</h2>
      <div>
        <input placeholder="搜索标题/内容/标签" value={q} onChange={e=>setQ(e.target.value)} />
        <button onClick={load}>搜索</button>
      </div>
      <ul>
        {list.map(a => (
          <li key={a._id}>
            <Link to={`/app/article/${a._id}`}>{a.title}</Link> &nbsp;
            <small>{new Date(a.createdAt).toLocaleString()}</small>
            &nbsp;<button onClick={async ()=>{ await del(`/articles/${a._id}`); load(); }}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
