<template>
    <div v-if="authUser" class="relative" ref="bellRef">
        <!-- Bell button -->
        <button type="button" @click="toggle"
            class="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-150 shadow-sm cursor-pointer"
            :class="{ 'bell-active': totalUnread > 0 }" aria-label="Notifications">
            <i class="pi pi-bell text-xl text-gray-700 bell-icon"></i>
            <span v-if="totalUnread > 0"
                class="bell-badge absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center leading-none">
                {{ totalUnread > 99 ? '99+' : totalUnread }}
            </span>
        </button>

        <!-- Dropdown -->
        <div v-if="open"
            class="absolute right-0 mt-2 w-80 max-w-[90vw] bg-white rounded-lg shadow-xl border border-gray-100 z-[60] overflow-hidden">
            <div class="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <span class="font-semibold text-gray-800">Notifications</span>
                <button v-if="unreadNotifications > 0" @click="markAllRead"
                    class="text-xs text-blue-600 hover:underline cursor-pointer">
                    Mark all as read
                </button>
            </div>

            <div class="max-h-80 overflow-y-auto">
                <template v-if="latest.length">
                    <button v-for="item in latest" :key="item.id" @click="openNotification(item)"
                        class="w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-50 cursor-pointer">
                        <div class="flex items-start gap-3">
                            <i class="pi mt-1 text-lg"
                                :class="item.data.type === 'new_message' ? 'pi-comments text-blue-500' : 'pi-calendar-clock text-amber-500'"></i>
                            <div class="flex-1 min-w-0">
                                <p class="text-sm font-medium text-gray-800 truncate">{{ item.data.title }}</p>
                                <p class="text-xs text-gray-600 line-clamp-2">{{ item.data.message }}</p>
                                <p class="text-[11px] text-gray-400 mt-1">{{ item.created_at }}</p>
                            </div>
                        </div>
                    </button>
                </template>
                <div v-else class="px-4 py-8 text-center text-sm text-gray-500">
                    <i class="pi pi-check-circle text-2xl text-green-400 block mb-2"></i>
                    You're all caught up!
                </div>
            </div>

            <div v-if="unreadMessages > 0" class="px-4 py-2 bg-blue-50 text-xs text-blue-700 border-t border-blue-100">
                <i class="pi pi-envelope mr-1"></i>
                {{ unreadMessages }} unread message{{ unreadMessages > 1 ? 's' : '' }} on your applications
            </div>

            <Link :href="pageUrl"
                class="block text-center px-4 py-3 text-sm font-medium text-blue-600 hover:bg-gray-50 border-t border-gray-100">
                View all notifications & follow-ups
            </Link>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { Link, usePage, router } from '@inertiajs/vue3';
import axios from 'axios';

interface NotificationItem {
    id: string;
    data: {
        type?: string;
        title?: string;
        message?: string;
        application_token?: string;
        application_uuid?: string;
    };
    created_at: string;
}

const page = usePage();
const authUser = computed(() => page.props.authUser as any);
const isBackend = computed(() => (authUser.value?.userType || 'frontend') === 'backend');

// Admins/staff use the admin endpoints, customers the frontend ones
const baseUrl = computed(() => (isBackend.value ? '/admin/notifications' : '/notifications'));
const pageUrl = computed(() => baseUrl.value);

const open = ref(false);
const bellRef = ref<HTMLElement | null>(null);

const unreadNotifications = ref(0);
const unreadMessages = ref(0);
const totalUnread = ref(0);
const latest = ref<NotificationItem[]>([]);

let pollTimer: ReturnType<typeof setInterval> | null = null;

const poll = async () => {
    if (!authUser.value) return;
    try {
        const { data } = await axios.get(`${baseUrl.value}/poll`, {
            headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' },
        });
        if (data && typeof data.total_unread === 'number') {
            unreadNotifications.value = data.unread_notifications;
            unreadMessages.value = data.unread_messages;
            totalUnread.value = data.total_unread;
            latest.value = data.latest || [];
        }
    } catch {
        // Session expired or network issue — silently ignore, will retry on next tick
    }
};

const toggle = () => {
    open.value = !open.value;
    if (open.value) poll();
};

const markAllRead = async () => {
    try {
        await axios.post(`${baseUrl.value}/mark-all-read`, {}, {
            headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' },
        });
        unreadNotifications.value = 0;
        totalUnread.value = unreadMessages.value;
        latest.value = [];
    } catch {
        // ignore
    }
};

const openNotification = async (item: NotificationItem) => {
    open.value = false;
    try {
        await axios.post(`${baseUrl.value}/${item.id}/mark-read`, {}, {
            headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' },
        });
    } catch {
        // ignore
    }
    const appRef = isBackend.value ? item.data.application_uuid : item.data.application_token;
    router.visit(appRef ? `${pageUrl.value}?app=${appRef}` : pageUrl.value);
};

const handleClickOutside = (event: MouseEvent) => {
    if (bellRef.value && !bellRef.value.contains(event.target as Node)) {
        open.value = false;
    }
};

const handleFocus = () => poll();

onMounted(() => {
    document.addEventListener('click', handleClickOutside);
    window.addEventListener('focus', handleFocus);
    poll();
    pollTimer = setInterval(poll, 30000);
});

onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside);
    window.removeEventListener('focus', handleFocus);
    if (pollTimer) clearInterval(pollTimer);
});
</script>

<style scoped>
/* Bell shakes when there are unread alerts */
.bell-active .bell-icon {
    animation: bell-ring 2s ease-in-out infinite;
    transform-origin: top center;
    color: #d97706;
}

@keyframes bell-ring {
    0%, 60%, 100% { transform: rotate(0deg); }
    5% { transform: rotate(16deg); }
    10% { transform: rotate(-14deg); }
    15% { transform: rotate(10deg); }
    20% { transform: rotate(-8deg); }
    25% { transform: rotate(4deg); }
    30% { transform: rotate(0deg); }
}

/* Badge blinks to catch attention */
.bell-badge {
    animation: badge-blink 1.4s ease-in-out infinite;
}

@keyframes badge-blink {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.9); }
}

.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>
