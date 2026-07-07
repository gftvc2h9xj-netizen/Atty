import React, { useEffect, useState, useRef } from "react";
import TodoItem from "./components/TodoItem.jsx";

const STORAGE_KEY = "todo_localstorage_items_v1";

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export default function App() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | completed
  const fileInputRef = useRef();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch (e) {
      console.error("Failed to load todos:", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save todos:", e);
    }
  }, [items]);

  function addItem(e) {
    e?.preventDefault();
    const v = text.trim();
    if (!v) return;
    setItems([{ id: uid(), text: v, done: false, createdAt: Date.now() }, ...items]);
    setText("");
  }

  function updateItem(id, patch) {
    setItems(items.map(it => (it.id === id ? { ...it, ...patch } : it)));
  }

  function removeItem(id) {
    setItems(items.filter(it => it.id !== id));
  }

  function clearCompleted() {
    setItems(items.filter(it => !it.done));
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `todos-${new Date().toISOString().slice(0,19)}.json`;
    a.click();
  }

  function importJSONFile(ev) {
    const f = ev.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed)) throw new Error("Invalid format");
        const merged = parsed.map(it => ({
          id: it.id || uid(),
          text: it.text || "",
          done: !!it.done,
          createdAt: it.createdAt || Date.now()
        }));
        setItems(prev => [...merged, ...prev]);
        fileInputRef.current.value = "";
      } catch (err) {
        alert("导入失败：无效的 JSON 文件");
        console.error(err);
      }
    };
    reader.readAsText(f);
  }

  const filtered = items.filter(it =>
    filter === "all" ? true : filter === "active" ? !it.done : it.done
  );

  const remaining = items.filter(it => !it.done).length;

  return (
    <div className="app">
      <header>
        <h1>待办清单</h1>
        <p className="sub">本地存储 (localStorage) - 离线可用</p>
      </header>

      <main>
        <form onSubmit={addItem} className="add-form">
          <input
            className="input-new"
            placeholder="新增任务，按回车添加"
            value={text}
            onChange={e => setText(e.target.value)}
          />
          <button type="submit">添加</button>
        </form>

        <div className="controls">
          <div className="filters">
            <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>全部</button>
            <button className={filter === "active" ? "active" : ""} onClick={() => setFilter("active")}>未完成</button>
            <button className={filter === "completed" ? "active" : ""} onClick={() => setFilter("completed")}>已完成</button>
          </div>

          <div className="ops">
            <button onClick={clearCompleted}>清除已完成</button>
            <button onClick={exportJSON}>导出 JSON</button>
            <label className="import-label">
              导入 JSON
              <input ref={fileInputRef} type="file" accept="application/json" onChange={importJSONFile} />
            </label>
          </div>
        </div>

        <ul className="list">
          {filtered.length === 0 ? (
            <li className="empty">没有任务</li>
          ) : (
            filtered.map(it => (
              <TodoItem key={it.id} item={it} onToggle={() => updateItem(it.id, { done: !it.done })} onUpdate={(patch) => updateItem(it.id, patch)} onDelete={() => removeItem(it.id)} />
            ))
          )}
        </ul>
      </main>

      <footer>
        <span>{remaining} 项未完成</span>
        <small>（数据保存在浏览器 localStorage）</small>
      </footer>
    </div>
  );
}
