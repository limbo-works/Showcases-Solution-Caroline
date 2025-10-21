<template>
  <div class="c-block-video w-10col mx-auto my-lg">
    <video controls playsinline preload="metadata" class="c-block-video__video">
      <source
        :src="`https://dev-limbo-lite-be.azurewebsites.net/assets/${item.video}`"
        type="video/mp4"
      />
    </video>
  </div>
  <pre>{{ item }}</pre>
</template>

<script setup>
defineProps({
  item: Object,
});
</script>

<style scoped>
.c-block-video__video {
  width: auto;
  height: auto;
  display: block;
}
</style>
