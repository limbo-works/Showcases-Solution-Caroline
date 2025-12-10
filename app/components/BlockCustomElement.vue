<template>
  <Component
    v-if="item.customComponent"
    :is="
      item.customComponent.charAt(0).toUpperCase() +
      item.customComponent.slice(1)
    "
    v-bind="item"
  />
  <div v-else>No custom component specified</div>
</template>

<script>
import { BlockDecorative, BlockVesterlandTitle } from "#components";

export default {
  components: {
    BlockDecorative,
    BlockVesterlandTitle,
  },
  props: {
    item: {
      type: Object,
      required: true,
    },
  },
};
</script>
