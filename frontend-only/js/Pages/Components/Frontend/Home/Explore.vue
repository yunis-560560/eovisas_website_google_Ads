<template>
    <div class="container mx-auto lg:px-7.5 px-2 py-4">
        <h3 class="text-2xl lg:text-3xl font-semibold mt-10">
            Explore Destinations
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 mt-5 lg:grid-cols-4 gap-5">
            <!-- Add destination items here -->
            <div v-for="(destination, index) in destinationList" :key="index">
                <Destination
                    :name="destination.name"
                    :visa_type="destination.visa_type"
                    :visa_fee="destination.visa_fee ?? undefined"
                    :service_fee="destination.service_fee ?? undefined"
                    :processing_time="destination.processing_time"
                    :approval_time="destination.approval_time"
                    :rating="destination.rating"
                    :image="destination.image"
                    :slug="destination.slug"
                    :currency="destination.currency" />
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { defineComponent } from 'vue';
import Destination from '../Destination.vue';
import { computed } from 'vue';

const props = defineProps({
    destinations: {
        type: Array,
        required: true
    }
});

const destinationList = computed(() => props.destinations as Array<{
    name: string;
    visa_type:string;
    visa_fee: string | null;
    service_fee: string | null;
    processing_time: string;
    approval_time: string;
    rating: number;
    image: string;
    currency: string;
    slug: string;
}>);
</script>
