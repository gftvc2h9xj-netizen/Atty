import React, { useEffect, useState } from "react";
import { get, put } from "../services/api.js";
import { useParams } from "react-router-dom";

export default function ArticleView() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [editing, setEditing] = useState(false);
  useEffect(()=> {
    (async ()=>{
      const a = await get(`/articles/${id}`);
      setArticle(a);
    })();
  }, [id]);

  if (!article) return <div>加载中...</div>;

  async function save() {
    await put(`/articles/${id}`, { title: article.title, content: article.content, tags: article.tags });
    setEditing(false);
    const updated = await get(`/articles/${id}`);
    setArticle(updated);
  }

  function exportMd() {
    const md = `# ${article.title}\n\n${article.content}\n\n*原始 Prompt:* ${article.prompt || ""}`;
    const blob = new Blob([md], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${article.title || "article"}.md`;
    a.click();
  }

  return (
    <div>
      {editing ? (
        <div>
          <input value={article.title} onChange={e=>setArticle({...article, title: e.target.value})} style={{ width: "80%" }}/>
          <div>
            <textarea value={article.content} onChange={e=>setArticle({...article, content: e.target.value})} rows={20} style={{ width: "90%" }}/>
          </div>
          <div>
            <input value={(article.tags || []).join(",")} onChange={e=>setArticle({...article, tags: e.target.value.split(",").map(t=>t.trim()).filter(Boolean)})} />
          </div>
          <button onClick={save}>保存</button>
          <button onClick={()=>setEditing(false)}>取消</button>
        </div>
      ) : (
        <div>
          <h2>{article.title}</h2>
          <div style={{ whiteSpace: "pre-wrap" }}>{article.content}</div>
          <div><small>标签: {(article.tags || []).join(", ")}</small></div>
          <div style={{ marginTop: 10 }}>
            <button onClick={()=>setEditing(true)}>编辑</button>
            <button onClick={exportMd}>导出为 Markdown</button>
          </div>
        </div>
      )}
      <hr/>
      <div><strong>原始 Prompt:</strong><div style={{ whiteSpace: "pre-wrap" }}>{article.prompt}</div></div>
    </div>
  );
}
