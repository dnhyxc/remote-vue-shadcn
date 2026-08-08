/** 与 Host `HostBridgeProps` 对齐的最小子集（mount(el, bridge) / 根 props.bridge） */
export type HostBridgeProps = {
	api: {
		theme: 'light' | 'dark';
		locale?: 'zh-CN' | 'en-US';
		ui?: {
			showToast?: (options: {
				message: string;
				type?: 'success' | 'error' | 'info' | 'warning';
				title?: string;
			}) => void;
		};
		event?: {
			on: (event: string, handler: (data?: unknown) => void) => void;
			off: (event: string, handler: (data?: unknown) => void) => void;
		};
	};
	plugin: { id: string; version: string; routePath: string };
};
