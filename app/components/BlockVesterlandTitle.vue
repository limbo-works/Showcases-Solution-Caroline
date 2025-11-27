<template>
  <div
    ref="$el"
    class="c-vesterland-title"
    :style="{
      '--container-height': `${containerHeight}px`,
      '--content-height': `${contentHeight}px`,
    }"
  >
    <NuxtPicture
      ref="imgContainer"
      src="/assets/vesterland_bund.svg"
      class="c-vesterland-title__image"
    />
  </div>
</template>

<script setup>
const $el = ref(null);
const imgContainer = ref(null);
const contentHeight = ref(999);
const containerHeight = ref(0);

onMounted(() => {
  console.log(imgContainer.value.$el);
  containerHeight.value = window.innerHeight;
  contentHeight.value = imgContainer.value.$el.getBoundingClientRect().height;
});

function onScroll() {
  const rect = $el.value.getBoundingClientRect();
}
</script>

<style>
.c-vesterland-title {
  position: sticky;
  bottom: 0;
  width: 100vw;
  z-index: 1;
  margin-top: max(0px, calc(var(--container-height) - var(--content-height)));
}

.c-vesterland-title__image {
  width: 100%;
  display: flex;

  & img {
    height: 100%;
    max-width: 100%;
  }
}
</style>
