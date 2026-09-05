# ui 功能域文档索引

本域收录 `remote-vue-shadcn` 子应用的 UI 组件层与主题层实现文档：shadcn/ui 组件适配、Tailwind v4 主题 token 映射、与主站（Host）外观对齐等。

## 专题索引

| 文档 | 功能模块 | 核心技术 | 说明 |
|------|----------|----------|------|
| [主题变量拆分.md](./主题变量拆分.md) | **样式 token 从 styles.css 拆到 preview-theme.css** | Tailwind v4 `@theme` + CSS 变量 + Module Federation 隔离 | 嵌入 Host 时不覆盖主站主题，独立预览才加载本地 token |

---

*最后更新: 2026-09*
