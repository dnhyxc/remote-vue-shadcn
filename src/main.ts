import { createApp } from 'vue';
import App from './App.vue';
import { previewBridge } from './previewBridge';
import { router } from './router/index.ts';
import './styles.css';
import './preview-theme.css';

// previewBridge 作为示例，实际使用时需要从 Host 注入
createApp(App, { bridge: previewBridge }).use(router).mount('#app');
