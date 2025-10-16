<template>
  <div class="c-block-rich-text text-left">
    <div class="c-block-text__content" v-html="item.text"></div>
  </div>
</template>

<script setup>
defineProps({
  item: Object,
});
</script>
