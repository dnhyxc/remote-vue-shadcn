<script setup lang="ts">
import { ArrowLeft, FileText, FlaskConical } from '@lucide/vue';
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { Button } from '@/components/ui/button';
import { useHostBridge } from '@/composables/useHostBridge';

const bridge = useHostBridge();
const router = useRouter();
const theme = computed(() => bridge.value?.api?.theme);
</script>

<template>
	<div
		class="rounded-md border border-theme-border box-border flex h-full min-h-0 w-full flex-col gap-4 overflow-auto bg-theme-background p-5.5 text-textcolor"
		:class="theme === 'dark' ? 'dark' : ''">
		<header class="min-w-0">
			<div class="mb-1 flex items-center gap-2 text-teal-500">
				<FlaskConical class="size-5" />
				<span class="text-sm font-medium">Vue3 Detail</span>
			</div>
			<h1 class="text-xl font-semibold text-textcolor">Detail Page</h1>
			<p class="mt-1 text-sm text-muted-foreground">
				标准 vue-router：router.push('/info')；嵌入 Host 时 MemoryHistory
			</p>
		</header>

		<Button variant="outline" size="sm" class="w-fit" @click="router.push('/info')">
			<ArrowLeft class="size-4" />
			返回说明页
		</Button>

		<section class="rounded-md border border-theme-border bg-theme-card p-6 shadow-sm">
			<div class="mb-4 flex items-center gap-3">
				<div class="flex size-12 items-center justify-center rounded-lg bg-teal-500/10">
					<FileText class="size-6 text-teal-500" />
				</div>
				<div>
					<h2 class="text-lg font-semibold text-textcolor">项目详情</h2>
					<p class="text-sm text-muted-foreground">
						plugin=
						<code class="text-teal-500">{{ bridge?.plugin?.id }}</code>
						· v{{ bridge?.plugin?.version }}
					</p>
				</div>
			</div>
			<div class="grid gap-4 sm:grid-cols-2">
				<div class="space-y-1">
					<span class="text-xs text-muted-foreground">项目名称</span>
					<p class="text-sm font-medium">remote-vue-shadcn</p>
				</div>
				<div class="space-y-1">
					<span class="text-xs text-muted-foreground">框架</span>
					<p class="text-sm font-medium">Vue 3</p>
				</div>
				<div class="space-y-1">
					<span class="text-xs text-muted-foreground">UI 库</span>
					<p class="text-sm font-medium">shadcn-vue + reka-ui</p>
				</div>
				<div class="space-y-1">
					<span class="text-xs text-muted-foreground">路由</span>
					<p class="text-sm font-medium">vue-router</p>
				</div>
			</div>
		</section>
	</div>
</template>
