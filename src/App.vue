<script setup lang="ts">
/**
 * 根组件：provide Host bridge + RouterView（与常规 Vue 项目一致）
 */
import { provide, toRef } from 'vue';
import { RouterView } from 'vue-router';
import { HOST_BRIDGE_KEY } from '@/composables/useHostBridge';
import type { HostBridgeProps } from '@/types/host';

const props = defineProps<{
	bridge: HostBridgeProps;
}>();

provide(HOST_BRIDGE_KEY, toRef(props, 'bridge'));
</script>

<template>
	<RouterView />
</template>
