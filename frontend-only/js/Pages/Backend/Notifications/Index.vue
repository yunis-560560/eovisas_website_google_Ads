<template>

    <Head>
        <title>Notifications & Follow-up</title>
    </Head>

    <div class="p-4">
        <div class="flex items-center justify-between mb-4 flex-wrap gap-3">
            <h1 class="text-2xl font-semibold">
                <i class="pi pi-bell mr-2"></i>Notifications & Follow-up
            </h1>
        </div>

        <Tabs v-model:value="activeTab">
            <TabList>
                <Tab value="alerts">
                    Alerts
                    <Badge v-if="unreadCount > 0" :value="unreadCount" severity="danger" class="ml-2" />
                </Tab>
                <Tab value="messages">
                    Messages & Follow-up
                    <Badge v-if="totalUnreadMessages > 0" :value="totalUnreadMessages" severity="danger" class="ml-2" />
                </Tab>
            </TabList>
            <TabPanels>
                <!-- ============ ALERTS TAB ============ -->
                <TabPanel value="alerts">
                    <div class="flex justify-end mb-4" v-if="unreadCount > 0">
                        <Button label="Mark all as read" icon="pi pi-check" size="small" severity="secondary"
                            @click="markAllRead" />
                    </div>

                    <div v-if="notifications.data.length === 0" class="text-center py-16 text-gray-500">
                        <i class="pi pi-inbox text-4xl block mb-3 text-gray-300"></i>
                        No notifications yet. Status check reminders and new customer messages will appear here.
                    </div>

                    <div v-else class="flex flex-col gap-3">
                        <div v-for="item in notifications.data" :key="item.id"
                            class="bg-white rounded-lg shadow-sm border p-4 flex items-start gap-3 cursor-pointer hover:shadow-md transition"
                            :class="item.read_at ? 'border-gray-100' : 'border-blue-200 bg-blue-50/50'"
                            @click="openNotification(item)">
                            <i class="pi text-xl mt-1"
                                :class="item.data.type === 'new_message' ? 'pi-comments text-blue-500' : 'pi-calendar-clock text-amber-500'"></i>
                            <div class="flex-1 min-w-0">
                                <div class="flex items-center gap-2">
                                    <p class="font-medium text-gray-800">{{ item.data.title }}</p>
                                    <span v-if="!item.read_at" class="w-2 h-2 rounded-full bg-blue-500 shrink-0"></span>
                                </div>
                                <p class="text-sm text-gray-600 mt-1">{{ item.data.message }}</p>
                                <p class="text-xs text-gray-400 mt-1">{{ formatWhen(item.created_at) }}</p>
                            </div>
                        </div>

                        <!-- Pagination -->
                        <div class="flex justify-center gap-1 mt-4" v-if="notifications.last_page > 1">
                            <template v-for="(link, i) in notifications.links" :key="i">
                                <Link v-if="link.url" :href="link.url" preserve-scroll
                                    class="px-3 py-1.5 rounded text-sm"
                                    :class="link.active ? 'bg-black text-white' : 'bg-white text-gray-700 hover:bg-gray-100 border'"
                                    v-html="link.label" />
                            </template>
                        </div>
                    </div>
                </TabPanel>

                <!-- ============ MESSAGES TAB ============ -->
                <TabPanel value="messages">
                    <div class="mb-4">
                        <IconField>
                            <InputIcon class="pi pi-search" />
                            <InputText v-model="searchQuery" placeholder="Search any application (token, name, email)…"
                                class="w-full md:w-96" @keydown.enter="doSearch" />
                        </IconField>
                    </div>

                    <div v-if="applications.length === 0" class="text-center py-16 text-gray-500">
                        <i class="pi pi-comments text-4xl block mb-3 text-gray-300"></i>
                        No follow-up activity yet. Search above to find an application and start a conversation.
                    </div>

                    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-5">
                        <!-- Application list -->
                        <div class="flex flex-col gap-3 lg:max-h-[65vh] lg:overflow-y-auto lg:pr-1">
                            <div v-for="app in applications" :key="app.uuid"
                                class="bg-white rounded-lg shadow-sm border p-4 cursor-pointer hover:shadow-md transition"
                                :class="selectedUuid === app.uuid ? 'border-black' : 'border-gray-100'"
                                @click="openThread(app.uuid)">
                                <div class="flex items-center justify-between">
                                    <span class="font-semibold text-gray-800">{{ app.token }}</span>
                                    <Badge v-if="app.unread_messages_count > 0" :value="app.unread_messages_count"
                                        severity="danger" />
                                </div>
                                <p class="text-sm text-gray-700 mt-1">{{ app.applicant_name || 'N/A' }}</p>
                                <p class="text-sm text-gray-500 capitalize">
                                    {{ app.country || 'N/A' }} — {{ app.visa_type }}
                                </p>
                                <div class="flex items-center gap-2 mt-2 flex-wrap">
                                    <Tag :value="app.status" class="capitalize" :severity="statusSeverity(app.status)" />
                                    <span v-if="app.next_check_date"
                                        class="text-xs bg-amber-50 text-amber-700 border border-amber-200 rounded px-2 py-0.5">
                                        <i class="pi pi-calendar-clock text-xs mr-1"></i>Check: {{ app.next_check_date }}
                                    </span>
                                </div>
                                <p v-if="app.latest_message" class="text-xs text-gray-400 mt-2 truncate">
                                    <i class="pi pi-comment text-xs mr-1"></i>
                                    {{ app.latest_message.message }} · {{ app.latest_message.created_at }}
                                </p>
                            </div>
                        </div>

                        <!-- Chat thread -->
                        <div class="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col h-[65vh]">
                            <template v-if="selectedUuid">
                                <div class="px-4 py-3 border-b border-gray-100 flex items-center justify-between flex-wrap gap-2">
                                    <div>
                                        <span class="font-semibold text-gray-800">
                                            {{ thread?.application?.token }}
                                        </span>
                                        <span class="text-sm text-gray-500 ml-2">
                                            {{ thread?.application?.applicant_name }}
                                        </span>
                                        <Link v-if="thread?.application?.uuid"
                                            :href="`/admin/application-management/${thread.application.uuid}`"
                                            class="text-xs text-blue-600 hover:underline ml-3">
                                            View application <i class="pi pi-external-link text-[10px]"></i>
                                        </Link>
                                    </div>
                                    <div class="flex items-center gap-2">
                                        <DatePicker v-model="nextCheckDate" showIcon showButtonBar :minDate="new Date()"
                                            placeholder="Next status check" dateFormat="yy-mm-dd" size="small"
                                            class="w-48" />
                                        <Button label="Schedule" size="small" severity="warn" outlined
                                            :loading="scheduling" @click="scheduleCheck" />
                                        <i v-if="threadLoading" class="pi pi-spin pi-spinner text-gray-400"></i>
                                    </div>
                                </div>

                                <div ref="messagesBox" class="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-gray-50/50">
                                    <div v-if="!threadLoading && messages.length === 0"
                                        class="text-center text-sm text-gray-400 my-auto">
                                        No messages yet. Send the applicant a message below.
                                    </div>
                                    <div v-for="msg in messages" :key="msg.id" class="flex"
                                        :class="msg.sender_side === 'team' ? 'justify-end' : 'justify-start'">
                                        <div class="max-w-[80%] rounded-lg px-3 py-2 text-sm shadow-sm"
                                            :class="msg.sender_side === 'team' ? 'bg-black text-white rounded-br-none' : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'">
                                            <p class="text-[11px] font-semibold mb-0.5"
                                                :class="msg.sender_side === 'team' ? 'text-gray-300' : 'text-gray-500'">
                                                {{ msg.sender_name }}
                                            </p>
                                            <p class="whitespace-pre-wrap break-words">{{ msg.message }}</p>
                                            <p class="text-[10px] mt-1 text-right text-gray-400">
                                                {{ msg.created_at }}
                                                <span v-if="msg.sender_side === 'team' && msg.read_at" title="Read by applicant">
                                                    · <i class="pi pi-check-circle text-[10px]"></i> Read
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div class="p-3 border-t border-gray-100 flex gap-2">
                                    <Textarea v-model="newMessage" rows="1" autoResize class="flex-1"
                                        placeholder="Type your reply…" @keydown.enter.exact.prevent="sendMessage" />
                                    <Button icon="pi pi-send" :loading="sending" @click="sendMessage"
                                        :disabled="!newMessage.trim()" />
                                </div>
                            </template>
                            <div v-else class="m-auto text-center text-gray-400 p-8">
                                <i class="pi pi-arrow-left text-2xl block mb-2 rotate-90 lg:rotate-0"></i>
                                Select an application to view the conversation and schedule status checks.
                            </div>
                        </div>
                    </div>
                </TabPanel>
            </TabPanels>
        </Tabs>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick, onBeforeUnmount } from 'vue';
import { Head, Link, usePage, router } from '@inertiajs/vue3';
import axios from 'axios';
import AppLayout from '@/Layouts/AppLayout.vue';
import { useToast } from 'primevue/usetoast';

defineOptions({
    layout: AppLayout,
});

const toast = useToast();
const page = usePage();

const notifications = computed(() => page.props.notifications as any);
const applications = computed(() => page.props.applications as any[]);
const selectedApp = computed(() => page.props.selectedApp as string | null);

const activeTab = ref<string>('alerts');
const searchQuery = ref((page.props.search as string) || '');
const selectedUuid = ref<string | null>(null);
const thread = ref<any>(null);
const messages = ref<any[]>([]);
const threadLoading = ref(false);
const sending = ref(false);
const scheduling = ref(false);
const newMessage = ref('');
const nextCheckDate = ref<Date | null>(null);
const messagesBox = ref<HTMLElement | null>(null);

const unreadCount = computed(() =>
    (notifications.value?.data || []).filter((n: any) => !n.read_at).length
);
const totalUnreadMessages = computed(() =>
    applications.value.reduce((sum, app) => sum + (app.unread_messages_count || 0), 0)
);

const statusSeverity = (status: string) => {
    switch (status) {
        case 'approved': return 'success';
        case 'rejected': return 'danger';
        case 'completed': return 'info';
        case 'processed': return 'info';
        default: return 'warn';
    }
};

const formatWhen = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
};

const doSearch = () => {
    router.get('/admin/notifications', { search: searchQuery.value }, { preserveState: false });
};

const scrollToBottom = async () => {
    await nextTick();
    if (messagesBox.value) {
        messagesBox.value.scrollTop = messagesBox.value.scrollHeight;
    }
};

const openThread = async (uuid: string) => {
    selectedUuid.value = uuid;
    threadLoading.value = true;
    messages.value = [];
    try {
        const { data } = await axios.get(`/admin/notifications/thread/${uuid}`, {
            headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' },
        });
        thread.value = data;
        messages.value = data.messages || [];
        nextCheckDate.value = data.application?.next_check_date ? new Date(data.application.next_check_date) : null;
        const app = applications.value.find(a => a.uuid === uuid);
        if (app) app.unread_messages_count = 0;
        scrollToBottom();
    } catch {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to load messages.', life: 3000, group: 'br' });
    } finally {
        threadLoading.value = false;
    }
};

const sendMessage = async () => {
    const body = newMessage.value.trim();
    if (!body || !selectedUuid.value || sending.value) return;
    sending.value = true;
    try {
        const { data } = await axios.post(`/admin/notifications/thread/${selectedUuid.value}`, { message: body }, {
            headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' },
        });
        messages.value = data.messages || [];
        newMessage.value = '';
        scrollToBottom();
    } catch {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to send message.', life: 3000, group: 'br' });
    } finally {
        sending.value = false;
    }
};

const scheduleCheck = async () => {
    if (!selectedUuid.value) return;
    scheduling.value = true;
    try {
        const dateValue = nextCheckDate.value
            ? `${nextCheckDate.value.getFullYear()}-${String(nextCheckDate.value.getMonth() + 1).padStart(2, '0')}-${String(nextCheckDate.value.getDate()).padStart(2, '0')}`
            : null;
        const { data } = await axios.post(`/admin/notifications/schedule-check/${selectedUuid.value}`,
            { next_check_date: dateValue },
            { headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' } });
        const app = applications.value.find(a => a.uuid === selectedUuid.value);
        if (app) app.next_check_date = data.next_check_date;
        if (thread.value?.application) thread.value.application.next_check_date = data.next_check_date;
        toast.add({
            severity: 'success', summary: 'Scheduled',
            detail: data.next_check_date
                ? `Next status check set for ${data.next_check_date}. Reminders go out 1 day before.`
                : 'Status check schedule cleared.',
            life: 3000, group: 'br',
        });
    } catch {
        toast.add({ severity: 'error', summary: 'Error', detail: 'Failed to schedule status check.', life: 3000, group: 'br' });
    } finally {
        scheduling.value = false;
    }
};

const openNotification = async (item: any) => {
    if (!item.read_at) {
        item.read_at = new Date().toISOString();
        try {
            await axios.post(`/admin/notifications/${item.id}/mark-read`, {}, {
                headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' },
            });
        } catch { /* ignore */ }
    }
    const uuid = item.data.application_uuid;
    if (uuid) {
        activeTab.value = 'messages';
        if (applications.value.some(a => a.uuid === uuid)) {
            openThread(uuid);
        } else {
            // Application not in the current list (e.g. no prior activity) — reload with it selected
            router.get('/admin/notifications', { app: uuid }, { preserveState: false });
        }
    }
};

const markAllRead = async () => {
    try {
        await axios.post('/admin/notifications/mark-all-read', {}, {
            headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' },
        });
        (notifications.value?.data || []).forEach((n: any) => { n.read_at = n.read_at || new Date().toISOString(); });
    } catch { /* ignore */ }
};

// Refresh the open thread periodically so customer replies appear live
let refreshTimer: ReturnType<typeof setInterval> | null = null;

const refreshThreadSilently = async (uuid: string) => {
    try {
        const { data } = await axios.get(`/admin/notifications/thread/${uuid}`, {
            headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' },
        });
        if (selectedUuid.value === uuid) {
            const shouldScroll = (data.messages || []).length !== messages.value.length;
            thread.value = data;
            messages.value = data.messages || [];
            if (shouldScroll) scrollToBottom();
        }
    } catch { /* ignore */ }
};

onMounted(() => {
    if (selectedApp.value) {
        activeTab.value = 'messages';
        openThread(selectedApp.value);
    }
    refreshTimer = setInterval(() => {
        if (selectedUuid.value && !sending.value && document.hasFocus()) {
            refreshThreadSilently(selectedUuid.value);
        }
    }, 30000);
});

onBeforeUnmount(() => {
    if (refreshTimer) clearInterval(refreshTimer);
});
</script>
