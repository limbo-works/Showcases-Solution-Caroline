<template>
  <div>
    <BlockPageHero :item="pageData" />

    <div class="page-wrapper relative">
      <BlockList :blocks="blocks" />
    </div>

    <BlockPageFooter :item="pageData" />
  </div>
</template>

<script setup>
const props = defineProps({
  title: String,
  title_hero: String,
  button_label: String,
  button_url: String,
  video_foreground: Array,
  video_background: Array,
  blocks: Array,
});

const attrs = useAttrs();

const pageData = computed(() => ({ ...props, ...attrs }));
</script>

<style scoped>
.page-wrapper {
  background-color: rgb(0, 110, 182);
}
</style>
