<template>
    <div class="p-6">
        <h2 class="text-2xl font-semibold mb-4">Edit Application</h2>

        <div class="bg-white shadow rounded p-4">
            <input v-model="form.applicant_name" class="border p-2 w-full mb-3" placeholder="Name" />

            <select v-model="form.visa_type" class="border p-2 w-full mb-3">
                <option value="tourist">Tourist</option>
                <option value="business">Business</option>
            </select>

            <button
                @click="updateApplication"
                class="bg-blue-500 text-white px-4 py-2 rounded">
                Update
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useForm } from '@inertiajs/vue3'

const props = defineProps({
    application: Object
})

const form = useForm({
    applicant_name: props.application.applicant_name,
    visa_type: props.application.visa_type,
})

const updateApplication = () => {
    form.put(`/application/update/${props.application.token}`)
}
</script>
