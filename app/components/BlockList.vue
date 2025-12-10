<template>
<<<<<<< Updated upstream
  <div v-for="(block, index) in blocks" :key="index" class="my-10">
    <Component
      :is="block.collection.charAt(0).toUpperCase() + block.collection.slice(1)"
      :item="block.item"
=======
  <div class="c-block-list">
    <Component
      v-for="(block, index) in blocks"
      :key="index"
      :is="block.collection.charAt(0).toUpperCase() + block.collection.slice(1)"
      :item="block.item"
      :is-last-block="index === blocks.length - 1"
      :is-first="index === 0"
      :class="[`c-block-list__block-index--${index}`]"
>>>>>>> Stashed changes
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
