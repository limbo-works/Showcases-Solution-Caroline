<template>
    <div
        ref="$el"
        class="c-vesterland-title"
        :style="{
            '--container-height': `${containerHeight}px`,
            '--content-height': `${contentHeight}px`,
            '--dynamic-margin-top': `${marginTop}px`,
        }"
    >
        <NuxtPicture
            ref="imgContainer"
            src="/assets/vesterland_bund.svg"
            sizes="100vw"
            :class="[
                'c-vesterland-title__image',
                { 'c-vesterland-title__image--not-visible': !showTitle },
            ]"
            alt="hidden"
        />
    </div>
</template>

<script setup>
const $el = ref(null);
const imgContainer = ref(null);
const contentHeight = ref(999);
const containerHeight = ref(0);
const marginTop = ref(0);
const observer = ref(null);
const blockObserver = ref(null);
const showTitle = ref(false);
const hasIntersected = ref(false);

onMounted(() => {
    containerHeight.value = window.innerHeight;
    contentHeight.value = imgContainer.value.$el.getBoundingClientRect().height;

    const firstBlock = document.querySelector(".c-block-list :first-child");

    observer.value = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                window.addEventListener("scroll", () => onScroll(entry));
            } else {
                window.removeEventListener("scroll", onScroll);
            }
        });
    });

    blockObserver.value = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !hasIntersected.value) {
                window.addEventListener("scroll", () => onBlockScroll(entry));
                hasIntersected.value = true;
            }
        });
    });
    if ($el.value) {
        observer.value.observe($el.value);
    }
    if (firstBlock) {
        blockObserver.value.observe(firstBlock);
    }
});

onUnmounted(() => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("scroll", onBlockScroll);

    if (observer.value) {
        observer.value.disconnect();
    }
});

function onScroll(entry = null) {
    const rect = $el.value?.getBoundingClientRect();
    const elTop = rect?.top;
    const elHeight = rect?.height;
    const windowHeight = window.innerHeight;
    const { innerHeight, scrollY } = window;

    const totalScrollDistance = windowHeight + elHeight;
    const currentScrolled = windowHeight - elTop;
    const scrollProgress = Math.max(
        0,
        Math.min(1, currentScrolled / totalScrollDistance),
    );

    marginTop.value = Math.max(
        0,
        windowHeight - scrollY - $el.value?.offsetTop * (1 - scrollProgress),
    );
}

function onBlockScroll(entry = null) {
    const { offsetTop, offsetHeight } = entry.target;
    const { scrollY, innerHeight } = window;

    if (scrollY + innerHeight >= offsetTop + offsetHeight / 2) {
        showTitle.value = true;
    } else {
        showTitle.value = false;
    }
}
</script>

<style lang="postcss">
.c-vesterland-title {
    position: sticky;
    bottom: 0;
    width: 100vw;
    z-index: 1;
    margin-top: var(--dynamic-margin-top);
    margin-bottom: -1px;
}

.c-vesterland-title__image {
    width: 100%;
    display: flex;
    transition:
        transform 300ms ease-in-out,
        opacity 300ms ease-in-out;

    & img {
        width: 100%;
        height: auto;
        object-fit: cover;
    }
}

.c-vesterland-title__image--not-visible {
    opacity: 0;
    transform: translateY(100%);
}
</style>
