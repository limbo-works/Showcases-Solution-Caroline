<template>
  <div class="c-block-page-hero c-block-page-footer">
    <template v-if="hasContent">
      <h1 class="c-block-page-hero__title c-block-page-hero__title--left">
        {{ item?.title_hero }}
      </h1>

      <h1 class="c-block-page-hero__title c-block-page-hero__title--right">
        {{ item?.title_hero }}
      </h1>

      <a
        v-if="item?.button_url"
        :href="item.button_url"
        class="c-block-page-footer__button"
        rel="noopener noreferrer"
      >
        {{ item?.button_label }}
      </a>
    </template>
  </div>
</template>

<script setup>
const props = defineProps({
  item: Object,
});

const hasContent = computed(() => {
  return Boolean(
    props.item &&
      (props.item.title_hero ||
        props.item.button_label ||
        props.item.button_url)
  );
});
</script>

<style>
.c-block-page-footer {
  position: relative;
  width: 100%;
  height: 87vh;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  background-color: rgb(0, 110, 182);
}

.c-block-page-footer__button {
  position: absolute;
  color: white;
  cursor: pointer;
  text-decoration-line: underline;
  left: 50%;
  translate: -50%;
  bottom: 3rem;
}
</style>
