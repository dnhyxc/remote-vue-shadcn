/**
 * MF expose：Host 不装 Vue，须导出 mount(el, bridge)。
 * 与独立预览相同：createApp(App).use(router).mount(el)；仅 history 换成 Memory。
 */
import { createApp, reactive } from 'vue';
import App from '@/App.vue';
import { createHostRouter } from '@/router';
import type { HostBridgeProps } from '@/types/host';
import '@/styles.css';

// MF expose：Host 不装 Vue，须导出 mount(el, bridge)。
export function mount(el: HTMLElement, bridge: HostBridgeProps) {
	const router = createHostRouter();
	// 创建 App 实例，并提供 Host bridge
	const app = createApp(App, {
		bridge: reactive(bridge) as HostBridgeProps,
	});
	app.use(router);
	void router.replace({ name: 'info' });
	app.mount(el);
	return () => app.unmount();
}

// 激活 App
function activate(bridge: HostBridgeProps) {
	console.log('[style-isolation-lab] activate', bridge);
}

// 停用 App
function deactivate() {
	console.log('[style-isolation-lab] deactivate');
}

export default { mount, activate, deactivate };
