<template>
    <PageLayoutShowcase class="d-article-page" v-bind="{ blocks }" />
</template>

<script setup>
const route = useRoute();
const { data, status, error, refresh, clear } = await useFetch(
    `https://localhost:44304/umbraco/delivery/api/v2/content/item/${route.path}`,
);

const blocks = computed(() => data.value?.properties?.blocks?.items || []);
</script>
