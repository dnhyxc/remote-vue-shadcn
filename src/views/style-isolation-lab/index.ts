/**
 * MF expose：Host 不装 Vue，须导出 mount(el, bridge)。
 * registry `"framework": "vue"`；样式必须在本入口 import（Host 不跑 main.ts）。
 */
import { createApp, reactive } from 'vue';
import type { HostBridgeProps } from '@/types/host';
import '@/styles.css';
import App from './App.vue';

export function mount(el: HTMLElement, bridge: HostBridgeProps) {
  // 同一 bridge 对象会被 Host 热更新 api/locale；reactive 后根组件可响应
  const app = createApp(App, { bridge: reactive(bridge) });
  app.mount(el);
  return () => app.unmount();
}

export default { mount };
