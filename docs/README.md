# remote-vue-shadcn 实现文档索引

本目录收录 `remote-vue-shadcn` 子应用（Vue 3 + shadcn/ui + Tailwind v4）的功能实现文档。

## 文档列表

### 🏗️ UI 组件与主题

| 文档 | 功能模块 | 核心技术 | 说明 |
|------|----------|----------|------|
| [ui/主题变量拆分.md](./ui/主题变量拆分.md) | **样式 token 从 styles.css 拆到 preview-theme.css** | Tailwind v4 `@theme` + CSS 变量 + Module Federation 隔离 | 嵌入 Host 时不覆盖主站主题，独立预览才加载本地 token |

### 🔗 Host 集成

| 文档 | 功能模块 | 核心技术 | 说明 |
|------|----------|----------|------|
| [app/HostBridge迁移hooks.md](./app/HostBridge迁移hooks.md) | **useHostBridge 从 composables 迁移到 hooks** | Vue provide/inject + 目录重组 + favicon 统一 | composable→hooks 目录迁移、3 处 import 路径更新、favicon 统一为 icon.svg |

---

*最后更新: 2026-09*
