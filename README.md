# AI 知识树静态页

基于智源知识树数据构建的单页静态图谱展示页面，支持桌面与手机自适配、拖拽缩放、分类筛选、节点跳转和全屏查看。

## 文件结构

- `knowledge-tree.html`：主页面（样式 + 交互逻辑）
- `knowledge-tree-data.js`：知识图谱数据（节点、连线、分类）

## 功能说明

- 图谱渲染：按预置坐标渲染节点与连线
- 分类图例：点击顶部图例可显示/隐藏对应分类
- 节点交互：
  - 悬停高亮关联节点和连线
  - 点击节点跳转到对应知识树链接
- 画布交互：
  - 鼠标滚轮缩放
  - 鼠标/触控拖拽平移
- 全屏模式：
  - 右下角按钮进入/退出全屏
  - 全屏时自动隐藏顶部广告文案、图例和按钮，仅展示知识图谱
- 移动端适配：
  - 顶部区域和图例响应式布局
  - 节点文字随屏宽自动调整
  - 适配刘海屏安全区

## 快速使用

在当前目录直接打开页面：

```bash
open /Users/jiangym/chat/bot/knowledge-tree.html
```

或使用任意静态服务器访问该目录。

## 可自定义项

- 顶部广告文案：编辑 `knowledge-tree.html` 中 `.top-banner` 的文本内容
- 全屏按钮文案：编辑 `knowledge-tree.html` 中 `refreshFullscreenButton()` 的文本
- 视觉样式：编辑 `knowledge-tree.html` 顶部 `<style>` 中的颜色、字号、间距
- 图谱数据：替换 `knowledge-tree-data.js` 中 `window.KNOWLEDGE_GRAPH_DATA`

## 浏览器兼容说明

- 优先使用标准 Fullscreen API（`requestFullscreen` / `exitFullscreen`）
- 同时兼容 WebKit 前缀全屏 API（`webkitRequestFullscreen` / `webkitExitFullscreen`）

