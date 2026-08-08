import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '@/views/home/HomePage.vue';
import StyleIsolationLab from '@/views/style-isolation-lab/App.vue';
import type { HostBridgeProps } from '@/types/host';

/** 独立预览用的 mock Host bridge（与 Host 注入形状一致） */
const previewBridge: HostBridgeProps = {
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

export const router = createRouter({
	history: createWebHistory(),
	routes: [
		{ path: '/', name: 'home', component: HomePage },
		{
			path: '/style-isolation-lab',
			name: 'lab',
			component: StyleIsolationLab,
			props: { bridge: previewBridge },
		},
	],
});
