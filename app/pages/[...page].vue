<template>
  <div class="p-page">
    <div class="mx-auto"></div>
    <BlockList :blocks="page.blocks" />
  </div>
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
      "blocks.item.*",
      "blocks.*.images.*",
      "blocks.*.images.item.*",
      "blocks.*.images.item.image.*",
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
