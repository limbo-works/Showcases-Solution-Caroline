<template>
  <div class="parallax-slider-vesterland" ref="sliderRef">
    <div
      v-for="(rowImages, index) in imageRows"
      :key="index"
      class="parallax-slider-vesterland__row"
      :style="{
        transform: `translateX(${getTransform(index)}px)`,
        aspectRatio: 16 / 9,
      }"
    >
      <NuxtPicture
        v-for="image in rowImages"
        :key="image.directus_files_id"
        loading="lazy"
        class="parallax-slider-vesterland__image"
        :src="`https://dev-limbo-lite-be.azurewebsites.net/assets/${image.directus_files_id}`"
        sizes="sm:80vw md:40vw lg:15vw"
      />
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  item: Object,
});

const scrollY = ref(0);
const sliderRef = ref(null);
const isInViewport = ref(false);

const imageRows = computed(() => {
  const images = props.item?.images || [];
  const rows = [];

  for (let i = 0; i < images.length; i += 4) {
    rows.push(images.slice(i, i + 4));
  }

  return rows;
});

const getTransform = (rowIndex) => {
  if (!isInViewport.value) return 0;

  // first row (index 0) scrolls left, (odd rows scroll right, even rows scroll left)
  const isLeftScroll = rowIndex % 2 === 0;
  const baseOffset = rowIndex === 0 ? 100 : -545;

  return isLeftScroll
    ? -scrollY.value * 0.3 + baseOffset
    : scrollY.value * 0.3 + baseOffset;
};

const checkViewport = () => {
  if (!sliderRef.value) return;

  const rect = sliderRef.value.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  // check if element is in viewport
  isInViewport.value = rect.top < windowHeight && rect.bottom > 0;
};

const handleScroll = () => {
  scrollY.value = window.scrollY;
  checkViewport();
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
  checkViewport();
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style lang="postcss">
.parallax-slider-vesterland {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  gap: 2rem;
  background: red;
  padding-block: 5vh;
  height: min(100vh, fit-content);
  min-width: 100vw;
}

.parallax-slider-vesterland__row {
  display: flex;
  height: 100%;
  max-height: min(50vh, 50vw);
  gap: 2rem;
}

.parallax-slider-vesterland__image {
  width: auto;
  max-height: min(100%, 50vw);
  aspect-ratio: 16 / 9;
  box-shadow: rgba(0, 0, 0, 0.2) 0px 30px 40px -20px,
    rgba(0, 0, 0, 0.3) 0px 30px 60px -30px;

  & img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}
</style>
