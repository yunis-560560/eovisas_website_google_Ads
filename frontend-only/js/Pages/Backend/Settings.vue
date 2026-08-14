<template>

    <Head>
        <title>
            Settings - {{ AppName }}
        </title>
    </Head>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <!-- Site Settings -->
        <div class="bg-white shadow-md rounded-2xl p-6 w-full">
            <h2 class="text-xl font-semibold mb-4">Site Settings</h2>
            <form @submit.prevent="submitSite" class="grid grid-cols-1 gap-4" enctype="multipart/form-data">
                <div>
                    <label class="text-sm font-semibold mb-1 block">Site Name</label>
                    <InputText v-model="siteForm.site_name" type="text" placeholder="Site Name" class="w-full" />
                    <span class="text-red-500" v-if="siteErrors.site_name">{{ siteErrors.site_name }}</span>
                </div>
                <div>
                    <label class="text-sm font-semibold mb-1 block">Contact Numbers</label>
                    <InputText v-model="siteForm.contact_numbers" type="text"
                        placeholder="Contact Numbers (comma separated)" class="w-full" />
                    <span class="text-red-500" v-if="siteErrors.contact_numbers">{{ siteErrors.contact_numbers }}</span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-6">
                    <!-- Header Logo -->
                    <div>
                        <label class="text-sm font-semibold block mb-2">Header Logo</label>
                        <div class="flex flex-col items-start gap-3">
                            <div
                                class="border border-gray-200 rounded-lg bg-gray-50 flex items-center justify-center h-24 w-36 shadow-sm overflow-hidden">
                                <img v-if="header_logo_preview" :src="header_logo_preview" alt="Header Logo Preview"
                                    class="object-contain max-h-full max-w-full p-1" />
                                <img v-else-if="siteForm.header_logo && typeof siteForm.header_logo === 'string'"
                                    :src="siteForm.header_logo" alt="Header Logo"
                                    class="object-contain max-h-full max-w-full p-1" />
                                <span v-else class="text-gray-400 text-xs">No Image</span>
                            </div>
                            <div class="w-full">
                                <input type="file" @change="imagepreview($event, 'Header')" accept="image/*"
                                    class="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg p-2 cursor-pointer bg-white hover:border-gray-400 focus:border-blue-500 focus:outline-none" />
                                <span class="text-red-500 text-xs" v-if="siteErrors.header_logo">{{
                                    siteErrors.header_logo }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Footer Logo -->
                    <div>
                        <label class="text-sm font-semibold block mb-2">Footer Logo</label>
                        <div class="flex flex-col items-start gap-3">
                            <div
                                class="border border-gray-200 rounded-lg bg-gray-50 flex items-center justify-center h-24 w-36 shadow-sm overflow-hidden">
                                <img v-if="footer_logo_preview" :src="footer_logo_preview" alt="Footer Logo Preview"
                                    class="object-contain max-h-full max-w-full p-1" />
                                <img v-else-if="siteForm.footer_logo && typeof siteForm.footer_logo === 'string'"
                                    :src="siteForm.footer_logo" alt="Footer Logo"
                                    class="object-contain max-h-full max-w-full p-1" />
                                <span v-else class="text-gray-400 text-xs">No Image</span>
                            </div>
                            <div class="w-full">
                                <input type="file" @change="imagepreview($event, 'Footer')" accept="image/*"
                                    class="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg p-2 cursor-pointer bg-white hover:border-gray-400 focus:border-blue-500 focus:outline-none" />
                                <span class="text-red-500 text-xs" v-if="siteErrors.footer_logo">{{
                                    siteErrors.footer_logo }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <label class="text-sm font-semibold mb-1 block">Contact Emails</label>
                    <InputText v-model="siteForm.contact_emails" type="text"
                        placeholder="Contact Emails (comma separated)" class="w-full" />
                    <span class="text-red-500" v-if="siteErrors.contact_emails">{{ siteErrors.contact_emails }}</span>
                </div>
                <div>
                    <label class="text-sm font-semibold mb-1 block">Google Map Link</label>
                    <InputText v-model="siteForm.google_map_link" type="text" placeholder="Google Map Link"
                        class="w-full" />
                    <span class="text-red-500" v-if="siteErrors.google_map_link">{{ siteErrors.google_map_link }}</span>
                </div>
                <div>
                    <label class="text-sm font-semibold mb-1 block">Address</label>
                    <InputText v-model="siteForm.address" type="text" placeholder="Address" class="w-full" />
                    <span class="text-red-500" v-if="siteErrors.address">{{ siteErrors.address }}</span>
                </div>
                <div class="text-right mt-4">
                    <Button type="submit" label="Save Site Settings" severity="contrast" :loading="siteForm.processing"
                        class="p-button-primary" />
                </div>
            </form>
        </div>
        <!-- SMTP Settings -->
        <div class="bg-white shadow-md rounded-2xl p-6 w-full">
            <h2 class="text-xl font-semibold mb-4">SMTP Settings</h2>
            <form @submit.prevent="submit" class="grid grid-cols-1 gap-4">

                <!-- Mail Driver -->
                <div>
                    <label class="text-sm font-semibold mb-1 block">Mail Driver</label>
                    <Select v-model="form.mail_driver" :options="mailDrivers" optionLabel="label" optionValue="value"
                        class="w-full" />
                    <span class="text-red-500" v-if="errors.mail_driver">{{ errors.mail_driver }}</span>
                </div>

                <!-- Resend Fields -->
                <template v-if="form.mail_driver === 'resend'">
                    <div>
                        <label class="text-sm font-semibold mb-1 block">Resend API Key</label>
                        <InputText v-model="form.resend_api_key" type="text" placeholder="RESEND_API_KEY"
                            class="w-full" />
                        <span class="text-red-500" v-if="errors.resend_api_key">{{ errors.resend_api_key }}</span>
                    </div>
                </template>

                <!-- SMTP Fields -->
                <template v-if="form.mail_driver === 'smtp'">
                    <div>
                        <label class="text-sm font-semibold mb-1 block">Mail Host</label>
                        <InputText v-model="form.mail_host" type="text" placeholder="smtp.example.com" class="w-full" />
                        <span class="text-red-500" v-if="errors.mail_host">{{ errors.mail_host }}</span>
                    </div>
                    <div>
                        <label class="text-sm font-semibold mb-1 block">Mail Port</label>
                        <InputText v-model="form.mail_portString" placeholder="587" class="w-full" />
                        <span class="text-red-500" v-if="errors.mail_port">{{ errors.mail_port }}</span>
                    </div>
                    <div>
                        <label class="text-sm font-semibold mb-1 block">Mail Username</label>
                        <InputText v-model="form.mail_username" type="text" placeholder="user@example.com"
                            class="w-full" />
                        <span class="text-red-500" v-if="errors.mail_username">{{ errors.mail_username }}</span>
                    </div>
                    <div>
                        <label class="text-sm font-semibold mb-1 block">Mail Password</label>
                        <Password v-model="form.mail_password" toggleMask class="w-full" placeholder="••••••••" />
                        <span class="text-red-500" v-if="errors.mail_password">{{ errors.mail_password }}</span>
                    </div>
                    <div>
                        <label class="text-sm font-semibold mb-1 block">Mail Encryption</label>
                        <Dropdown v-model="form.mail_encryption" :options="mailEncryptions" optionLabel="label"
                            optionValue="value" class="w-full" />
                        <span class="text-red-500" v-if="errors.mail_encryption">{{ errors.mail_encryption }}</span>
                    </div>
                </template>

                <!-- Mailgun Fields -->
                <template v-if="form.mail_driver === 'mailgun'">
                    <div>
                        <label class="text-sm font-semibold mb-1 block">Mailgun Domain</label>
                        <InputText v-model="form.mailgun_domain" type="text" placeholder="example.com" class="w-full" />
                        <span class="text-red-500" v-if="errors.mailgun_domain">{{ errors.mailgun_domain }}</span>
                    </div>
                    <div>
                        <label class="text-sm font-semibold mb-1 block">Mailgun Secret</label>
                        <InputText v-model="form.mailgun_secret" type="text" placeholder="MAILGUN_SECRET"
                            class="w-full" />
                        <span class="text-red-500" v-if="errors.mailgun_secret">{{ errors.mailgun_secret }}</span>
                    </div>
                </template>

                <!-- SES Fields -->
                <template v-if="form.mail_driver === 'ses'">
                    <div>
                        <label class="text-sm font-semibold mb-1 block">AWS Access Key</label>
                        <InputText v-model="form.aws_access_key_id" type="text" placeholder="AWS_ACCESS_KEY_ID"
                            class="w-full" />
                        <span class="text-red-500" v-if="errors.aws_access_key_id">{{ errors.aws_access_key_id }}</span>
                    </div>
                    <div>
                        <label class="text-sm font-semibold mb-1 block">AWS Secret Key</label>
                        <InputText v-model="form.aws_secret_access_key" type="text" placeholder="AWS_SECRET_ACCESS_KEY"
                            class="w-full" />
                        <span class="text-red-500" v-if="errors.aws_secret_access_key">{{ errors.aws_secret_access_key
                        }}</span>
                    </div>
                    <div>
                        <label class="text-sm font-semibold mb-1 block">AWS Region</label>
                        <InputText v-model="form.aws_default_region" type="text" placeholder="ap-south-1"
                            class="w-full" />
                        <span class="text-red-500" v-if="errors.aws_default_region">{{ errors.aws_default_region
                        }}</span>
                    </div>
                </template>

                <!-- Common Fields -->
                <div>
                    <label class="text-sm font-semibold mb-1 block">Sender Name</label>
                    <InputText v-model="form.sender_name" type="text" placeholder="Your App Name" class="w-full" />
                    <span class="text-red-500" v-if="errors.sender_name">{{ errors.sender_name }}</span>
                </div>
                <div>
                    <label class="text-sm font-semibold mb-1 block">Sender Email</label>
                    <InputText v-model="form.sender_email" type="email" placeholder="no-reply@example.com"
                        class="w-full" />
                    <span class="text-red-500" v-if="errors.sender_email">{{ errors.sender_email }}</span>
                </div>

                <p class="text-sm text-blue-500">
                    Note: Please contact your developer if you are not sure about these settings.
                </p>
                <div class="text-right mt-4">
                    <Button type="submit" label="Save Settings" severity="contrast" :loading="form.processing"
                        class="p-button-primary" />
                </div>

                <!-- Alert About Documentation -->
                <div class="mt-4 p-4 border border-dashed rounded-md">
                    <h4 class="font-semibold">Documentation</h4>
                    <p class="text-sm">For more information on configuring SMTP settings, please read the below
                        documentation.</p>
                    <p class="text-sm"><a href="https://laravel.com/docs/12.x/mail#configuration" target="_blank"
                            class="text-blue-600 hover:underline">Laravel Mail Configuration</a></p>
                    <p class="text-sm"><a href="https://resend.com/docs/send-with-laravel" target="_blank"
                            class="text-blue-600 hover:underline">Resend Documentation</a></p>
                    <p class="text-sm"><a href="https://laravel.com/docs/12.x/mail#mailgun-driver" target="_blank"
                            class="text-blue-600 hover:underline">Mailgun Configuration</a></p>
                    <p class="text-sm"><a href="https://laravel.com/docs/12.x/mail#ses-driver" target="_blank"
                            class="text-blue-600 hover:underline">Amazon SES Configuration</a></p>
                    <p class="text-sm"><a href="https://laravel.com/docs/12.x/mail#sendmail-driver" target="_blank"
                            class="text-blue-600 hover:underline">Sendmail Configuration</a></p>

                </div>
            </form>
        </div>
    </div>
</template>

<script setup lang="ts">
import AppLayout from '@/Layouts/AppLayout.vue';
import { Head, usePage } from '@inertiajs/vue3';
import { computed, ref } from 'vue';
import { useForm } from '@inertiajs/vue3';
import settings from '../../routes/admin/settings';
import globalSettings from '../../routes/admin/global-settings';


interface SmtpForm {
    mail_driver: string;
    mail_host: string;
    mail_port: string | number;
    mail_username: string;
    mail_password: string;
    mail_encryption: string;
    sender_name: string;
    sender_email: string;
    resend_api_key?: string;
    mailgun_domain?: string;
    mailgun_secret?: string;
    aws_access_key_id?: string;
    aws_secret_access_key?: string;
    aws_default_region?: string;
    [key: string]: string | number | undefined;
}
interface SiteForm {
    siteName: string;
    headerLogo: string | File;
    footerLogo: string | File;
    contactNumbers: string;
    contactEmails: string;
    googleMapLink: string;
    address: string;
}
interface PageProps {
    appName: string;
    smtpSettings?: Partial<SmtpForm> | null;
    siteSettings?: Partial<SiteForm> | null;
    [key: string]: unknown;
}

const mailDrivers = [
    { label: 'Resend', value: 'resend' },
    { label: 'SMTP', value: 'smtp' },
    { label: 'Sendmail', value: 'sendmail' },
    { label: 'Mailgun', value: 'mailgun' },
    { label: 'SES', value: 'ses' },
];

const mailEncryptions = [
    { label: 'TLS', value: 'tls' },
    { label: 'SSL', value: 'ssl' },
];

const { props } = usePage<PageProps>();

const AppName = computed(() => props.appName);

const smtpSettings = computed(() => props.smtpSettings ?? null);
const siteSettings = computed(() => props.siteSettings ?? null);

console.log('Site Settings:', siteSettings.value);
defineOptions({
    layout: AppLayout,
})
const header_logo_preview = ref<string | null>(null);
const footer_logo_preview = ref<string | null>(null);

const imagepreview = (e: Event, type: 'Header' | 'Footer') => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            if (type === 'Header') {
                header_logo_preview.value = e.target?.result as string;
                siteForm.header_logo = file;
            } else {
                footer_logo_preview.value = e.target?.result as string;
                siteForm.footer_logo = file;
            }
        };
        reader.readAsDataURL(file);
    }
};

const form = useForm({
    mail_driver: smtpSettings.value?.mail_driver || 'resend',

    // Resend
    resend_api_key: smtpSettings.value?.resend_api_key || '',

    // SMTP
    mail_host: smtpSettings.value?.mail_host || '',
    mail_port: smtpSettings.value?.mail_port || 587,
    mail_portString: String(smtpSettings.value?.mail_port ?? 587),
    mail_username: smtpSettings.value?.mail_username || '',
    mail_password: smtpSettings.value?.mail_password || '',
    mail_encryption: smtpSettings.value?.mail_encryption || 'tls',

    // Mailgun
    mailgun_domain: smtpSettings.value?.mailgun_domain || '',
    mailgun_secret: smtpSettings.value?.mailgun_secret || '',

    // SES
    aws_access_key_id: smtpSettings.value?.aws_access_key_id || '',
    aws_secret_access_key: smtpSettings.value?.aws_secret_access_key || '',
    aws_default_region: smtpSettings.value?.aws_default_region || 'ap-south-1',

    // Common
    sender_name: smtpSettings.value?.sender_name || '',
    sender_email: smtpSettings.value?.sender_email || '',
});


const siteForm = useForm({
    site_name: siteSettings.value?.siteName || '',
    header_logo: siteSettings.value?.headerLogo || '',
    footer_logo: siteSettings.value?.footerLogo || '',
    contact_numbers: siteSettings.value?.contactNumbers || '',
    contact_emails: siteSettings.value?.contactEmails || '',
    google_map_link: siteSettings.value?.googleMapLink || '',
    address: siteSettings.value?.address || '',
});
const errors = computed(() => form.errors);
const siteErrors = computed(() => siteForm.errors);
function submit() {
    form.mail_port = Number(form.mail_portString);
    form.post(settings.save.url(), {
        preserveScroll: true,
        onSuccess: () => { },
    });
}
const submitSite = () => {
    siteForm.post(globalSettings.url(), {
        preserveScroll: true,
        onSuccess: () => {
            siteForm.reset();
            header_logo_preview.value = null;
            footer_logo_preview.value = null;
        },
    });
};
</script>
