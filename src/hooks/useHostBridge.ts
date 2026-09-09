import { inject, type InjectionKey, type Ref } from 'vue';
import type { HostBridgeProps } from '@/types/host';

export const HOST_BRIDGE_KEY: InjectionKey<Ref<HostBridgeProps>> =
	Symbol('hostBridge');

/** App.vue provide 的 Host bridge */
export function useHostBridge(): Ref<HostBridgeProps> {
	const bridge = inject(HOST_BRIDGE_KEY);
	if (!bridge) {
		throw new Error('useHostBridge() 须在 App.vue 子树内使用');
	}
	return bridge;
}
