<script setup lang="ts">
import { FlaskConical } from '@lucide/vue';
import { RouterLink } from 'vue-router';
import { Button } from '@/components/ui/button';
</script>

<template>
	<div
		class="flex h-full min-h-0 flex-col items-start justify-center gap-4 bg-theme-background p-8 text-textcolor"
	>
		<div class="flex items-center gap-2 text-teal-500">
			<FlaskConical class="size-6" />
			<span class="text-sm font-medium">micro-vue</span>
		</div>
		<h1 class="text-2xl font-semibold">Vue3 MF 子应用（样式隔离实验室）</h1>
		<p class="max-w-xl text-sm text-muted-foreground">
			独立预览端口
			<code class="text-teal-500">9009</code>
			。嵌入 Host 时 expose
			<code class="text-teal-500">./StyleIsolationLab</code>
			（
			<code class="text-teal-500">mount(el, bridge)</code>
			+
			<code class="text-teal-500">framework: vue</code>
			）。
		</p>
		<Button as-child class="bg-teal-500 text-white hover:bg-teal-600">
			<RouterLink to="/style-isolation-lab">打开实验室页</RouterLink>
		</Button>
	</div>
</template>
