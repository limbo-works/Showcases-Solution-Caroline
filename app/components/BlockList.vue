<template>
  <div v-for="(block, index) in blocks" :key="index" class="mt-10">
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
  DecorativeVesterland,
  ParallaxSliderVesterland,
  PageHeroVesterland,
} from "#components";
export default {
  components: {
    BlockRichText,
    BlockImages,
    BlockVideo,
    BlockButton,
    BlockCustomElement,
    DecorativeVesterlandVesterland,
    ParallaxSliderVesterland,
    PageHeroVesterland,
  },
  props: {
    blocks: Array,
  },
};
</script>
