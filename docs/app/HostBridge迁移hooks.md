# HostBridge 迁移 hooks

## 1. 背景

`remote-vue-shadcn` 子应用中，`useHostBridge`（注入 Host bridge 的组合函数）原放在 `src/composables/useHostBridge.ts`。随着项目演进，React 侧 `remote-react-shadcn` 已统一使用 `hooks/` 目录管理生命周期钩子；Vue 侧虽然 composable 是社区惯例名，但为了在多个微前端子应用间保持目录命名一致、降低跨项目维护成本，本轮将 `useHostBridge` 从 `composables/` 迁移到 `hooks/`，并同步更新所有引用路径。同时统一 favicon 资产、补充关键注释。

## 2. 改动清单

| 改动 | 文件 | 说明 |
| ---- | ---- | ---- |
| 目录迁移 | `src/composables/useHostBridge.ts` → `src/hooks/useHostBridge.ts` | 文件整体移动，目录 `composables/` 清空删除 |
| import 路径更新 ×3 | `src/App.vue`、`src/views/detail/index.vue`、`src/views/info/App.vue` | `@/composables/useHostBridge` → `@/hooks/useHostBridge` |
| 注释补充 | `src/App.vue`、`src/views/info/index.ts` | provide 处补说明、MF 暴露函数补 JSDoc |
| favicon 统一 | `index.html`、`public/favicon.svg`、`public/icons.svg`、`public/icon.svg` | 删除旧 favicon.svg 与闲置 icons.svg，新增统一 icon.svg 并在 index.html 引用 |

## 3. 改动前 / 改动后对比

### 3.1 useHostBridge 文件迁移

文件内容本身未改，仅移动路径。此处贴「改动前」（原 composables 路径）与「改动后」（新 hooks 路径）的完整符号定义，两块内容一致。

来源：`remote-vue-shadcn/src/composables/useHostBridge.ts` · **改动前** · 约第 1–14 行（整文件）

```typescript
// 从 vue 运行时导入 inject（依赖注入取值）、InjectionKey（类型安全的注入键）与 Ref（响应式引用类型）
import { inject, type InjectionKey, type Ref } from 'vue';
// 从类型模块导入 HostBridgeProps 类型，约束 bridge 对象的形状
import type { HostBridgeProps } from '@/types/host';

// 声明并导出全局唯一的注入键 HOST_BRIDGE_KEY，携带 Ref<HostBridgeProps> 类型信息
export const HOST_BRIDGE_KEY: InjectionKey<Ref<HostBridgeProps>> =
	// 使用 Symbol 保证键值全局唯一，避免字符串键冲突
	Symbol('hostBridge');

/** App.vue provide 的 Host bridge */
// 声明并导出 useHostBridge 组合函数，返回 Ref<HostBridgeProps>
export function useHostBridge(): Ref<HostBridgeProps> {
	// 通过注入键从上层组件树取 bridge；若未 provide 则返回 undefined
	const bridge = inject(HOST_BRIDGE_KEY);
	// 如果取不到 bridge，说明当前调用位置在 provide 之外，直接抛错阻止继续
	if (!bridge) {
		throw new Error('useHostBridge() 须在 App.vue 子树内使用');
	}
	// 返回注入到的 bridge 响应式引用
	return bridge;
}
```

来源：`remote-vue-shadcn/src/hooks/useHostBridge.ts` · **改动后** · 约第 1–14 行（整文件）

```typescript
// 从 vue 运行时导入 inject（依赖注入取值）、InjectionKey（类型安全的注入键）与 Ref（响应式引用类型）
import { inject, type InjectionKey, type Ref } from 'vue';
// 从类型模块导入 HostBridgeProps 类型，约束 bridge 对象的形状
import type { HostBridgeProps } from '@/types/host';

// 声明并导出全局唯一的注入键 HOST_BRIDGE_KEY，携带 Ref<HostBridgeProps> 类型信息
export const HOST_BRIDGE_KEY: InjectionKey<Ref<HostBridgeProps>> =
	// 使用 Symbol 保证键值全局唯一，避免字符串键冲突
	Symbol('hostBridge');

/** App.vue provide 的 Host bridge */
// 声明并导出 useHostBridge 组合函数，返回 Ref<HostBridgeProps>
export function useHostBridge(): Ref<HostBridgeProps> {
	// 通过注入键从上层组件树取 bridge；若未 provide 则返回 undefined
	const bridge = inject(HOST_BRIDGE_KEY);
	// 如果取不到 bridge，说明当前调用位置在 provide 之外，直接抛错阻止继续
	if (!bridge) {
		throw new Error('useHostBridge() 须在 App.vue 子树内使用');
	}
	// 返回注入到的 bridge 响应式引用
	return bridge;
}
```

**变更摘要**：文件内容完全不变，仅将路径从 `src/composables/useHostBridge.ts` 移至 `src/hooks/useHostBridge.ts`；原 `composables/` 目录随之删除。

### 3.2 App.vue：import 路径更新 + provide 注释

来源：`remote-vue-shadcn/src/App.vue` · **改动前** · `<script setup>` 段约第 7–16 行

```typescript
// 从 vue 导入 provide（向下注入）与 toRef（把 props 的属性转为 ref）
import { provide, toRef } from 'vue';
// 从 vue-router 导入 RouterView 路由出口组件
import { RouterView } from 'vue-router';
// 从 composables 目录导入注入键（改动前的旧路径）
import { HOST_BRIDGE_KEY } from '@/composables/useHostBridge';
// 从类型模块导入 HostBridgeProps，约束 props 形状
import type { HostBridgeProps } from '@/types/host';

// 声明组件 props，接收来自 Host 的 bridge 对象
const props = defineProps<{
	bridge: HostBridgeProps;
}>();

// 通过 provide 将 props.bridge 以响应式 ref 形式注入到子组件树
provide(HOST_BRIDGE_KEY, toRef(props, 'bridge'));
```

来源：`remote-vue-shadcn/src/App.vue` · **改动后** · `<script setup>` 段约第 7–17 行

```typescript
// 从 vue 导入 provide（向下注入）与 toRef（把 props 的属性转为 ref）
import { provide, toRef } from 'vue';
// 从 vue-router 导入 RouterView 路由出口组件
import { RouterView } from 'vue-router';
// 从 hooks 目录导入注入键（改动后的新路径，与 React 侧子应用目录命名一致）
import { HOST_BRIDGE_KEY } from '@/hooks/useHostBridge';
// 从类型模块导入 HostBridgeProps，约束 props 形状
import type { HostBridgeProps } from '@/types/host';

// 声明组件 props，接收来自 Host 的 bridge 对象
const props = defineProps<{
	bridge: HostBridgeProps;
}>();

/**
 * 提供 Host bridge
 */
// 通过 provide 将 props.bridge 以响应式 ref 形式注入到子组件树
provide(HOST_BRIDGE_KEY, toRef(props, 'bridge'));
```

**变更摘要**：import 路径 `@/composables/useHostBridge` → `@/hooks/useHostBridge`；provide 调用上方补充 JSDoc 注释。

### 3.3 detail/index.vue：import 路径更新

来源：`remote-vue-shadcn/src/views/detail/index.vue` · **改动前** · `<script setup>` 段约第 6 行

```typescript
// 从 composables 目录导入 useHostBridge 组合函数（改动前的旧路径）
import { useHostBridge } from '@/composables/useHostBridge';

// 在组件 setup 阶段调用 useHostBridge，拿到注入的 bridge 响应式引用
const bridge = useHostBridge();
// 创建路由实例，供模板内跳转使用
const router = useRouter();
```

来源：`remote-vue-shadcn/src/views/detail/index.vue` · **改动后** · `<script setup>` 段约第 6 行

```typescript
// 从 hooks 目录导入 useHostBridge 组合函数（改动后的新路径）
import { useHostBridge } from '@/hooks/useHostBridge';

// 在组件 setup 阶段调用 useHostBridge，拿到注入的 bridge 响应式引用
const bridge = useHostBridge();
// 创建路由实例，供模板内跳转使用
const router = useRouter();
```

**变更摘要**：import 路径 `@/composables/useHostBridge` → `@/hooks/useHostBridge`。

### 3.4 info/App.vue：import 路径更新

来源：`remote-vue-shadcn/src/views/info/App.vue` · **改动前** · `<script setup>` 段约第 17 行

```typescript
// 从组件库导入 Button 组件
import { Button } from '@/components/ui/button';
// 从 composables 目录导入 useHostBridge（改动前的旧路径）
import { useHostBridge } from '@/composables/useHostBridge';
// 从组件库导入 ContextMenu 及其子组件，用于右键菜单交互
import {
	ContextMenu,
	ContextMenuContent,
```

来源：`remote-vue-shadcn/src/views/info/App.vue` · **改动后** · `<script setup>` 段约第 17 行

```typescript
// 从组件库导入 Button 组件
import { Button } from '@/components/ui/button';
// 从 hooks 目录导入 useHostBridge（改动后的新路径）
import { useHostBridge } from '@/hooks/useHostBridge';
// 从组件库导入 ContextMenu 及其子组件，用于右键菜单交互
import {
	ContextMenu,
	ContextMenuContent,
```

**变更摘要**：import 路径 `@/composables/useHostBridge` → `@/hooks/useHostBridge`。

### 3.5 info/index.ts：MF 暴露函数注释补充

来源：`remote-vue-shadcn/src/views/info/index.ts` · **改动前** · 约第 10–31 行（mount / activate / deactivate 完整定义）

```typescript
// 从 vue 导入 createApp 工厂函数与 reactive 响应式包装
import { createApp, reactive } from 'vue';
// 导入根组件 App
import App from './App.vue';
// 从路由模块导入 createHostRouter 工厂，创建带预置路由表的 router 实例
import { createHostRouter } from '@/router';
// 导入 HostBridgeProps 类型，约束 bridge 形状
import type { HostBridgeProps } from '@/types/host';
// 引入全局样式入口，确保样式被打包
import '@/styles.css';

// MF（Module Federation）暴露给 Host 的挂载函数：Host 不安装 Vue，由子应用自行创建实例并挂载到容器
export function mount(el: HTMLElement, bridge: HostBridgeProps) {
	// 创建带预置路由的 router 实例
	const router = createHostRouter();
	// 创建 App 实例，并通过 props 把 bridge 传给根组件（reactive 保证响应式）
	const app = createApp(App, {
		bridge: reactive(bridge) as HostBridgeProps,
	});
	// 让 App 使用上面创建的 router
	app.use(router);
	// 将 App 实例挂载到 Host 提供的 DOM 容器
	app.mount(el);
	// 返回卸载函数，供 Host 在切走子应用时调用
	return () => app.unmount();
}

// 子应用激活钩子：Host 进入该子应用时回调
function activate(bridge: HostBridgeProps) {
	// 打印日志用于调试
	console.log('[style-isolation-lab] activate', bridge);
}

// 子应用停用钩子：Host 切走该子应用时回调
function deactivate() {
	// 打印日志用于调试
	console.log('[style-isolation-lab] deactivate');
}
```

来源：`remote-vue-shadcn/src/views/info/index.ts` · **改动后** · 约第 10–33 行（mount / activate / deactivate 完整定义）

```typescript
// 从 vue 导入 createApp 工厂函数与 reactive 响应式包装
import { createApp, reactive } from 'vue';
// 导入根组件 App
import App from './App.vue';
// 从路由模块导入 createHostRouter 工厂，创建带预置路由表的 router 实例
import { createHostRouter } from '@/router';
// 导入 HostBridgeProps 类型，约束 bridge 形状
import type { HostBridgeProps } from '@/types/host';
// 引入全局样式入口，确保样式被打包
import '@/styles.css';

// MF expose：Host 不装 Vue，须导出 mount(el, bridge)。
// MF（Module Federation）暴露给 Host 的挂载函数：Host 不安装 Vue，由子应用自行创建实例并挂载到容器
export function mount(el: HTMLElement, bridge: HostBridgeProps) {
	// 创建带预置路由的 router 实例
	const router = createHostRouter();
	// 创建 App 实例，并提供 Host bridge
	// 通过 props 把 bridge 传给根组件（reactive 保证响应式）
	const app = createApp(App, {
		bridge: reactive(bridge) as HostBridgeProps,
	});
	// 让 App 使用上面创建的 router
	app.use(router);
	// 将 App 实例挂载到 Host 提供的 DOM 容器
	app.mount(el);
	// 返回卸载函数，供 Host 在切走子应用时调用
	return () => app.unmount();
}

// 激活 App
// 子应用激活钩子：Host 进入该子应用时回调
function activate(bridge: HostBridgeProps) {
	// 打印日志用于调试
	console.log('[style-isolation-lab] activate', bridge);
}

// 停用 App
// 子应用停用钩子：Host 切走该子应用时回调
function deactivate() {
	// 打印日志用于调试
	console.log('[style-isolation-lab] deactivate');
}
```

**变更摘要**：在 `mount`、`activate`、`deactivate` 三个函数上方补充中文 JSDoc 注释，标明 MF 暴露约定与生命周期钩子用途。

### 3.6 favicon 统一

来源：`remote-vue-shadcn/index.html` · **改动前** · `<head>` 段约第 3–8 行

```html
<!-- HTML 文档声明，语言为简体中文 -->
<html lang="zh-CN">
	<head>
		<!-- 字符编码声明 -->
		<meta charset="UTF-8" />
		<!-- 视口设置：宽度等于设备宽度，初始缩放 1.0 -->
		<meta name="viewport" content="width=device-width, initial-scale=1.0" />
		<!-- 页面标题 -->
		<title>micro-vue · Style Isolation Lab</title>
	</head>
```

来源：`remote-vue-shadcn/index.html` · **改动后** · `<head>` 段约第 3–9 行

```html
<!-- HTML 文档声明，语言为简体中文 -->
<html lang="zh-CN">
	<head>
		<!-- 字符编码声明 -->
		<meta charset="UTF-8" />
		<!-- favicon 引用：统一指向 /icon.svg（改动后新增） -->
		<link rel="icon" type="image/svg+xml" href="/icon.svg" />
		<!-- 视口设置：宽度等于设备宽度，初始缩放 1.0 -->
		<meta name="viewport" content="width=device-width, initial-scale=1.0" />
		<!-- 页面标题 -->
		<title>micro-vue · Style Isolation Lab</title>
	</head>
```

**变更摘要**：新增 `<link rel="icon">` 指向 `/icon.svg`。

同时进行资产清理：

| 操作 | 文件 | 说明 |
| ---- | ---- | ---- |
| 删除 | `public/favicon.svg` | 旧版紫色调 favicon（带渐变光效），替换为统一品牌 icon |
| 删除 | `public/icons.svg` | 闲置的社交图标 sprite（bluesky / discord / github / x 等），当前页面未使用 |
| 新增 | `public/icon.svg` | 统一品牌 favicon，黑色「M」字形简洁设计，供 index.html 引用 |

## 4. 实现思路

### 4.1 为什么迁移到 hooks/

- **跨子应用命名一致性**：`remote-react-shadcn` 侧已使用 `hooks/` 管理生命周期钩子（`activate` / `deactivate`），Vue 侧统一后，维护者在多个微前端子应用间切换时目录认知一致。
- **语义更贴合**：`useHostBridge` 的本质是「注入 Host bridge 的 hook」，与 `composables/`（通用组合函数容器）相比，`hooks/` 更聚焦于「集成钩子」这一职责。
- **原目录可安全删除**：迁移后 `src/composables/` 下无其它文件，直接删除目录，避免空目录残留。

### 4.2 迁移步骤

1. 创建 `src/hooks/useHostBridge.ts`，内容与原文件一致。
2. 全局搜索 `@/composables/useHostBridge`，更新为 `@/hooks/useHostBridge`，共命中 3 处：`src/App.vue`、`src/views/detail/index.vue`、`src/views/info/App.vue`。
3. 删除 `src/composables/useHostBridge.ts` 及空目录。

### 4.3 favicon 统一策略

- 旧 `favicon.svg`（紫色渐变光效）与 Host 品牌不统一，删除后改用 `icon.svg`（黑色「M」字形）。
- `icons.svg` 为社交图标 sprite，当前页面无引用，一并删除减少打包产物体积。
- `index.html` 添加 `<link rel="icon" type="image/svg+xml" href="/icon.svg" />`，Vite 会将 `public/` 下的静态资源原样输出到构建根目录，引用路径 `/icon.svg` 在开发与生产环境均生效。

### 4.4 注释补充原则

- 仅在「函数声明」与「关键 provide 调用」处补充 JSDoc，不逐行注释模板或常规 import。
- `info/index.ts` 的 `mount` / `activate` / `deactivate` 是 Module Federation 暴露给 Host 的约定函数，补充注释有助于后续维护者理解 MF 约定。

## 5. 验收清单

- [x] `src/hooks/useHostBridge.ts` 存在且内容完整
- [x] `src/composables/` 目录已删除
- [x] `src/App.vue`、`src/views/detail/index.vue`、`src/views/info/App.vue` 三处 import 路径已更新
- [x] `index.html` 引用 `/icon.svg`
- [x] `public/favicon.svg`、`public/icons.svg` 已删除
- [x] `public/icon.svg` 存在
- [x] `src/App.vue` provide 处补充注释
- [x] `src/views/info/index.ts` mount / activate / deactivate 补充注释
- [x] 项目可正常构建（`pnpm build`）与开发（`pnpm dev`）

---

*若与仓库最新源码不一致，以源码为准。*
