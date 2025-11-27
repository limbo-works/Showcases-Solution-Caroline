<template>
  <PageLayoutShowcase class="d-article-page" v-bind="{ ...page }">
  </PageLayoutShowcase>
</template>

<script setup>
const { getItems } = useDirectusItems();
const route = useRoute();

const res = await getItems({
  collection: "pages",
  params: {
    filter: {
      slug: {
        _eq: route.params.page[0],
      },
    },
    fields: [
      "*",
      "blocks.*",
      "video_foreground.*",
      "video_background.*",
      "blocks.item.*",
      "blocks.*.images.*",
      "blocks.*.video_foreground.*",
      "blocks.*.video_background.*",
      "blocks.*.background_color.*",
      "blocks.*.video.*",
      "blocks.*.images.item.*",
      "blocks.*.images.item.image.*",
      "blocks.*.media.item.file.*",
    ],
    limit: 1,
  },
});

const page = res[0];
console.log(page);

if (!page) {
  throw createError({
    statusCode: 404,
    statusMessage: "Page Not Found",
  });
}

useHead({
  title: page?.title || "Page",
});
</script>
