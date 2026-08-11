import type { HostBridgeProps } from '@/types/host';

/** 独立预览用的 mock Host bridge（与 Host 注入形状一致） */
export const previewBridge: HostBridgeProps = {
	api: {
		theme: 'light',
		locale: 'zh-CN',
		ui: {
			showToast: ({ message }) => {
				console.info('[preview toast]', message);
			},
		},
	},
	plugin: {
		id: 'vueStyleIsolationLab',
		version: '1.0.0',
		routePath: '/vue-style-lab',
	},
};
