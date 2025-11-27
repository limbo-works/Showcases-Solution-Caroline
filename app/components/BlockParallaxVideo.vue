<template>
  <div
    class="c-block-parallax-video"
    :style="{ backgroundColor: backgroundColorStyle }"
    ref="videoRef"
  >
    <video
      autoplay
      loop
      muted
      class="c-block-parallax-video__video"
      :src="`https://dev-limbo-lite-be.azurewebsites.net/assets/${item.video?.id}`"
      sizes="sm:10vw md:15vw lg:15vw"
      :style="{
        transform: `translate(-50%, calc(-50% + ${parallaxOffset}px))`,
      }"
    ></video>
  </div>
</template>

<script setup>
const props = defineProps({
  item: Object,
});

const backgroundColorStyle = computed(() => {
  if (!props.item?.background_color) return "transparent";
  const colorArray = JSON.parse(props.item.background_color);
  return `rgb(${colorArray[0]}, ${colorArray[1]}, ${colorArray[2]})`;
});

const videoRef = ref(null);
const parallaxOffset = ref(100);
const isInView = ref(false);

const handleScroll = () => {
  if (!isInView.value || !videoRef.value) return;

  const rect = videoRef.value.getBoundingClientRect();

  const scrollProgress = Math.max(
    0,
    Math.min(
      1,
      (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
    )
  );
  const baseOffset = 150;
  parallaxOffset.value =
    baseOffset + -scrollProgress * window.innerHeight * 0.3;
};

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        isInView.value = entry.isIntersecting;
      });
    },
    { threshold: 0.1 }
  );

  if (videoRef.value) {
    observer.observe(videoRef.value);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });

  onUnmounted(() => {
    observer.disconnect();
    window.removeEventListener("scroll", handleScroll);
  });
});
</script>

<style>
.c-block-parallax-video {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.c-block-parallax-video__video {
  position: absolute;
  top: 50%;
  left: 50%;
  width: auto;
  height: 75%;
  transform: translate(-50%, -50%);
  object-fit: cover;
  z-index: 2;
}
</style>
