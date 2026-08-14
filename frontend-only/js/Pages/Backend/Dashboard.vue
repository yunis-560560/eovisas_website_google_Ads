<template>

    <Head>
        <title>Dashboard - {{ AppName }}</title>
    </Head>

    <div class="space-y-8 p-4">
        <div class="flex items-center justify-end gap-4">
            <span class="font-semibold">Filter By:</span>

            <!-- PrimeVue Select (NEW) -->
            <Select v-model="presetRange" :options="presetOptions" optionLabel="label" optionValue="value"
                placeholder="Select Range" class="w-48" />

            <!-- PrimeVue DatePicker for custom date range -->
            <DatePicker v-model="dateRange" selectionMode="range" dateFormat="yy-mm-dd" showIcon
                placeholder="Custom Range" />

            <Button label="Apply Filter" icon="pi pi-filter" @click="applyFilter" />
        </div>


        <!-- Application Counts Summary Cards -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card v-for="(value, key) in applicationCount" :key="key" class="shadow-lg rounded-2xl p-4">
                <template #title>
                    <span class="flex items-center gap-2 text-gray-600 text-lg font-semibold">
                        <i v-if="key === 'pending'" class="pi pi-clock text-yellow-500 text-xl"></i>
                        <i v-else-if="key === 'approved'" class="pi pi-check-circle text-green-500 text-xl"></i>
                        <i v-else-if="key === 'rejected'" class="pi pi-times-circle text-red-500 text-xl"></i>
                        <i v-else class="pi pi-file text-blue-500 text-xl"></i>
                        {{ key.charAt(0).toUpperCase() + key.slice(1) }}
                    </span>
                </template>
                <template #content>
                    <p class="text-3xl font-bold text-gray-800">{{ value }}</p>
                    <p class="text-sm text-gray-400 mt-1">
                        {{ getCardDescription(key) }}
                    </p>
                </template>
            </Card>
        </div>

        <!-- Total Users Card -->
        <Card class="shadow-lg rounded-2xl p-4">
            <template #title>
                <span class="flex items-center gap-2 text-indigo-600 text-lg font-semibold">
                    <i class="pi pi-users text-indigo-500 text-xl"></i>
                    Total Registered Users
                </span>
            </template>
            <template #content>
                <p class="text-3xl font-bold text-gray-800">{{ totalUsers }}</p>
                <p class="text-sm text-gray-400 mt-1">
                    Users who have signed up on the platform.
                </p>
            </template>
        </Card>

        <!-- Last 30 Days Applications Chart -->
        <Card class="shadow-lg rounded-2xl p-4">
            <template #title>
                <span class="flex items-center gap-2 text-blue-600 text-lg font-semibold">
                    <i class="pi pi-chart-line text-blue-500 text-xl"></i>
                    Applications in Last 30 Days
                </span>
            </template>
            <template #content>
                <Chart type="line" :data="applicationsChartData" :options="chartOptions" style="height:300px" />
            </template>
        </Card>

        <!-- Last 30 Days Payments Chart -->
        <Card class="shadow-lg rounded-2xl p-4">
            <template #title>
                <span class="flex items-center gap-2 text-green-600 text-lg font-semibold">
                    <i class="pi pi-credit-card text-green-500 text-xl"></i>
                    Payments in Last 30 Days
                </span>
            </template>
            <template #content>
                <Chart type="bar" :data="paymentsChartData" :options="chartOptions" style="height:300px" />
            </template>
        </Card>

        <!-- Last 30 Days User Registrations Chart -->
        <Card class="shadow-lg rounded-2xl p-4">
            <template #title>
                <span class="flex items-center gap-2 text-orange-600 text-lg font-semibold">
                    <i class="pi pi-user-plus text-orange-500 text-xl"></i>
                    New Users in Last 30 Days
                </span>
            </template>
            <template #content>
                <Chart type="line" :data="usersChartData" :options="chartOptions" style="height:300px" />
            </template>
        </Card>
    </div>
</template>
<script setup lang="ts">
import AppLayout from '@/Layouts/AppLayout.vue';
import { Head, router, usePage } from '@inertiajs/vue3';
import { ref, watch, computed } from 'vue';
import adminDashboard from '../../routes/admin/dashboard';

const { props } = usePage<{
    applicationCount: Record<string, number>,
    last30DaysApplications: Record<string, number>,
    last30DaysPayments: Record<string, { count: number, total_amount: number, paid_count: number, unpaid_count: number }>,
    totalUsers: number,
    last30DaysUsers: Record<string, number>,
    appName: string,
    filters: { start_date: string, end_date: string }
}>();

const AppName = computed(() => props.appName);
const applicationCount = computed(() => props.applicationCount);
const totalUsers = computed(() => props.totalUsers);

const getCardDescription = (key: string): string => {
    switch (key) {
        case 'pending': return 'Applications awaiting approval.';
        case 'approved': return 'Applications successfully approved.';
        case 'rejected': return 'Applications that were rejected.';
        case 'total': return 'Total number of applications submitted.';
        default: return '';
    }
};

// Date Range (custom)
const dateRange = ref<[Date | null, Date | null]>([
    props.filters.start_date ? new Date(props.filters.start_date) : null,
    props.filters.end_date ? new Date(props.filters.end_date) : null
]);

// Preset range (select dropdown)
const presetRange = ref<string | null>(null);

const presetOptions = [
    { label: 'Last 7 Days', value: 'last7days' },
    { label: 'Last 1 Month', value: 'last1month' },
    { label: 'Last 3 Months', value: 'last3months' },
    { label: 'Last 6 Months', value: 'last6months' }
];

// Automatically adjust DatePicker when preset changes
watch(presetRange, (newValue) => {
    if (!newValue) return;

    const end = new Date();
    const start = new Date();

    switch (newValue) {
        case 'last7days':
            start.setDate(end.getDate() - 6);
            break;
        case 'last1month':
            start.setMonth(end.getMonth() - 1);
            break;
        case 'last3months':
            start.setMonth(end.getMonth() - 3);
            break;
        case 'last6months':
            start.setMonth(end.getMonth() - 6);
            break;
    }

    dateRange.value = [start, end];
    applyFilter();
});

// Apply Filter button logic
const applyFilter = () => {
    if (dateRange.value[0] && dateRange.value[1]) {
        router.get(adminDashboard.url(), {
            start_date: dateRange.value[0].toISOString().slice(0, 10),
            end_date: dateRange.value[1].toISOString().slice(0, 10),
        }, { preserveScroll: true });
    } else {
        router.get(adminDashboard.url(), {}, { preserveScroll: true });
    }
};

// Chart options (reusable)
const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        tooltip: { mode: 'index', intersect: false },
        legend: { labels: { color: '#6B7280' } }
    },
    scales: {
        x: { ticks: { color: '#6B7280' } },
        y: { ticks: { color: '#6B7280' } }
    }
};

// Applications Chart Data
const applicationsChartData = computed(() => {
    const labels = Object.keys(props.last30DaysApplications);
    const data = Object.values(props.last30DaysApplications);

    return {
        labels,
        datasets: [{
            label: 'Applications',
            data,
            borderColor: '#3B82F6',
            backgroundColor: 'rgba(59, 130, 246, 0.2)',
            fill: true,
            tension: 0.4
        }]
    };
});

// Payments Chart Data
const paymentsChartData = computed(() => {
    const labels = Object.keys(props.last30DaysPayments);
    const totalAmounts = labels.map(date => props.last30DaysPayments[date].total_amount);
    const paidCounts = labels.map(date => props.last30DaysPayments[date].paid_count);
    const unpaidCounts = labels.map(date => props.last30DaysPayments[date].unpaid_count);

    return {
        labels,
        datasets: [
            { label: 'Total Amount', data: totalAmounts, backgroundColor: '#3B82F6' },
            { label: 'Paid Count', data: paidCounts, backgroundColor: '#10B981' },
            { label: 'Unpaid Count', data: unpaidCounts, backgroundColor: '#EF4444' }
        ]
    };
});

// Users Chart Data
const usersChartData = computed(() => {
    const labels = Object.keys(props.last30DaysUsers);
    const data = Object.values(props.last30DaysUsers);

    return {
        labels,
        datasets: [{
            label: 'New Users',
            data,
            borderColor: '#F97316',
            backgroundColor: 'rgba(249, 115, 22, 0.2)',
            fill: true,
            tension: 0.4
        }]
    };
});

defineOptions({
    layout: AppLayout,
});
</script>
