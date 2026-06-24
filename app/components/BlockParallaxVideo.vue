<template>
    <div
        class="c-block-parallax-video"
        :style="{ backgroundColor: backgroundColorStyle }"
        ref="videoRef"
    >
        <video
            autoplay
            loop
            muted
            class="c-block-parallax-video__video"
            :src="`https://localhost:44304${item.video?.[0]?.url}`"
            :style="{
                transform: `translateY(max(0px, calc(20% + ${parallaxOffset}px)))`,
            }"
        ></video>
    </div>
</template>

<script setup>
const props = defineProps({
    item: Object,
});

const backgroundColorStyle = computed(() => {
    const colorMap = {
        Pink: "rgb(240, 171, 174)",
        Blue: "rgb(0, 110, 182)",
        Green: "rgb(128, 199, 188)",
        Red: "rgb(240, 79, 65)",
    };
    return colorMap[props.item.backgroundColor] || "transparent";
});

const videoRef = ref(null);
const parallaxOffset = ref(100);
const isInView = ref(false);

const handleScroll = () => {
    if (!isInView.value || !videoRef.value) return;

    const rect = videoRef.value.getBoundingClientRect();

    const scrollProgress = Math.max(
        0,
        Math.min(
            1,
            (window.innerHeight - rect.top) /
                (window.innerHeight + rect.height),
        ),
    );
    const baseOffset = 600;
    parallaxOffset.value =
        baseOffset + -scrollProgress * window.innerHeight * 1.8;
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

    if (videoRef.value) {
        observer.observe(videoRef.value);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    onUnmounted(() => {
        observer.disconnect();
        window.removeEventListener("scroll", handleScroll);
    });
});
</script>

<style lang="postcss">
.c-block-parallax-video {
    position: relative;
    width: 100%;
    padding-top: 10vh;
    padding-bottom: 10vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}

.c-block-parallax-video__video {
    max-width: 90vw;
    max-height: 80vh;
    width: auto;
    height: auto;
    object-fit: contain;
    z-index: 2;
}
</style>
