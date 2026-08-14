<template>

    <Head>
        <title>My Applications</title>
    </Head>

    <section class="py-12 bg-gray-50">
        <div class="container mx-auto px-6">
            <h3 class="text-xl md:text-2xl font-semibold mb-6">My Applications</h3>

            <div v-if="applications.length === 0" class="text-gray-500">
                No applications found.
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <div v-for="(application, idx) in applications" :key="idx"
                    class="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">

                    <div class="p-4 flex-1">

                        <!-- Country -->
                        <h4 class="text-lg font-medium mt-2">
                            {{ application.country?.name || 'N/A' }}
                        </h4>

                        <!-- Visa Type -->
                        <p class="text-sm text-gray-500 capitalize">
                            {{ application?.visa_type }}-
                            <span class="text-sm text-gray-400">
                                Created on
                                {{ application?.created_at ? `- ${new Date(application.created_at).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}` : '' }}
                            </span>
                        </p>

                        <!-- Status -->
                        <p class="mt-2 text-gray-600">
                            Status:
                            <span class="font-semibold capitalize">
                                {{ application.status }}
                            </span>
                        </p>

                        <!-- Token -->
                        <p class="mt-2 text-gray-600">
                            Token:
                            <span class="font-semibold capitalize">
                                {{ application.token }}
                            </span>
                        </p>

                        <!-- Date -->
                        <p class="mt-1 text-gray-600">
                            Submitted:
                            {{ formatDate(application.submitted_at) }}
                        </p>

                        <div class="mt-1 flex items-center justify-between" v-if="application.status == 'pending'">
                            <p class="text-gray-600">
                                Edit Valid Till: {{ application?.valid_till }}
                            </p>

                            <span
                                v-if="application.is_expired"
                                class="text-red-600 font-semibold text-sm"
                            >
                                Editation Expired
                            </span>
                        </div>

                    </div>

                    <!-- Actions -->
                    <div class="p-4 border-t flex justify-between gap-2">

                        <!-- Show -->
                        <button
                            @click="viewApplication(application.token)"
                            class="bg-black text-white px-3 py-1 rounded text-sm">
                            View
                        </button>

                        <!-- Edit -->
                        <button
                            @click="editApplication(application.token)"
                            :disabled="application.is_expired || application.status !== 'pending'"
                            class="px-3 py-1 rounded text-sm border"
                            :class="
                                application.is_expired || application.status !== 'pending'
                                    ? 'bg-red-100 border-red-300 text-red-700 cursor-not-allowed opacity-100'
                                    : 'bg-black border-black text-white hover:bg-gray-800'
                            "
                        >
                            Edit
                        </button>

                        <!-- Delete -->
                        <button
                            @click="deleteApplication(application.token,idx)"
                            class="bg-black text-white px-3 py-1 rounded text-sm">
                            Delete
                        </button>

                    </div>

                </div>
            </div>
        </div>
    </section>

</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Head, router } from '@inertiajs/vue3'
import FrontLayout from '@/Layouts/FrontLayout.vue'
import myApplications from '@/routes/my-applications'

defineOptions({
    layout: FrontLayout,
})

const props = defineProps({
    applications: Object
})

const applications = ref(props.applications.data || [])

// format date
const formatDate = (date: string) => {
    if (!date) return 'N/A'
    return new Date(date).toLocaleDateString()
}

// VIEW
const viewApplication = (token: string) => {
    router.visit(myApplications.show.url(token))
}

// EDIT
const editApplication = (token: string) => {
    router.visit(myApplications.edit.url(token))
}

// DELETE
const deleteApplication = (token: string, index: number) => {
    if (!confirm('Are you sure you want to delete this application?')) return

    router.delete(myApplications.destroy.url(token), {
        onSuccess: () => {
            // ✅ remove from UI instantly
            // applications.value.splice(index, 1)
            applications.value = applications.value.filter(app => app.token !== token);
        }
    })
}

</script>
