# micro-vue

Vue3 微前端子应用：验证主站 Host 样式隔离对 **Vue Teleport 悬浮层** 是否完整。

Host **不装 Vue**；expose 导出 `mount(el, bridge)`，registry 声明 `"framework": "vue"`。详见 [plugin-info.md](./plugin-info.md)。

```bash
pnpm install
pnpm dev   # http://127.0.0.1:9009
```
