<template>
  <Carousel v-bind="carouselConfig" class="my-carousel" :gap="10">
    <Slide v-for="(destination, index) in filteredDestinations" :key="index" @click="openCountry(destination)" class="cursor-pointer">
      <div class="carousel-card">
        <template v-if="destination.is_featured">
          <img :src="destination.thumbnail" :alt="destination.name" />
          <h4 class="carousel-title">{{ destination.name }}</h4>
        </template>
      </div>
    </Slide>
    <template #addons>
      <Navigation />
    </template>
  </Carousel>
</template>

<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Slide, Navigation } from 'vue3-carousel'
import countryShow from '../../../../routes/country';
import { router } from '@inertiajs/vue3'
import { computed } from 'vue'

// Get destinations prop from parent page
const props = defineProps({
  destinations: {
    type: Array,
    required: true
  }
})

const openCountry = (country) => {
    return router.visit(countryShow.url(country.slug));
}

const allowedCountries = [
    'Singapore',
    'Thailand',
    'Indonesia',
    'France',
    'United States of America (USA)',
    'Dubai (UAE)',
    'Switzerland',
    'Vietnam',
    'Malaysia',
    'China',
    'Japan',
    'South Korea',
    'Sri Lanka',
    'Azerbaijan'
];

const filteredDestinations = computed(() => {

    return props.destinations.filter(destination =>
        allowedCountries.includes(destination.name)
    );

});

const carouselConfig = {
    height: '50vh',
    itemsToShow: 1.5,
    wrapAround: true,
    autoplay: 3000, // 👈 auto scroll every 3 seconds
    pauseAutoplayOnHover: true, // optional
    breakpoints: {
        768: {
            itemsToShow: 2.5,
        },
        1024: {
            itemsToShow: 3.5,
        },
    },
}
</script>

<style scoped>
:root {
  --carousel-transition: 300ms;
  --carousel-opacity-inactive: 0.7;
  --carousel-opacity-active: 1;
  --carousel-opacity-near: 0.9;
}

.my-carousel {
  --vc-nav-background: rgba(255, 255, 255, 0.7);
  --vc-nav-border-radius: 100%;
}

.carousel-card {
  border-radius: 10px;
  overflow: hidden;
  height: 100%;
  position: relative;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
}

.carousel-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  cursor: grabbing;
}

.carousel-title {
  position: absolute;
  bottom: 0;
  width: 100%;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  text-align: center;
  padding: 10px;
  font-weight: 600;
}

.carousel__viewport {
  perspective: 2000px;
}

.carousel__track {
  transform-style: preserve-3d;
}

.carousel__slide--sliding {
  transition:
    opacity var(--carousel-transition),
    transform var(--carousel-transition);
}

.carousel.is-dragging .carousel__slide {
  transition:
    opacity var(--carousel-transition),
    transform var(--carousel-transition);
}

.carousel-card{
    box-shadow: none;
}

.carousel__slide {
  opacity: var(--carousel-opacity-inactive);
  transform: translateX(10px) rotateY(-12deg) scale(0.8);
}

.carousel__slide--prev {
  opacity: var(--carousel-opacity-near);
  transform: rotateY(-10deg) scale(0.9);
}

.carousel__slide--active {
  opacity: var(--carousel-opacity-active);
  transform: rotateY(0) scale(1);
}

.carousel__slide--next {
  opacity: var(--carousel-opacity-near);
  transform: rotateY(10deg) scale(0.9);
}

.carousel__slide--next~.carousel__slide {
  opacity: var(--carousel-opacity-inactive);
  transform: translateX(-10px) rotateY(12deg) scale(0.8);
}
</style>
