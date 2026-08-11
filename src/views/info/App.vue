<script setup lang="ts">
/**
 * 样式隔离实验室：集中触发 Teleport/悬浮层组件，
 * 用于观察 Host @scope(data-mf-style-realm) 与 createPortal 收编对 Vue Teleport 的效果。
 */
import {
	ArrowRight,
	FlaskConical,
	Info,
	Layers,
	MousePointerClick,
} from '@lucide/vue';
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { toast } from 'vue-sonner';
import { Button } from '@/components/ui/button';
import { useHostBridge } from '@/composables/useHostBridge';
import {
	ContextMenu,
	ContextMenuContent,
	ContextMenuItem,
	ContextMenuSeparator,
	ContextMenuTrigger,
} from '@/components/ui/context-menu';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover';
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet';
import { Toaster } from '@/components/ui/sonner';
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from '@/components/ui/tooltip';

/** bridge 由 App.vue provide；路由用标准 vue-router */
const bridge = useHostBridge();
const router = useRouter();
const theme = computed(() => bridge.value?.api?.theme);
const locale = computed(() => bridge.value?.api?.locale ?? 'zh-CN');
const pluginId = computed(() => bridge.value?.plugin?.id);

function hostToast(message: string) {
	bridge.value?.api?.ui?.showToast?.({
		message,
		type: 'info',
		title: 'micro-vue',
	});
}

function localToast() {
	toast.success('Vue Sonner Toast', {
		description:
			'若样式丢失/顶开布局，说明 Teleport→body 未进 data-mf-style-realm 或误伤 Host sonner',
	});
}

function goDetail() {
	void router.push('/detail');
}
</script>

<template>
	<div
		class="rounded-md border border-theme-border box-border flex h-full min-h-0 w-full flex-col gap-4 overflow-auto bg-theme-background p-5.5 text-textcolor"
		:class="theme === 'dark' ? 'dark' : ''">
		<header class="flex items-start justify-between gap-3">
			<div class="min-w-0">
				<div class="mb-1 flex items-center gap-2 text-teal-500">
					<FlaskConical class="size-5" />
					<span class="text-sm font-medium">Vue3 Style Isolation Lab</span>
				</div>
				<h1 class="text-xl font-semibold text-textcolor">
					悬浮层 / Teleport 隔离验收
				</h1>
				<p class="mt-1 text-sm text-muted-foreground">
					plugin=<code class="text-teal-500">{{ pluginId }}</code>
					· locale={{ locale }} · theme={{ theme }}
				</p>
			</div>
			<Button variant="outline" size="sm" class="lucide-stroke-draw-hover shrink-0"
				@click="hostToast('Host showToast ok')">
				<Info class="size-4" />
				Host Toast
			</Button>
		</header>

		<section class="rounded-md border border-theme-border bg-theme-card p-4 shadow-sm">
			<h2 class="mb-1 flex items-center gap-2 text-sm font-medium">
				<Layers class="size-4 text-teal-500" />
				验收清单
			</h2>
			<ul class="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
				<li>打开任一弹层后，utility / 背景色仍正常（未被 Host 盖掉，也不污染 Host）</li>
				<li>
					弹层挂在
					<code>body</code>
					时：DevTools 看是否在
					<code>[data-mf-portal-scope]</code>
					内（Host 会收编 Vue Teleport）
				</li>
				<li>Local Sonner 不顶开 Host 布局；Host Toast 仍 fixed 右上</li>
				<li>点击「跳转到详情页」走 vue-router（/detail）；嵌入 Host 同样生效</li>
			</ul>
		</section>

		<div class="flex justify-center py-1">
			<Button class="bg-teal-500 px-6 text-white hover:bg-teal-600" @click="goDetail">
				跳转到详情页
				<ArrowRight class="size-4" />
			</Button>
		</div>

		<TooltipProvider :delay-duration="200">
			<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				<!-- Tooltip -->
				<div class="flex flex-col gap-2 rounded-md border border-dashed border-theme-border bg-theme-secondary/40 p-4">
					<p class="text-sm font-medium">Tooltip</p>
					<Tooltip>
						<TooltipTrigger as-child>
							<Button variant="secondary" class="w-full">悬停看提示</Button>
						</TooltipTrigger>
						<TooltipContent>
							<p>Tooltip Teleport → body（测 @scope）</p>
						</TooltipContent>
					</Tooltip>
				</div>

				<!-- Popover -->
				<div class="flex flex-col gap-2 rounded-md border border-dashed border-theme-border bg-theme-secondary/40 p-4">
					<p class="text-sm font-medium">Popover</p>
					<Popover>
						<PopoverTrigger as-child>
							<Button variant="secondary" class="w-full">打开 Popover</Button>
						</PopoverTrigger>
						<PopoverContent class="w-72">
							<p class="text-sm font-medium text-popover-foreground">
								Popover 内容区
							</p>
							<p class="mt-1 text-xs text-muted-foreground">
								应带 popover token 背景；若变透明/无样式即隔离漏了。
							</p>
						</PopoverContent>
					</Popover>
				</div>

				<!-- Toast -->
				<div class="flex flex-col gap-2 rounded-md border border-dashed border-theme-border bg-theme-secondary/40 p-4">
					<p class="text-sm font-medium">Toast (vue-sonner)</p>
					<Button variant="secondary" class="w-full" @click="localToast">
						弹出 Local Toast
					</Button>
				</div>

				<!-- Dialog -->
				<div class="flex flex-col gap-2 rounded-md border border-dashed border-theme-border bg-theme-secondary/40 p-4">
					<p class="text-sm font-medium">Dialog</p>
					<Dialog>
						<DialogTrigger as-child>
							<Button variant="secondary" class="w-full">打开 Dialog</Button>
						</DialogTrigger>
						<DialogContent>
							<DialogHeader>
								<DialogTitle>Vue Dialog</DialogTitle>
								<DialogDescription>
									遮罩与内容应继承 Remote @scope 样式；关闭按钮可点。
								</DialogDescription>
							</DialogHeader>
							<DialogFooter>
								<Button variant="outline">取消</Button>
								<Button class="bg-teal-500 text-white hover:bg-teal-600">
									确认
								</Button>
							</DialogFooter>
						</DialogContent>
					</Dialog>
				</div>

				<!-- Sheet -->
				<div class="flex flex-col gap-2 rounded-md border border-dashed border-theme-border bg-theme-secondary/40 p-4">
					<p class="text-sm font-medium">Sheet</p>
					<Sheet>
						<SheetTrigger as-child>
							<Button variant="secondary" class="w-full">打开 Sheet</Button>
						</SheetTrigger>
						<SheetContent>
							<SheetHeader>
								<SheetTitle>侧滑 Sheet</SheetTitle>
								<SheetDescription>
									从边缘滑出的面板同样走 Teleport，用于测遮罩层样式。
								</SheetDescription>
							</SheetHeader>
							<div class="mt-4 text-sm text-muted-foreground">
								内容区 bg / border / 文字色应与 token 一致。
							</div>
						</SheetContent>
					</Sheet>
				</div>

				<!-- Context Menu -->
				<div class="flex flex-col gap-2 rounded-md border border-dashed border-theme-border bg-theme-secondary/40 p-4">
					<p class="text-sm font-medium">Context Menu</p>
					<ContextMenu>
						<ContextMenuTrigger
							class="flex min-h-24 items-center justify-center rounded-md border border-theme-border bg-theme-background px-3 text-center text-sm text-textcolor">
							<MousePointerClick class="mr-2 size-4 text-teal-500" />
							在此区域右键
						</ContextMenuTrigger>
						<ContextMenuContent>
							<ContextMenuItem class="text-textcolor">复制（测菜单样式）</ContextMenuItem>
							<ContextMenuItem class="text-textcolor">粘贴</ContextMenuItem>
							<ContextMenuSeparator />
							<ContextMenuItem class="text-textcolor" variant="destructive">删除</ContextMenuItem>
						</ContextMenuContent>
					</ContextMenu>
				</div>
			</div>
		</TooltipProvider>

		<!-- 插件内 Toaster：验证 sonner 是否被 Host 误 @scope / 或 Teleport 丢样式 -->
		<Toaster position="top-right" rich-colors close-button />
	</div>
</template>
