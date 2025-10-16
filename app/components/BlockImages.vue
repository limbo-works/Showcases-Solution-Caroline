<template>
  <div class="c-block-images w-10col mx-auto my-lg">
    <div
      v-for="item in item.images"
      :key="item.item.image.id"
      ref="images"
      class="c-block-images__item"
    >
      <nuxt-picture
        loading="lazy"
        :src="`https://dev-limbo-lite-be.azurewebsites.net/assets/${item.item.image.id}`"
        sizes="sm:100vw md:50vw lg:30vw"
      />
    </div>
    <pre>{{ item }}</pre>
  </div>
</template>

<script setup>
defineProps({
  item: Object,
});
</script>

<style></style>
