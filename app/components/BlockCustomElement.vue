<template>
    <Component
        v-if="item.blockName"
        :is="item.blockName.charAt(0).toUpperCase() + item.blockName.slice(1)"
        v-bind="item"
    />
    <div v-else>No custom component specified</div>
</template>

<script>
import { BlockDecorative, BlockVesterlandTitle } from "#components";

export default {
    components: {
        BlockDecorative,
        BlockVesterlandTitle,
    },
    props: {
        item: {
            type: Object,
            required: true,
        },
    },
};
</script>
