<template>
    <div class="parallax-carousel-vesterland" ref="sliderRef">
        <div
            v-for="(rowImages, index) in imageRows"
            :key="index"
            class="parallax-carousel-vesterland__row"
            :style="{
                transform: `translateX(${getTransform(index)}px)`,
                aspectRatio: 16 / 9,
            }"
        >
            <NuxtPicture
                v-for="image in rowImages"
                :key="image.directus_files_id"
                loading="lazy"
                class="parallax-carousel-vesterland__image"
                :src="`https://localhost:44304${image.url}`"
                sizes="sm:80vw md:40vw lg:15vw"
            />
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    item: Object,
});

const scrollY = ref(0);
const sliderRef = ref(null);
const isInViewport = ref(false);

const imageRows = computed(() => {
    const images = props.item?.images || [];
    const rows = [];

    for (let i = 0; i < images.length; i += 4) {
        rows.push(images.slice(i, i + 4));
    }

    return rows;
});

const getTransform = (rowIndex) => {
    if (!isInViewport.value) return 0;

    // first row (index 0) scrolls left, (odd rows scroll right, even rows scroll left)
    const isLeftScroll = rowIndex % 2 === 0;
    const isMobile = window.innerWidth < 920;
    const multiplier = isMobile ? 3.2 : 1.4;
    const baseOffset = rowIndex === 0 ? 100 : -window.innerWidth * multiplier;

    return isLeftScroll
        ? -scrollY.value * 0.3 + baseOffset
        : scrollY.value * 0.3 + baseOffset;
};

const checkViewport = () => {
    if (!sliderRef.value) return;

    const rect = sliderRef.value.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    isInViewport.value = rect.top < windowHeight && rect.bottom > 0;
};

const handleScroll = () => {
    scrollY.value = window.scrollY;
    checkViewport();
};

onMounted(() => {
    window.addEventListener("scroll", handleScroll);
    checkViewport();
});

onUnmounted(() => {
    window.removeEventListener("scroll", handleScroll);
});
</script>

<style lang="postcss">
.parallax-carousel-vesterland {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    gap: 2rem;
    padding-block: 10vh;
    min-width: 100vw;
    background-color: white;
}

.parallax-carousel-vesterland__row {
    display: flex;
    height: 100%;
    max-height: min(45vh, 50vw);
    gap: 2rem;
    z-index: 2;
}

.parallax-carousel-vesterland__image {
    width: auto;
    max-height: min(100%, 50vw);
    aspect-ratio: 16 / 9;
    box-shadow: -1px 25px 30px -33px rgba(0, 0, 0, 0.47);
    -webkit-box-shadow: -1px 25px 30px -33px rgba(0, 0, 0, 0.47);
    -moz-box-shadow: -1px 25px 30px -33px rgba(0, 0, 0, 0.47);

    & img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
}
</style>
