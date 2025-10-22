<template>
  <component v-if="CustomComponent" :is="CustomComponent" v-bind="item" />
  <div v-else>Unknown custom component: {{ item.customComponent }}</div>
</template>

<script lang="ts" setup>
import { AnimationVesterland } from "#components";

const props = defineProps<{
  item: {
    customComponent: string;
    [key: string]: any;
  };
}>();

const customComponentMap: Record<string, any> = {
  AnimationVesterland,
};

const CustomComponent = computed(() => {
  return customComponentMap[props.item.customComponent] || null;
});
</script>
