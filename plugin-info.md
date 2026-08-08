# micro-vue

Vue3 Module Federation 子应用，用于**验收 Host 样式隔离**（`@scope([data-mf-style-realm])` + Portal/Teleport 收编）。

| 项 | 值 |
| -- | -- |
| federation `name` | `microVue` |
| 开发端口 | **9009** |
| expose | `./StyleIsolationLab` |
| registry `id` | `vueStyleIsolationLab` |
| `framework` | registry `"framework": "vue"`（Host 调 Remote `mount`，**Host 不装 Vue**） |
| entry | `http://127.0.0.1:9009/mf-manifest.json` |

## 技术栈

pnpm + Vite + Vue 3 + Tailwind CSS v4 + shadcn-vue（reka-ui）+ `@lucide/vue`

样式 token / `@theme` **对齐** `apps/micro/src/styles.css`（见本仓 `src/styles.css`）。  
**每个 MF expose 入口必须 `import '@/styles.css'`**（Host 不执行 `main.ts`）；与 `apps/micro` 各页面入口一致。

## 与 Host 的契约

Host **不安装 Vue**。expose 须导出 `mount(el, bridge)`（或 `{ mount }`）；在 mount 内 `createApp`。registry 写 `"framework": "vue"`。

```ts
// src/views/style-isolation-lab/index.ts
import { createApp, reactive } from 'vue';
import type { HostBridgeProps } from '@/types/host';
import '@/styles.css';
import App from './App.vue';

export function mount(el: HTMLElement, bridge: HostBridgeProps) {
	const app = createApp(App, { bridge: reactive(bridge) });
	app.mount(el);
	return () => app.unmount();
}

export default { mount };
```

根组件接收 `props.bridge`（`HostBridgeProps`）。**不要**直接 `export { default } from './App.vue'`，也**不要**自建 React 桥。

## 实验室覆盖的悬浮层

Tooltip / Popover / Toast (vue-sonner) / Dialog / Sheet / Context Menu（均 Teleport → body）。

## 启动

```bash
cd /Users/dnhyxc/Documents/code/micro-vue
pnpm install
pnpm dev
```

- 独立预览：`http://127.0.0.1:9009/style-isolation-lab`
- Host：启用 registry `vueStyleIsolationLab` → 侧栏「Vue 样式实验室」
