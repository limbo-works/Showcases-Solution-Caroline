<template>
  <div>
    <button class="c-block-button w-10col mx-auto my-lg">
      <a :href="item.link">{{ item.label }}</a>
    </button>
  </div>
  <pre>{{ item }}</pre>
</template>

<script setup>
defineProps({
  item: Object,
});
</script>

<style></style>
