<template>
    <div class="c-block-page-hero c-block-page-footer">
        <template v-if="hasContent">
            <div
                class="c-block-page-hero__title c-block-page-hero__title--left"
                v-html="item?.label.markup"
            ></div>

            <div
                class="c-block-page-hero__title c-block-page-hero__title--right"
                v-html="item?.label.markup"
            ></div>

            <a
                v-if="item?.link?.[0]?.url"
                :href="item.link[0].url"
                class="c-block-page-footer__button"
                rel="noopener noreferrer"
            >
                {{ item?.link?.[0]?.title }}
            </a>
        </template>
    </div>
</template>

<script setup>
const props = defineProps({
    item: Object,
});

const hasContent = computed(() => {
    return Boolean(
        props.item &&
        (props.item?.label.markup ||
            props.item?.link?.[0]?.title ||
            props.item?.link?.[0]?.url),
    );
});
</script>

<style>
.c-block-page-footer {
    position: relative;
    width: 100%;
    height: 87vh;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
    background-color: rgb(0, 110, 182);
}

.c-block-page-footer__button {
    position: absolute;
    color: white;
    cursor: pointer;
    text-decoration-line: underline;
    left: 50%;
    translate: -50%;
    bottom: 3rem;
}
</style>
