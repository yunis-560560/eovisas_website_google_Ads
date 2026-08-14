<template>
    <div class="mt-10 lg:mt-20">
        <h2 class="text-2xl lg:text-3xl font-semibold text-center mb-4 lg:mb-6 px-4" v-if="testimonial.heading" v-html="testimonial.heading">
        </h2>
        <p class="text-gray-600 text-sm lg:text-lg text-center w-full lg:w-2/3 px-4 mx-auto mb-8 lg:mb-10" v-if="testimonial.subheading"
            v-html="testimonial.subheading">
        </p>
        <div class="w-full">
        <Carousel
            v-bind="carouselConfig"
            class="my-carousel"
            :gap="20"
            v-model:currentSlide="currentSlide">
            <Slide
                v-for="(item, index) in testimonial.testimonials"
                :key="index"
            >
                <template #default="{ isActive }">

                    <div class="testimonial-card">
                        <div
                            class="relative p-4 lg:p-6 rounded-xl mb-6 lg:mb-10 transition-all duration-300"
                            :class="{
                                'bg-blue-500 text-white shadow-xl': isActive,
                                'bg-white text-gray-700 shadow-md': !isActive
                            }"
                        >
                            <div class="flex justify-center mb-4">
                                <!-- Quote Icon -->
                                <svg width="23" height="25" viewBox="0 0 23 25" fill="none">
                                    <path
                                        d="M22.46 12.8984H17.0951C17.1868 8.60291 18.2958 8.11531 19.6886 7.97614L20.2257 7.903L20.2257 3.17971L19.6066 3.21616C17.7878 3.32858 15.777 3.68879 14.4355 5.50822C13.2595 7.10318 12.741 9.70893 12.741 13.709L12.741 21.1211H22.46V12.8984Z"
                                        fill="currentColor"
                                    />
                                </svg>
                            </div>

                            <p
                                class="italic"
                                v-if="item.description"
                                v-html="item.description"
                            ></p>
                        </div>

                        <div class="flex flex-col items-center mt-5">
                            <img
                                :src="item?.image ? item.image : 'https://thispersondoesnotexist.com'"
                                class="w-16 h-16 rounded-full object-cover mb-2"
                            />

                            <h4
                                class="font-semibold"
                                v-if="item.name"
                                v-html="item.name"
                            ></h4>

                            <p
                                class="text-sm text-gray-500"
                                v-if="item.designation"
                                v-html="item.designation"
                            ></p>
                        </div>
                    </div>

                </template>
            </Slide>

            <template #addons>
                <Navigation />
            </template>
        </Carousel>
        </div>
    </div>
</template>
<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { Carousel, Slide, Navigation } from 'vue3-carousel';
import 'vue3-carousel/carousel.css'

const props = defineProps({
    country: {
        type: Object,
        required: true,
    },
});
const countryData = computed(() => props.country);
const testimonial = computed(() => {
    return countryData.value.testimonial;
});
const currentSlide = ref(0);
const onSlideChange = (index: number) => {
    console.log('Slide changed to:', index);
    currentSlide.value = index;
};
const carouselConfig = {
    itemsToShow: 1,
    snapAlign: 'center',
    wrapAround: true,
    autoplay: 4000,
    pauseAutoplayOnHover: true,
    transition: 500,

    breakpoints: {
        640: {
            itemsToShow: 1.1,
        },
        768: {
            itemsToShow: 1.5,
        },
        1024: {
            itemsToShow: 3,
        },
    },
};
const centerSlideIndex = computed(() => {
    return currentSlide.value + Math.floor(carouselConfig.itemsToShow / 2)
})
</script>

<style scoped>
.my-carousel {
    --vc-nav-background: #2563eb;
    --vc-nav-color: white;
    --vc-nav-width: 42px;
    --vc-nav-height: 42px;
}

.testimonial-card {
    padding: 8px;
    height: 100%;
    width: 100%;
}

@media (max-width: 640px) {
    .testimonial-card {
        padding: 4px;
    }
}

.carousel__slide {
    padding: 10px;
}

.carousel__slide--active .testimonial-card {
    transform: scale(1.02);
    transition: all 0.3s ease;
}

.carousel__slide:not(.carousel__slide--active) {
    opacity: 0.8;
}
@media (max-width: 640px) {
    .carousel__prev,
    .carousel__next {
        width: 32px;
        height: 32px;
    }
}

@media (max-width: 640px) {
    .carousel__prev,
    .carousel__next {
        width: 32px;
        height: 32px;
    }
}
</style>
