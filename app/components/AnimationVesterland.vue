<template>
  <div class="c-decorative-elements" ref="container">
    <div
      v-for="(rect, index) in rectangles"
      :key="index"
      :class="[
        'c-decorative-elements__item',
        `c-decorative-elements__item--color-${rect.color}`,
      ]"
      :style="{
        left: `${updateItemPosition(rect, index)}px`, // its already in vh, so display in pxs
        top: `${rect.y}vh`,
        width: `${rect.width}vh`,
        height: `${rect.height}vh`,
      }"
    ></div>
  </div>
</template>

<script setup>
const rectangles = [
  {
    color: "pink",
    x: 82, // vh
    y: 0,
    width: 24,
    height: 8,
    parallax: 0.5,
  },
  {
    color: "green",
    x: 40,
    y: 15,
    width: 20,
    height: 3,
    parallax: 0.9,
  },
  {
    color: "red",
    x: 54,
    y: 17,
    width: 7,
    height: 4,
    parallax: 0.3,
  },
  {
    color: "blue",
    x: 60,
    y: 60,
    width: 26,
    height: 1.8,
    parallax: 0.6,
  },
  {
    color: "pink",
    x: 5,
    y: 40,
    width: 11,
    height: 2,
    parallax: 0.7,
  },
];

const offset = ref(0);
const container = ref(null);
const viewportWidth = ref(0);
const viewportHeight = ref(0);

// makes it loop
const updateItemPosition = (rect, index) => {
  const itemX = (rect.x * viewportHeight.value) / 100;
  const itemW = (rect.width * viewportHeight.value) / 100;

  const viewboxWidth = viewportWidth.value + itemW;
  const parallaxOffset = offset.value * rect.parallax;
  const itemPosition = itemX + parallaxOffset;
  const itemPositionX = ((itemPosition + itemW) % viewboxWidth) - itemW;

  // const itemX = rect.x;
  // const parallaxOffset = offset.value * rect.parallax;
  // const itemPosition = itemX + parallaxOffset;
  // const viewboxWidth = viewportWidth.value + 200 + rect.width;

  // let itemPositionX = ((itemPosition + rect.width) % viewboxWidth) - rect.width;

  return itemPositionX;
};

// updates the offset.value with the current scroll position
const onScroll = () => {
  offset.value = window.scrollY;
};

const onResize = () => {
  viewportWidth.value = window.innerWidth;
  viewportHeight.value = window.innerHeight;
};

onMounted(() => {
  viewportWidth.value = window.innerWidth;
  window.addEventListener("scroll", onScroll);
  window.addEventListener("resize", onResize);
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onResize);
});
</script>

<style lang="postcss">
.c-decorative-elements {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 1000;
  overflow: hidden;
}

.c-decorative-elements__item {
  position: absolute;
  transition: transform 0.1s ease-out;
}

.c-decorative-elements__item--color-blue {
  background: #2089c8;
}
.c-decorative-elements__item--color-red {
  background: #f04f41;
}
.c-decorative-elements__item--color-pink {
  background: #f0abae;
}
.c-decorative-elements__item--color-green {
  background: #80c7bc;
}
</style>
