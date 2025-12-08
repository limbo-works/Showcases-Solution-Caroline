<template>
  <div
    ref="$el"
    class="c-vesterland-title"
    :style="{
      '--container-height': `${containerHeight}px`,
      '--content-height': `${contentHeight}px`,
      '--dynamic-margin-top': `${marginTop}px`,
    }"
  >
    <NuxtPicture
      ref="imgContainer"
      src="/assets/vesterland_bund.svg"
      sizes="100vw"
      class="c-vesterland-title__image"
      alt="hidden"
    />
  </div>
</template>

<script setup>
const $el = ref(null);
const imgContainer = ref(null);
const contentHeight = ref(999);
const containerHeight = ref(0);
const marginTop = ref(0);
const observer = ref(null);

onMounted(() => {
  containerHeight.value = window.innerHeight;
  contentHeight.value = imgContainer.value.$el.getBoundingClientRect().height;

  observer.value = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          window.addEventListener("scroll", () => onScroll(entry));
        } else {
          window.removeEventListener("scroll", onScroll);
        }
      });
    },
    {
      threshold: 0,
      rootMargin: "0px",
    }
  );
  if ($el.value) {
    observer.value.observe($el.value);
  }
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
  if (observer.value) {
    observer.value.disconnect();
  }
});

function onScroll(entry = null) {
  console.log(entry);
  const rect = $el.value?.getBoundingClientRect();
  const elTop = rect.top;
  const elHeight = rect.height;
  const windowHeight = window.innerHeight;
  const { innerHeight, scrollY } = window;

  // console.log(elTop, elHeight);
  console.log(innerHeight, scrollY - $el.value.offsetTop);

  const totalScrollDistance = windowHeight + elHeight;
  const currentScrolled = windowHeight - elTop;
  const scrollProgress = Math.max(
    0,
    Math.min(1, currentScrolled / totalScrollDistance)
  );

  marginTop.value = Math.max(
    0,
    windowHeight - scrollY - $el.value.offsetTop * (1 - scrollProgress)
  );
  console.log(marginTop.value);
}
</script>

<style>
.c-vesterland-title {
  position: sticky;
  bottom: 0;
  width: 100vw;
  z-index: 1;
  margin-top: var(--dynamic-margin-top);
  margin-bottom: -1px;
}

.c-vesterland-title__image {
  width: 100%;
  display: flex;

  & img {
    width: 100%;
    height: auto;
    object-fit: cover;
  }
}
</style>
