<template>
  <div class="c-block-page-hero">
    <div class="c-block-page-hero__container">
      <video
        v-if="backgroundVideoId"
        autoplay
        loop
        muted
        class="c-block-page-hero__container__video c-block-page-hero__container__video--background"
        :src="`https://dev-limbo-lite-be.azurewebsites.net/assets/${backgroundVideoId}`"
        sizes="sm:10vw md:15vw lg:15vw"
      />
      <h1 class="c-block-page-hero__title c-block-page-hero__title--left">
        {{ item?.title_hero }}
      </h1>
      <video
        v-if="foregroundVideoId"
        autoplay
        loop
        muted
        class="c-block-page-hero__container__video c-block-page-hero__container__video--foreground"
        :src="`https://dev-limbo-lite-be.azurewebsites.net/assets/${foregroundVideoId}`"
        sizes="sm:10vw md:15vw lg:15vw"
      />
      <h1 class="c-block-page-hero__title c-block-page-hero__title--right">
        {{ item?.title_hero }}
      </h1>
    </div>

    <div class="relative mt-auto w-full">
      <div class="absolute h-65vh pt-50px w-full -mt-14vh pointer-events-none">
        <a
          v-if="item?.button_url"
          :href="item.button_url"
          class="c-block-page-hero__button"
          rel="noopener noreferrer"
        >
          {{ item?.button_label }}
        </a>
      </div>
    </div>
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
  z-index: 10;
}

/*
padding: 
flex grow
video full width and height, element full width and height (like in the ParallaxVideo
curve instead of ease in and out
div, with text, video, text, and then the padding top and bottom to make it scale.
Then the button gets)
*/

.c-block-page-hero__video {
  width: auto;
  height: 100vh;
  padding-top: 10vh;
  padding-bottom: 10vh;
}

.c-block-page-hero__container {
  position: absolute;
  width: 100vw;
  height: 100vh;
}

.c-block-page-hero__container:first-child {
  z-index: 1;
}

.c-block-page-hero__container:nth-child(2) {
  z-index: 2;
  display: flex;
  justify-content: center;
  align-items: center;
}

.c-block-page-hero__video--foreground {
  max-width: 100vw;
  max-height: 100vw;
}

.c-block-page-hero__video--background {
  filter: blur(10px);
  transform: scale(1.3);
  width: 100vw;
  height: 100vh;
}

/* other -------------------------------- */
.c-block-page-hero__title {
  position: absolute;
  z-index: 3;
  color: white;
  text-align: center;
  font-size: var(--font-size-base);
  line-height: 1.2;
  white-space: pre-line;
}

.c-block-page-hero__button {
  position: sticky;
  display: block;
  z-index: 3;
  color: white;
  background-color: transparent;
  border: none;
  cursor: pointer;
  font-size: var(--font-size-base);
  text-decoration-line: underline;
  top: 50px;
  left: 50%;
  width: fit-content;
  translate: -50%;
  pointer-events: auto;
}

.c-block-page-hero__title--left {
  left: -2%;
  bottom: 12%;
  transform: rotate(-90deg);
}

.c-block-page-hero__title--right {
  right: -2%;
  bottom: 12%;
  transform: rotate(90deg);
}

@media (min-width: 920px) {
  .c-block-page-hero__title--left {
    left: -2vw;
    bottom: 50%;
  }

  .c-block-page-hero__title--right {
    right: -2vw;
    bottom: 50%;
  }
}

@media (min-width: 1660px) {
  .c-block-page-hero__title--left {
    left: -2%;
    top: 50%;
    bottom: auto;
    transform: translateY(-50%) rotate(-90deg);
  }

  .c-block-page-hero__title--right {
    right: -2%;
    top: 50%;
    bottom: auto;
    transform: translateY(-50%) rotate(90deg);
  }
}
</style>
