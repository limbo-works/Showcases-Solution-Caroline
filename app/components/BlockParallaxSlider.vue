<template>
  <div class="c-block-parallax-slider" ref="sliderRef">
    <div class="c-block-parallax-slider-media">
      <div
        v-for="(media, index) in mediaItems"
        :key="index"
        class="media-slot"
        :ref="(el) => (mediaRefs[index] = el)"
        :style="{ transform: `translateY(${parallaxOffsets[index]}px)` }"
      >
        <video
          v-if="isVideo(media)"
          :src="media"
          autoplay
          muted
          loop
          class="media-item"
        />
        <img v-else :src="media" class="media-item" />
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  item: Object,
});

const sliderRef = ref(null);
const mediaRefs = ref([]);

const parallaxOffsets = ref([0, 0, 0]);
const isInView = ref(false);

const initialOffsets = [0, 1000, -200];

const mediaItems = ref([
  "/assets/testslider/forside-mobil.jpg",
  "/assets/testslider/artist-mobil.png",
  "/assets/testslider/artister-video-mobil.mp4",
]);

// check if file is video
const isVideo = (src) => {
  return /\.(mp4|webm|ogg|mov)$/i.test(src);
};

const handleScroll = () => {
  if (!isInView.value || !sliderRef.value) return;

  const rect = sliderRef.value.getBoundingClientRect();
  const startOffset = 500;
  const adjustedTop = rect.top - startOffset;

  const scrollProgress = Math.max(
    0,
    Math.min(
      1,
      (window.innerHeight - adjustedTop) /
        (window.innerHeight + rect.height + startOffset)
    )
  );

  const speeds = [0.6, 2.5, 0.1];

  speeds.forEach((speed, index) => {
    parallaxOffsets.value[index] =
      initialOffsets[index] + -scrollProgress * window.innerHeight * speed;
  });
};

onMounted(() => {
  parallaxOffsets.value = [...initialOffsets];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        isInView.value = entry.isIntersecting;
      });
    },
    { threshold: 0.1 }
  );

  if (sliderRef.value) {
    observer.observe(sliderRef.value);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });

  onUnmounted(() => {
    observer.disconnect();
    window.removeEventListener("scroll", handleScroll);
  });
});
</script>

<style scoped>
.c-block-parallax-slider {
  width: 100vw;
  height: 100vh;
  position: relative;
  background-color: #f04f41;
}

.c-block-parallax-slider-media {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  padding: 0 15rem;
  gap: 6rem;
}

.media-slot {
  width: 22%;
  aspect-ratio: 260 / 520;
  display: flex;
  justify-content: center;
  align-items: center;
}

.media-item {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
