<template>
  <div class="c-block-page-hero">
    <div class="c-block-page-hero__video-container" v-if="backgroundVideoId">
      <video
        autoplay
        loop
        muted
        class="c-block-page-hero__video c-block-page-hero__video--background"
        :src="`https://dev-limbo-lite-be.azurewebsites.net/assets/${backgroundVideoId}`"
        sizes="sm:10vw md:15vw lg:15vw"
      ></video>
    </div>

    <div
      class="c-block-page-hero__video-container c-block-page-hero__video--foreground"
      v-if="foregroundVideoId"
    >
      <video
        autoplay
        loop
        muted
        class="c-block-page-hero__video"
        :src="`https://dev-limbo-lite-be.azurewebsites.net/assets/${foregroundVideoId}`"
        sizes="sm:10vw md:15vw lg:15vw"
      ></video>
    </div>
    <!-- left title -->
    <h1 class="c-block-page-hero__title c-block-page-hero__title--left">
      {{ item?.title_hero }}
    </h1>

    <!-- right title -->
    <h1 class="c-block-page-hero__title c-block-page-hero__title--right">
      {{ item?.title_hero }}
    </h1>

    <!-- button -->
    <a
      v-if="item?.button_url"
      :href="item.button_url"
      class="c-block-page-hero__button"
      rel="noopener noreferrer"
    >
      {{ item?.button_label }}
    </a>
  </div>
</template>

<script setup>
const props = defineProps({
  item: Object,
});

const backgroundVideoId = computed(() => {
  const video = props.item?.video_background?.[0];
  if (!video) return null;

  if (typeof video === "object" && video !== null) {
    if (video.directus_files_id) {
      return video.directus_files_id;
    }
    if (video.id) {
      return video.id;
    }
    return null;
  }

  if (typeof video === "string" || typeof video === "number") {
    return String(video);
  }

  return null;
});

const foregroundVideoId = computed(() => {
  const video = props.item?.video_foreground?.[0];
  if (!video) return null;

  if (typeof video === "object" && video !== null) {
    if (video.directus_files_id) {
      return video.directus_files_id;
    }
    if (video.id) {
      return video.id;
    }
    return null;
  }

  if (typeof video === "string" || typeof video === "number") {
    return String(video);
  }

  return null;
});
</script>

<style>
.c-block-page-hero {
  position: relative;
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

.c-block-page-hero__video-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.c-block-page-hero__video-container:first-child {
  z-index: 1;
}

.c-block-page-hero__video-container:nth-child(2) {
  z-index: 2;
  display: flex;
  top: 7%;
  justify-content: center;
}

.c-block-page-hero__video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.c-block-page-hero__video--background {
  filter: blur(10px);
  transform: scale(1.5);
  margin: -5%;
}

.c-block-page-hero__video--foreground .c-block-page-hero__video {
  width: 1100px;
  height: 600px;
  object-fit: cover;
  z-index: 1000;
}

.c-block-page-hero__title {
  position: absolute;
  z-index: 3;
  color: white;
  text-align: center;
  font-family: "moderat", sans-serif;
  font-weight: 200;
  text-transform: uppercase;
  font-size: 18px;
  line-height: 1.2;
  white-space: pre-line;
}

.c-block-page-hero__title--left {
  left: -2%;
  top: 50%;
  transform: translateY(-50%) rotate(-90deg);
}

.c-block-page-hero__title--right {
  right: -2%;
  top: 50%;
  transform: translateY(-50%) rotate(90deg);
  transform-origin: center;
}

.c-block-page-hero__button {
  position: absolute;
  font-family: "Moderat", sans-serif;
  z-index: 3;
  color: white;
  background-color: transparent;
  border: none;
  cursor: pointer;
  font-size: 16px;
  text-decoration-line: underline;
  text-transform: uppercase;
  bottom: 6%;
  left: 50%;
  transform: translateX(-50%);
}
</style>
