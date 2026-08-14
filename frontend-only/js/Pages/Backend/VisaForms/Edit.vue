<template>
    <Head title="Edit Visa Lead" />

    <div class="max-w-6xl mx-auto py-8 px-4">

        <div class="bg-white rounded-xl shadow-sm border p-6">

            <div class="flex items-center justify-between mb-8">

                <div>
                    <Link
                        :href="visaForms.url()"
                        class="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg mb-3"
                    >
                        ← Back to Visa Forms
                    </Link>

                    <h1 class="text-2xl font-bold">
                        Edit Visa Lead
                    </h1>

                    <p class="text-gray-500 mt-1">
                        Update customer visa application record.
                    </p>
                </div>

            </div>

            <form @submit.prevent="submit" class="space-y-8">

                <!-- Tracking ID -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                        Tracking ID
                    </label>

                    <input
                        v-model="form.tracking_id"
                        type="text"
                        disabled
                        class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                        placeholder="Enter tracking ID"
                        :class="{
                            'filled-field': form.tracking_id
                        }"
                    />

                    <div
                        v-if="form.errors.tracking_id"
                        class="text-red-500 text-sm mt-1"
                    >
                        {{ form.errors.tracking_id }}
                    </div>
                </div>

                <!-- Lead Source -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                        Lead Source *
                    </label>

                    <select
                        v-model="form.lead_source"
                        class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                        :class="{
                            'filled-field': form.lead_source
                        }"
                    >
                        <option value="">Select Lead Source</option>
                        <option>Justdial</option>
                        <option>Google Search</option>
                        <option>Reference</option>
                        <option>Walk-in Customer</option>
                        <option>Social Media</option>
                        <option>Marketing</option>
                        <option>Other</option>
                    </select>

                    <div
                        v-if="form.errors.lead_source"
                        class="text-red-500 text-sm mt-1"
                    >
                        {{ form.errors.lead_source }}
                    </div>

                    <div
                        v-if="form.lead_source === 'Other'"
                        class="mt-4"
                    >
                        <label class="block text-sm font-medium mb-2">
                            Specify Other Source *
                        </label>

                        <input
                            v-model="form.other_lead_source"
                            type="text"
                            class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                            placeholder="Enter lead source"
                            :class="{
                                'filled-field': form.other_lead_source
                            }"
                        />

                        <div
                            v-if="form.errors.other_lead_source"
                            class="text-red-500 text-sm mt-1"
                        >
                            {{ form.errors.other_lead_source }}
                        </div>
                    </div>
                </div>

                <!-- Customer Details -->
                <div>
                    <h2 class="text-lg font-semibold mb-4 border-b pb-2">
                        Customer Details
                    </h2>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Customer Name *
                            </label>

                            <input
                                v-model="form.customer_name"
                                type="text"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                                :class="{
                                    'filled-field': form.customer_name
                                }"
                            />

                            <div
                                v-if="form.errors.customer_name"
                                class="text-red-500 text-sm mt-1"
                            >
                                {{ form.errors.customer_name }}
                            </div>
                        </div>

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Mobile Number *
                            </label>

                            <input
                                v-model="form.mobile_number"
                                type="text"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                                :class="{
                                    'filled-field': form.mobile_number
                                }"
                            />

                            <div
                                v-if="form.errors.mobile_number"
                                class="text-red-500 text-sm mt-1"
                            >
                                {{ form.errors.mobile_number }}
                            </div>
                        </div>

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Email Address *
                            </label>

                            <input
                                v-model="form.email"
                                type="email"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                                :class="{
                                    'filled-field': form.email
                                }"
                            />

                            <div
                                v-if="form.errors.email"
                                class="text-red-500 text-sm mt-1"
                            >
                                {{ form.errors.email }}
                            </div>
                        </div>

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Country Applying For *
                            </label>

                            <Select
                                v-model="form.country_id"
                                :options="countries"
                                optionLabel="name"
                                optionValue="id"
                                filter
                                placeholder="Search Country..."
                                class="w-full rounded-lg p-1"
                                :class="{
                                    'filled-field': form.country_id
                                }"
                            />

                            <div
                                v-if="selectedCountry?.processing_time"
                                class="mt-2 text-sm text-blue-600"
                            >
                                Processing Time:
                                {{ selectedCountry.processing_time }}
                            </div>

                            <div
                                v-if="form.errors.country_id"
                                class="text-red-500 text-sm mt-1"
                            >
                                {{ form.errors.country_id }}
                            </div>
                        </div>

                    </div>
                </div>

                <!-- Visa Details -->
                <div>
                    <h2 class="text-lg font-semibold mb-4 border-b pb-2">
                        Visa Details
                    </h2>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Visa Type *
                            </label>

                            <select
                                v-model="form.visa_type"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                                :class="{
                                    'filled-field': form.visa_type
                                }"
                            >
                                <option value="">Select Visa Type</option>
                                <option>Tourist Visa</option>
                                <option>Business Visa</option>
                                <option>Student Visa</option>
                                <option>Family/Friends</option>
                                <option>Other</option>
                            </select>

                            <div
                                v-if="form.errors.visa_type"
                                class="text-red-500 text-sm mt-1"
                            >
                                {{ form.errors.visa_type }}
                            </div>
                            <div
                                v-if="form.visa_type === 'Other'"
                                class="mt-4"
                            >
                                <label class="block text-sm font-medium mb-2">
                                    Specify Other Visa Type *
                                </label>

                                <input
                                    v-model="form.other_visa_type"
                                    type="text"
                                    class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                                    placeholder="Enter visa type"
                                    :class="{
                                        'filled-field': form.other_visa_type
                                    }"
                                />

                                <div
                                    v-if="form.errors.other_visa_type"
                                    class="text-red-500 text-sm mt-1"
                                >
                                    {{ form.errors.other_visa_type }}
                                </div>
                            </div>
                        </div>

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Visa Status *
                            </label>

                            <select
                                v-model="form.visa_status"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                                :class="{
                                    'filled-field': form.visa_status
                                }"
                            >
                                <option value="">Select Status</option>
                                <option>Approved</option>
                                <option>Rejected</option>
                                <option>In Process</option>
                                <option>On Hold</option>
                                <option>Documents Pending</option>
                                <option>Client Not Interested</option>
                            </select>

                            <div
                                v-if="form.errors.visa_status"
                                class="text-red-500 text-sm mt-1"
                            >
                                {{ form.errors.visa_status }}
                            </div>

                        </div>

                    </div>
                </div>

                <!-- Travel Dates -->
                <div>
                    <h2 class="text-lg font-semibold mb-4 border-b pb-2">
                        Travel Information
                    </h2>

                    <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md mb-4">
                        <p class="text-sm text-yellow-800">
                            Visa processing may take a few days. Please plan your trip after considering the visa processing time instead of counting those processing days as part of your travel duration.
                        </p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Travel From *
                            </label>

                            <input
                                v-model="form.travel_from"
                                type="date"
                                :min="minTravelDate || today"
                                :disabled="!form.country_id"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                                :class="{
                                    'filled-field': form.travel_from
                                }"
                            />

                            <div
                                v-if="form.errors.travel_from"
                                class="text-red-500 text-sm mt-1"
                            >
                                {{ form.errors.travel_from }}
                            </div>

                        </div>

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Travel To *
                            </label>

                            <input
                                v-model="form.travel_to"
                                type="date"
                                :min="form.travel_from || minTravelDate"
                                :disabled="!form.travel_from"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                                :class="{
                                    'filled-field': form.travel_to
                                }"
                            />

                            <div
                                v-if="form.errors.travel_to"
                                class="text-red-500 text-sm mt-1"
                            >
                                {{ form.errors.travel_to }}
                            </div>

                        </div>

                    </div>
                </div>

                <!-- Payment Details -->
                <div>
                    <h2 class="text-lg font-semibold mb-4 border-b pb-2">
                        Payment Details
                    </h2>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Total Amount *
                            </label>

                            <input
                                v-model="form.total_amount"
                                type="number"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                                :class="{
                                    'filled-field': form.total_amount
                                }"
                            />

                            <div
                                v-if="form.errors.total_amount"
                                class="text-red-500 text-sm mt-1"
                            >
                                {{ form.errors.total_amount }}
                            </div>

                        </div>

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Advance Paid *
                            </label>

                            <input
                                v-model="form.advance_paid"
                                type="number"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                                :class="{
                                    'filled-field': form.advance_paid
                                }"
                            />

                            <div
                                v-if="form.errors.advance_paid"
                                class="text-red-500 text-sm mt-1"
                            >
                                {{ form.errors.advance_paid }}
                            </div>

                        </div>

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Balance Amount *
                            </label>

                            <input
                                :value="balanceAmount"
                                readonly
                                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none bg-gray-100"
                            />

                        </div>

                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Payment Status *
                            </label>

                            <select
                                v-model="form.payment_status"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                                :class="{
                                    'filled-field': form.payment_status
                                }"
                            >
                                <option value="">Select Status</option>
                                <option>Pending</option>
                                <option>Partial</option>
                                <option>Paid</option>
                            </select>

                            <div
                                v-if="form.errors.payment_status"
                                class="text-red-500 text-sm mt-1"
                            >
                                {{ form.errors.payment_status }}
                            </div>
                        </div>

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Payment Mode *
                            </label>

                            <select
                                v-model="form.payment_mode"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                                :class="{
                                    'filled-field': form.payment_mode
                                }"
                            >
                                <option value="">Select Mode</option>
                                <option>Cash</option>
                                <option>UPI</option>
                                <option>Bank Transfer</option>
                                <option>Card</option>
                                <option>Other</option>
                            </select>

                            <div
                                v-if="form.errors.payment_mode"
                                class="text-red-500 text-sm mt-1"
                            >
                                {{ form.errors.payment_mode }}
                            </div>

                            <div
                                v-if="form.payment_mode === 'Other'"
                                class="mt-4"
                            >
                                <label class="block text-sm font-medium mb-2">
                                    Specify Other Payment Mode *
                                </label>

                                <input
                                    v-model="form.other_payment_mode"
                                    type="text"
                                    class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                                    placeholder="Enter payment mode"
                                    :class="{
                                        'filled-field': form.other_payment_mode
                                    }"
                                />

                                <div
                                    v-if="form.errors.other_payment_mode"
                                    class="text-red-500 text-sm mt-1"
                                >
                                    {{ form.errors.other_payment_mode }}
                                </div>
                            </div>

                        </div>

                    </div>
                </div>

                <!-- Notes -->
                <div>
                    <label class="block text-sm font-medium mb-2">
                        Additional Notes *
                    </label>

                    <textarea
                        v-model="form.notes"
                        rows="4"
                        class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                        :class="{
                            'filled-field': form.notes
                        }"
                    />

                    <div
                        v-if="form.errors.notes"
                        class="text-red-500 text-sm mt-1"
                    >
                        {{ form.errors.notes }}
                    </div>

                </div>

                <!-- Follow-up -->
                <div>
                    <h2 class="text-lg font-semibold mb-4 border-b pb-2">
                        Follow-up Information
                    </h2>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Next Follow-up Date *
                            </label>

                            <input
                                v-model="form.next_followup_date"
                                type="date"
                                class="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition resize-none"
                                :class="{
                                    'filled-field': form.next_followup_date
                                }"
                            />

                            <div
                                v-if="form.errors.next_followup_date"
                                class="text-red-500 text-sm mt-1"
                            >
                                {{ form.errors.next_followup_date }}
                            </div>
                        </div>

                        <div>
                            <label class="block text-sm font-medium mb-2">
                                Handled By *
                            </label>

                            <Select
                                v-model="form.handled_by"
                                :options="staffs"
                                optionLabel="name"
                                optionValue="id"
                                filter
                                placeholder="Select Staff"
                                class="w-full rounded-lg p-1"
                                :class="{
                                    'filled-field': form.handled_by
                                }"
                            />

                            <div
                                v-if="form.errors.handled_by"
                                class="text-red-500 text-sm mt-1"
                            >
                                {{ form.errors.handled_by }}
                            </div>
                        </div>

                    </div>
                </div>

                <div class="pt-4">
                    <button
                        type="submit"
                        :disabled="form.processing"
                        class="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 disabled:opacity-50"
                    >
                        {{ form.processing ? 'Saving...' : 'Save Lead' }}
                    </button>
                </div>

            </form>

        </div>

    </div>
</template>


<script setup lang="ts">
import { Head, Link, useForm } from '@inertiajs/vue3'
import { computed, watch } from 'vue'
import Select from 'primevue/select'
import visaForms from '../../../routes/visa-forms'

import FrontLayout from '../../../Layouts/FrontLayout.vue'

defineOptions({
    layout: FrontLayout
});

interface Country {
    id: number
    name: string
    processing_time?: string
}

interface VisaForm {
    id: number
    tracking_id: string | null
    lead_source: string | null
    other_lead_source?: string | null

    customer_name: string
    mobile_number: string
    email: string | null

    country_id: number | null

    country?: {
        id: number
        name: string
    }
    visa_type: string | null
    other_visa_type?: string | null

    travel_from: string | null
    travel_to: string | null

    visa_status: string | null

    total_amount: number
    advance_paid: number

    payment_status: string | null
    payment_mode: string | null
    other_payment_mode: string | null

    notes: string | null

    next_followup_date: string | null
    handled_by: number | null
}

interface Staff {
    id: number
    name: string
}

const props = defineProps<{
    form: VisaForm
    countries: Country[]
    staffs: Staff[]
}>()

const formatDateForInput = (date: string | null) => {
    if (!date) return ''

    return String(date).substring(0, 10)
}

const leadSources = [
    'Justdial',
    'Google Search',
    'Reference',
    'Walk-in Customer',
    'Social Media',
    'Marketing'
]

const visaTypes = [
    'Tourist Visa',
    'Business Visa',
    'Student Visa',
    'Family/Friends',
]

const paymentModes = [
    'Cash',
    'UPI',
    'Bank Transfer',
    'Card',
]

const form = useForm({
    tracking_id: props.form.tracking_id ?? '',

    lead_source: leadSources.includes(props.form.lead_source ?? '')
        ? props.form.lead_source
        : 'Other',

    other_lead_source: leadSources.includes(props.form.lead_source ?? '')
        ? ''
        : (props.form.lead_source ?? ''),

    customer_name: props.form.customer_name ?? '',
    mobile_number: props.form.mobile_number ?? '',
    email: props.form.email ?? '',

    country_id: props.form.country_id ?? '',

    visa_type: visaTypes.includes(props.form.visa_type ?? '')
        ? props.form.visa_type
        : 'Other',

    other_visa_type: visaTypes.includes(props.form.visa_type ?? '')
        ? ''
        : (props.form.visa_type ?? ''),

    travel_from: formatDateForInput(props.form.travel_from),
    travel_to: formatDateForInput(props.form.travel_to),

    visa_status: props.form.visa_status ?? '',

    total_amount: Number(props.form.total_amount ?? 0),
    advance_paid: Number(props.form.advance_paid ?? 0),

    payment_status: props.form.payment_status ?? '',
    payment_mode: paymentModes.includes(props.form.payment_mode ?? '')
        ? props.form.payment_mode
        : 'Other',

    other_payment_mode: paymentModes.includes(props.form.payment_mode ?? '')
        ? ''
        : (props.form.payment_mode ?? ''),

    notes: props.form.notes ?? '',

    next_followup_date: formatDateForInput(props.form.next_followup_date),
    handled_by: props.form.handled_by ?? null
})

const balanceAmount = computed(() => {
    return Number(form.total_amount || 0) -
        Number(form.advance_paid || 0)
})

const submit = () => {
    form.transform((data) => ({
        ...data,
        lead_source:
            data.lead_source === 'Other'
                ? data.other_lead_source
                : data.lead_source,
        
        visa_type:
            data.visa_type === 'Other'
                ? data.other_visa_type
                : data.visa_type,

        payment_mode:
            data.payment_mode === 'Other'
                ? data.other_payment_mode
                : data.payment_mode
    }))

    form.put(`/admin/visa-forms/${props.form.id}`)
}

const selectedCountry = computed(() => {
    return props.countries.find(
        country => country.id === form.country_id
    )
})

const today = new Date().toISOString().split('T')[0]

const minTravelDate = computed(() => {

    const processingTime =
        selectedCountry.value?.processing_time || ''

    const numbers = processingTime.match(/\d+/g)

    let maxDays = 0

    if (numbers?.length) {
        maxDays = Math.max(...numbers.map(Number))
    }

    const date = new Date()
    date.setHours(0, 0, 0, 0)
    date.setDate(date.getDate() + maxDays)

    return date.toISOString().split('T')[0]
})

watch(
    () => form.country_id,
    (newValue, oldValue) => {

        if (oldValue && newValue !== oldValue) {
            form.travel_from = ''
            form.travel_to = ''
        }

    }
)
</script>

<style>
.filled-field .p-inputtext,
.filled-field .p-dropdown,
.filled-field .p-select,
.filled-field input,
.filled-field textarea {
    background: #e8f3ed !important;
    border-color: #22c55e !important;
}

.empty-required-field .p-inputtext,
.empty-required-field .p-dropdown,
.empty-required-field .p-select,
.empty-required-field input,
.empty-required-field textarea {
    background: #ffffff !important;
}

</style>



