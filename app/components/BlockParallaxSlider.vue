<template>
    <div class="c-block-parallax-slider" ref="sliderRef">
        <div class="c-block-parallax-slider-media">
            <div
                v-for="(media, index) in item.elements"
                :key="index"
                class="media-slot"
                :ref="(el) => (mediaRefs[index] = el)"
                :style="{
                    transform: `translateY(${parallaxOffsets[index]}px)`,
                }"
            >
                <video
                    v-if="media.mediaType.startsWith('umbracoMediaVideo')"
                    :src="`https://localhost:44304${media.url}`"
                    autoplay
                    muted
                    loop
                    class="media-item"
                />
                <NuxtPicture
                    v-else
                    loading="lazy"
                    class="media-item media-item-image"
                    :src="`https://localhost:44304${media.url}`"
                    sizes="sm:80vw md:40vw lg:15vw"
                />
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    item: Object,
});

const sliderRef = ref(null);
const mediaRefs = ref([]);

const initialPositions = [200, 1100, -200];
const parallaxOffsets = ref([...initialPositions]);
const isInView = ref(false);

const handleScroll = () => {
    if (!isInView.value || !sliderRef.value) return;

    const rect = sliderRef.value.getBoundingClientRect();

    const scrollProgress = Math.max(
        0,
        Math.min(
            1,
            (window.innerHeight - rect.top) /
                (window.innerHeight + rect.height),
        ),
    );

    const speeds = [1, 3.5, 0.3];

    speeds.forEach((speed, index) => {
        parallaxOffsets.value[index] =
            initialPositions[index] +
            -scrollProgress * window.innerHeight * speed;
    });
};

onMounted(() => {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                isInView.value = entry.isIntersecting;
            });
        },
        { threshold: 0.1 },
    );

    if (sliderRef.value) {
        observer.observe(sliderRef.value);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    onUnmounted(() => {
        observer.disconnect();
        window.removeEventListener("scroll", handleScroll);
    });
});
</script>

<style scoped>
.c-block-parallax-slider {
    width: 100vw;
    height: 100vh;
    position: relative;
    background-color: #f04f41;
    overflow: hidden;

    @media (min-width: 768px) {
        height: 130vh;
    }
}

.c-block-parallax-slider-media {
    display: flex;
    gap: 1rem;
    align-items: center;
    height: 100%;
    padding-top: 30vh;
    max-width: min(1200px, 80vw);
    margin-inline: auto;

    @media (min-width: 768px) {
        justify-content: space-between;
    }
}

.media-slot {
    width: 50%;
    aspect-ratio: 260 / 520;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 3;
    overflow: hidden;

    @media (min-width: 768px) {
        width: 22%;
    }
}

.media-item {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.media-item-image {
    display: block;
}

.media-item-image :deep(img) {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
</style>
