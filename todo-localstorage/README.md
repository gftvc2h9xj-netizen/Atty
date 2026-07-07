# To‑Do (localStorage)

轻量的 To‑Do 单页应用，使用 React + Vite 实现，任务保存在浏览器 localStorage 中。

功能
- 添加、编辑、删除任务
- 标记完成/未完成
- 过滤（全部 / 未完成 / 已完成）
- 清除已完成
- 导出为 JSON、导入 JSON（合并）
- 自动保存在 localStorage 并从中恢复

运行
1. 安装依赖
   npm install

2. 启动开发服务器
   npm run dev

3. 打开浏览器并访问 Vite 提供的地址（通常 http://localhost:5173）

构建
- npm run build
- npm run preview

说明
- 数据保存在 localStorage 的键： `todo_localstorage_items_v1`
- 导入 JSON 文件应为数组形式，示例： [{"text":"任务1","done":false},{"text":"任务2","done":true}]
