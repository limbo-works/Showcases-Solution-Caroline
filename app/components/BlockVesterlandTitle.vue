<template>
  <div class="c-vesterland-title">
    <NuxtPicture
      src="/assets/vesterland_bund.svg"
      class="c-vesterland-title__image"
    />
  </div>
</template>

<style>
.c-vesterland-title {
  position: sticky;
  bottom: 0;
  width: 100vw;
  z-index: 1;
}

.c-vesterland-title__image {
  width: 100%;
  display: flex;

  & img {
    height: 100%;
    max-width: 100%;
  }
}
</style>
