import fs from 'node:fs';
import path from 'node:path';
import { federation } from '@module-federation/vite';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig, loadEnv, type Plugin } from 'vite';

/** MF mf_owner id 递增后 .vite/deps 会失效，serve 时清缓存 */
function clearMfViteDepCache(): Plugin {
	return {
		name: 'clear-mf-vite-dep-cache',
		enforce: 'pre',
		config(config, { command }) {
			if (command !== 'serve') return;
			const root = config.root ? path.resolve(config.root) : process.cwd();
			fs.rmSync(path.join(root, 'node_modules/.vite'), {
				recursive: true,
				force: true,
			});
		},
	};
}

const host = '127.0.0.1';
const port = 9009;
const devOrigin = `http://${host}:${port}`;

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), '');
	const origin = env.VITE_REMOTE_PUBLIC_ORIGIN || devOrigin;

	return {
		base: `${origin}/`,
		plugins: [
			clearMfViteDepCache(),
			vue(),
			tailwindcss(),
			federation({
				name: 'microVue',
				filename: 'remoteEntry.js',
				manifest: true,
				exposes: {
					'./StyleIsolationLab':
						'./src/views/style-isolation-lab/index.ts',
				},
				// Host 不装 / 不 shared vue；本 Remote 自带 runtime + mount API
				shared: {
					vue: { singleton: true, requiredVersion: '^3.5.0' },
				},
				hostInitInjectLocation: 'entry',
				dts: false,
				dev: {
					remoteHmr: true,
				},
			}),
		],
		resolve: {
			alias: {
				'@': path.resolve(__dirname, 'src'),
				'@ui': path.resolve(__dirname, 'src/components/ui'),
			},
			dedupe: ['vue'],
		},
		// 避免把 vue 打进预构建后与运行时再拆一份（嵌入 Host 时 HMR 更稳）
		optimizeDeps: {
			exclude: ['vue'],
		},
		server: {
			host,
			port,
			strictPort: true,
			origin: devOrigin,
			cors: true,
			headers: {
				'Access-Control-Allow-Origin': '*',
			},
		},
		preview: {
			host,
			port,
			strictPort: true,
			cors: true,
		},
		build: {
			target: 'esnext',
			modulePreload: false,
			minify: false,
		},
	};
});
