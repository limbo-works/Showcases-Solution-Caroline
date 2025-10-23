<template>
  <component v-if="CustomComponent" :is="CustomComponent" v-bind="item" />
  <div v-else>Unknown custom component: {{ item.customComponent }}</div>
</template>

<script setup>
import { AnimationVesterland } from "#components";

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});

const customComponentMap = {
  AnimationVesterland,
};

const CustomComponent = computed(() => {
  return customComponentMap[props.item.customComponent] || null;
});
</script>
