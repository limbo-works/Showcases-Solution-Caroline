<template>
  <div v-for="(block, index) in blocks" :key="index" class="my-10">
    <Component
      :is="block.collection.charAt(0).toUpperCase() + block.collection.slice(1)"
      :item="block.item"
    />
  </div>
</template>
<script>
import {
  BlockRichText,
  BlockImages,
  BlockVideo,
  BlockButton,
  BlockCustomElement,
  AnimationVesterland,
} from "#components";
export default {
  components: {
    BlockRichText,
    BlockImages,
    BlockVideo,
    BlockButton,
    BlockCustomElement,
    AnimationVesterland,
  },
  props: {
    blocks: Array,
  },
};
</script>
