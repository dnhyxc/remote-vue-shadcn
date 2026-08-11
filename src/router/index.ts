import {
	createMemoryHistory,
	createRouter,
	createWebHistory,
	type Router,
	type RouterHistory,
} from 'vue-router';
import HomePage from '@/views/home/HomePage.vue';
import InfoPage from '@/views/info/App.vue';
import DetailPage from '@/views/detail/index.vue';

const routes = [
	{ path: '/', name: 'home', component: HomePage },
	{ path: '/info', name: 'info', component: InfoPage },
	{ path: '/detail', name: 'detail', component: DetailPage },
];

export function createAppRouter(
	history: RouterHistory = createWebHistory(),
): Router {
	return createRouter({ history, routes });
}

/** 独立预览 */
export const router = createAppRouter(createWebHistory());

/** Host 嵌入（不改写主站 URL） */
export function createHostRouter(): Router {
	return createAppRouter(createMemoryHistory());
}
