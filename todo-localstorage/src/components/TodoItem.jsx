import React, { useState } from "react";

export default function TodoItem({ item, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(item.text);

  function save() {
    const v = text.trim();
    if (!v) {
      onDelete();
      return;
    }
    onUpdate({ text: v });
    setEditing(false);
  }

  return (
    <li className={`todo-item ${item.done ? "done" : ""}`}>
      <label className="check">
        <input type="checkbox" checked={item.done} onChange={onToggle} />
        {!editing ? (
          <span className="text" onDoubleClick={() => { setEditing(true); setText(item.text); }}>{item.text}</span>
        ) : (
          <input className="edit-input" value={text} onChange={e => setText(e.target.value)} onBlur={save} onKeyDown={e => { if (e.key === "Enter") save(); if (e.key === "Escape") { setEditing(false); setText(item.text); } }} autoFocus />
        )}
      </label>
      <div className="meta">
        <small>{new Date(item.createdAt).toLocaleString()}</small>
        <button className="del" onClick={onDelete} title="删除">删除</button>
      </div>
    </li>
  );
}
