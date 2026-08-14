<template>
    <Link :href="countryShow.url({ slug })" class="block w-full h-full">
    <div class="custom-card">
        <img :src="image" :alt="name" class="card-header-image" />

        <div class="card-content">
            <h2 class="card-title">
                <span class="text-2xl font-semibold">{{ name }}</span>
                <span v-if="visa_fee" class="text-lg font-semibold">{{ Number(visa_fee) }}
                    {{ currency == 'USD' ? '$' : (currency == 'INR' ? '₹' : '') }}</span>
                <!-- <span v-if="service_fee" class="text-lg font-semibold ml-2">{{ service_fee }}
                    {{ currency == 'USD' ? '$' : (currency == 'INR' ? '₹' : '') }}</span> -->
            </h2>
            <p class="card-description">
                <span class="block">Processing Time: {{ processing_time }}</span>
                <span class="block">Visa Type: {{ visa_type }}</span>
            </p>
        </div>
    </div>
    </Link>
</template>

<script lang="ts" setup>
import { Link } from '@inertiajs/vue3';
import countryShow from '../../../routes/country';
const props = defineProps({
    name: {
        type: String,
        default: 'Singapore',
    },
    visa_type: {
        type: String,
        default: 'null',
    },
    visa_fee: {
        type: String,
        default: null,
    },
    service_fee: {
        type: String,
        default: null,
    },
    processing_time: {
        type: String,
        default: 'Processing in 24 hours',
    },
    approval_time: {
        type: String,
        default: 'Processing in 24 hours',
    },
    approval_rate: {
        type: Number,
        default: 99.9,
    },
    rating: {
        type: Number,
        default: 4.9,
    },
    image: {
        type: String,
        default: 'https://placehold.co/300',
    },
    currency: {
        type: String,
        default: 'USD',
    },
    slug: {
        type: String,
        default: null,
    },
});
</script>

<style scoped>

.custom-card {
    width: 100%;
    height: 100%;
    background: #fff;
    border-radius: 14px;
    overflow: hidden;

    border: 2px solid #c0bebe;

    box-shadow: 0 4px 12px rgba(0,0,0,0.08);

    transition: all 0.35s ease;

    display: flex;
    flex-direction: column;

    position: relative;
    z-index: 1;
}

/* WHOLE CARD GROW */
.custom-card:hover {
    
    transform: scale(1.05);

    z-index: 10;
}

/* IMAGE */
.custom-card .card-header-image {
    width: 100%;
    height: 220px;
    object-fit: cover;

    transition: transform 0.5s ease;
}

/* CONTENT */
.custom-card .card-content {
    padding: 12px;
    flex-grow: 1; /* 🔥 makes equal height cards */
}

.custom-card .card-title {
    font-size: 16px;
    font-weight: 600;
    margin: 0;
    display: flex;
    justify-content: space-between;
}

.custom-card .card-description {
    margin-top: 8px;
    font-size: 13px;
    color: #555;
    line-height: 1.4;
}
</style>


