import React, { useState } from "react";
import { post } from "../services/api.js";
import { useNavigate } from "react-router-dom";

export default function Generate() {
  const [prompt, setPrompt] = useState("");
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    const r = await post("/articles/generate", { prompt, title, tags: tags.split(",").map(t=>t.trim()).filter(Boolean) });
    setLoading(false);
    if (r._id) {
      nav(`/app/article/${r._id}`);
    } else {
      alert(r.message || "生成失败");
    }
  }

  return (
    <div>
      <h2>生成文章</h2>
      <form onSubmit={submit}>
        <div>
          <input placeholder="文章标题(可选)" value={title} onChange={e=>setTitle(e.target.value)} style={{ width: "80%" }}/>
        </div>
        <div>
          <input placeholder="标签，逗号分隔" value={tags} onChange={e=>setTags(e.target.value)} style={{ width: "80%" }}/>
        </div>
        <div>
          <textarea placeholder="输入生成提示（Prompt）" value={prompt} onChange={e=>setPrompt(e.target.value)} rows={8} style={{ width: "80%" }}/>
        </div>
        <div><button disabled={loading} type="submit">{loading ? "生成中..." : "生成并保存"}</button></div>
      </form>
    </div>
  );
}
