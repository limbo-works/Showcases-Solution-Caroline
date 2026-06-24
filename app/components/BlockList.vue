<template>
    <div class="c-block-list">
        <Component
            v-for="(block, index) in blocks"
            :key="index"
            :is="
                block.content.contentType.charAt(0).toUpperCase() +
                block.content.contentType.slice(1)
            "
            :item="block.content.properties"
            :is-last-block="index === blocks.length - 1"
            :is-first="index === 0"
            :class="[`c-block-list__block-index--${index}`]"
        />
    </div>
</template>

<script>
import {
    BlockRichText,
    BlockImages,
    BlockVideo,
    BlockButton,
    BlockCustomElement,
    BlockDecorative,
    BlockParallaxCarousel,
    BlockParallaxSlider,
    BlockVesterlandTitle,
    BlockParallaxVideo,
    BlockPageHero,
    BlockPageFooter,
} from "#components";

export default {
    components: {
        BlockRichText,
        BlockImages,
        BlockVideo,
        BlockButton,
        BlockCustomElement,
        BlockDecorative,
        BlockParallaxCarousel,
        BlockParallaxSlider,
        BlockVesterlandTitle,
        BlockParallaxVideo,
        BlockPageHero,
        BlockPageFooter,
    },
    props: {
        blocks: Array,
    },
};
</script>
