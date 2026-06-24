<template>
    <div>
        <!-- <BlockPageHero :item="pageData" />-->
        <div class="page-wrapper">
            <BlockList :blocks="blocks" />
        </div>
        <!--<BlockPageFooter :item="pageData" /> -->
    </div>
</template>

<script setup>
const props = defineProps({
    blocks: Array,
});

const attrs = useAttrs();

const pageData = computed(() => ({ ...props, ...attrs }));
</script>

<style scoped>
.page-wrapper {
    background-color: rgb(0, 110, 182);
}
</style>
