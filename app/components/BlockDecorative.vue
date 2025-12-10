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
        '--x-position': typeof rect.x === 'number' ? `${rect.x}vw` : rect.x,
        '--parallax-factor': rect.parallax,
        '--scroll-offset': `${scrollOffset}px`,
        top: `${rect.y}vh`,
        width: `${rect.width}vh`,
        height: `${rect.height}vh`,
      }"
    ></div>
  </div>
</template>

<script setup>
const rectangles = ref([
  {
    color: "pink",
    x: -50,
    y: 22,
    width: 36,
    height: 9,
    parallax: 2.2,
  },
  {
    color: "blue",
    x: -130,
    y: 36,
    width: 33,
    height: 2,
    parallax: 2.2,
  },
  {
    color: "green",
    x: -120,
    y: 38,
    width: 33,
    height: 5.6,
    parallax: 2.2,
  },
  {
    color: "red",
    x: -150,
    y: 60,
    width: 10,
    height: 5,
    parallax: 2.2,
  },
  {
    color: "red",
    x: -65,
    y: 70,
    width: 20,
    height: 8,
    parallax: 2.2,
  },
]);

const container = ref(null);
const isInView = ref(false);
const scrollOffset = ref(-1000);

const handleScroll = () => {
  if (!isInView.value || !container.value) return;

  const rect = container.value.getBoundingClientRect();
  const viewportHeight = window.innerHeight;

  const startThreshold = viewportHeight * 1.8;
  const endThreshold = viewportHeight * -0.9;

  const scrollProgress = Math.max(
    0,
    Math.min(1, (startThreshold - rect.top) / (startThreshold - endThreshold))
  );

  scrollOffset.value =
    scrollProgress * window.innerWidth * 2 - window.innerWidth;
};

onMounted(() => {
  scrollOffset.value = -window.innerWidth;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        isInView.value = entry.isIntersecting;
      });
    },
    { threshold: 0.1 }
  );

  if (container.value) {
    observer.observe(container.value);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });

  onUnmounted(() => {
    observer.disconnect();
    window.removeEventListener("scroll", handleScroll);
  });
});
</script>

<style lang="postcss">
.c-decorative-elements {
  position: relative;
  width: 100%;
  height: 110vh;
  overflow: hidden;
  pointer-events: none;
  background-color: white;
}

.c-decorative-elements__item {
  position: fixed;
  z-index: 1000;
  transform: translateX(
    calc(
      var(--x-position, 0vw) +
        (var(--scroll-offset, 0px) * var(--parallax-factor, 1)) * 1.5
    )
  );
  will-change: transform;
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
