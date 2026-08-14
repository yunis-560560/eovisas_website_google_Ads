<template>

    <Head>
        <title>All Countries - {{ AppName }}</title>
    </Head>
    <div class="container mx-auto">
        <div class="flex">
            <h1 class="text-2xl font-bold mb-4">All Countries</h1>
            <div class="ms-auto" v-if="canCreate">
                <Button label="Create Country" @click="visible = true" />
            </div>
            <Dialog v-model:visible="visible" maximizable modal header="Header" :style="{ width: '50rem' }"
                :breakpoints="{ '1199px': '75vw', '575px': '90vw' }">
                <template #header>
                    <span class="text-2xl font-bold">Add Country</span>
                </template>
                <form @submit.prevent="submit" class="p-4" enctype="multipart/form-data">
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="flex flex-col col-span-full">
                            <label for="name" class="text-sm font-semibold">Name</label>
                            <input type="text" name="name" id="name" class="border border-gray-300 rounded p-2 w-full"
                                v-model="form.name" />
                            <span class="text-red-500" v-if="errors.name">{{ errors.name }}</span>
                        </div>

                        <div class="flex flex-col">
                            <label for="seo_title" class="text-sm font-semibold">SEO Title</label>
                            <input type="text" name="seo_title" id="seo_title"
                                class="border border-gray-300 rounded p-2" v-model="form.seo_title" />
                            <span class="text-red-500" v-if="errors.seo_title">{{ errors.seo_title }}</span>
                        </div>

                        <div class="flex flex-col">
                            <label for="visa_fee" class="text-sm font-semibold">Visa Fee</label>
                            <input type="number" name="visa_fee" id="visa_fee"
                                class="border border-gray-300 rounded p-2" v-model="form.visa_fee" />
                            <span class="text-red-500" v-if="errors.visa_fee">{{ errors.visa_fee }}</span>
                        </div>
                        <div class="flex flex-col">
                            <label for="service_fee" class="text-sm font-semibold">Service Fee</label>
                            <input type="number" name="service_fee" id="service_fee"
                                class="border border-gray-300 rounded p-2" v-model="form.service_fee" />
                            <span class="text-red-500" v-if="errors.service_fee">{{ errors.service_fee }}</span>
                        </div>
                        <div class="flex flex-col">
                            <label for="processing_time" class="text-sm font-semibold">Processing Time</label>
                            <input type="text" name="processing_time" id="processing_time"
                                class="border border-gray-300 rounded p-2" v-model="form.processing_time" />
                            <span class="text-red-500" v-if="errors.processing_time">{{ errors.processing_time }}</span>
                        </div>

                        <div class="flex flex-col">
                            <label for="approval_time" class="text-sm font-semibold">Approval Rating</label>
                            <input type="number" name="approval_time" id="approval_time" step="1" min="0" max="100"
                                class="border border-gray-300 rounded p-2" v-model="form.approval_time" />
                            <span class="text-red-500" v-if="errors.approval_time">{{ errors.approval_time }}</span>
                        </div>

                        <div class="flex flex-col">
                            <label for="rating" class="text-sm font-semibold">Rating</label>
                            <input type="number" name="rating" id="rating" class="border border-gray-300 rounded p-2"
                                step="0.1" min="0" max="5" v-model="form.rating" />
                            <span class="text-red-500" v-if="errors.rating">{{ errors.rating }}</span>
                        </div>
                        <div class="flex flex-col col-span-full">
                            <label for="currency" class="text-sm font-semibold">Currency</label>
                            <select name="currency" id="currency" class="border border-gray-300 rounded p-2"
                                v-model="form.currency">
                                <option value="USD">USD</option>
                                <option selected value="INR">INR</option>
                            </select>
                            <span class="text-red-500" v-if="errors.currency">{{ errors.currency }}</span>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 mt-10 gap-8">
                        <!-- Thumbnail Upload -->
                        <div class="flex flex-col items-center gap-4">
                            <label class="text-sm font-semibold">Thumbnail</label>
                            <FileUpload mode="basic" @select="(e) => onFileSelect(e, 'thumbnail')" accept="image/*"
                                customUpload auto severity="secondary" class="p-button-outlined" />
                            <span class="text-red-500" v-if="errors.thumbnail_image">{{ errors.thumbnail_image }}</span>
                            <img v-if="thumbnailSrc" :src="thumbnailSrc" alt="Thumbnail"
                                class="shadow-md rounded-xl w-full sm:w-64" />
                        </div>

                        <!-- Image Upload -->
                        <div class="flex flex-col items-center gap-4">
                            <label class="text-sm font-semibold">Image</label>
                            <FileUpload mode="basic" @select="(e) => onFileSelect(e, 'image')" accept="image/*"
                                customUpload auto severity="secondary" class="p-button-outlined" />
                            <span class="text-red-500" v-if="errors.image_image">{{ errors.image_image }}</span>
                            <img v-if="imageSrc" :src="imageSrc" alt="Image"
                                class="shadow-md rounded-xl w-full sm:w-64" />
                        </div>
                    </div>

                    <div class="mt-6 text-center">
                        <Button type="submit" label="Create Country" class="p-button-primary" icon="pi pi-check"
                            :disabled="form.processing" iconPos="right" />
                    </div>
                </form>

            </Dialog>

            <Dialog v-model:visible="builderDialog" maximizable modal header="Form Builder" :style="{ width: '50rem' }"
                :breakpoints="{ '1199px': '75vw', '575px': '90vw' }">
                <template #header>
                    <span class="text-2xl font-bold">Form Builder</span>
                </template>
                <div class="p-4">
                    <!-- Select Visa Type then submit the form -->
                    <form @submit.prevent="submitBuilder" class="space-y-4">
                        <h4>
                            Already Created from For Visa Type
                        </h4>
                        <ul class="list-disc pl-5 mb-4">
                            <template v-if="builder.alreadyVisa.length === 0">
                                <li>
                                    <span class="text-gray-500">No Visa Types Created Yet</span>
                                </li>
                            </template>
                            <template v-else>
                                <li v-for="(visa, index) in builder.alreadyVisa || []" :key="index">
                                    <span class="text-sm text-gray-700 capitalize">
                                        {{ visa?.visa_type || 'Unknown Visa Type' }}
                                    </span>
                                </li>
                            </template>
                        </ul>
                        <div class="flex flex-col mb-4">
                            <label for="visa_types" class="text-sm font-semibold">Select Visa Type</label>
                            <Select v-model="builder.visa_type" :options="visaTypes" optionLabel="name" optionValue="id"
                                placeholder="Select Visa Type" class="w-full"
                                :class="{ 'p-invalid': builderError.visa_type }" />
                            <span class="text-red-500" v-if="builderError.visa_type">{{ builderError.visa_type }}</span>
                        </div>
                        <Button type="submit" label="Submit" class="p-button-primary" />
                    </form>
                    <p class="mt-4 text-gray-600">Select a visa type to proceed with the form builder.</p>
                </div>
            </Dialog>
        </div>
        <DataTable :value="countries" :paginator="true" class="mt-5" :rows="10" :rows-per-page-options="[10, 25, 50]"
            :filters="filters" filter-display="menu" responsive-layout="scroll">
            <template #header>
                <div class="flex justify-between">
                    <Button type="button" icon="pi pi-filter-slash" label="Clear" variant="outlined"
                        @click="clearFilter()" />
                    <IconField>
                        <InputIcon>
                            <i class="pi pi-search" />
                        </InputIcon>
                        <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
                    </IconField>
                </div>
            </template>
            <Column field="id" header="ID" sortable />
            <Column field="name" header="Name" sortable />
            <Column field="visa_fee" header="Visa Fee" sortable />
            <Column field="service_fee" header="Service Fee" sortable />
            <Column field="processing_time" header="Processing Time" sortable />
            <Column field="rating" header="Rating" sortable />
            <Column header="Actions" v-if="canEdit">
                <template #body="slotProps">
                    <Link :href="countryEdit.url({ id: slotProps.data.id })">
                    <Button icon="pi pi-pencil" />
                    </Link>
                    <Button v-if="formBuilder" class="ml-2" icon="pi pi-address-book"
                        @click="openBuilder(slotProps.data)" />
                    <Button v-if="formBuilder" class="ml-2" icon="pi pi-clone"
                        @click="showCloneDialog(slotProps.data)" />
                    <Link :href="countryShow.url({ slug: slotProps.data.slug })" target="_blank">
                    <Button icon="pi pi-eye" class="ml-2" />
                    </Link>
                </template>
            </Column>
        </DataTable>
        <Dialog v-model:visible="cloneCountryDialog" maximizable modal header="Clone Country"
            :style="{ width: '50rem' }" :breakpoints="{ '1199px': '75vw', '575px': '90vw' }">
            <template #header>
                <span class="text-2xl font-bold">Clone Country</span>
            </template>
            <div class="mb-4">
                <label for="newName" class="block text-sm font-semibold">New Country Name</label>
                <InputText id="newName" v-model="cloneForm.newName" class="w-full"
                    placeholder="Enter new country name" />
            </div>
            <div class="mb-4">
                <label for="visaTypes" class="block text-sm font-semibold">Visa Types
                    (Country From Which You want to copy)
                </label>
                <MultiSelect id="visaTypes" v-model="cloneForm.visaTypes" :options="clonedVisaTypes" optionLabel="name"
                    optionValue="id" class="w-full" />
            </div>
            <div class="mt-4 text-center">
                <Button label="Clone" class="p-button-success" @click="submitCloneRequest" icon="pi pi-check" />
                <Button label="Cancel" class="p-button-secondary ml-2" @click="cloneCountryDialog = false" />
            </div>
        </Dialog>
        <ConfirmDialog />
    </div>
</template>
<script setup lang="ts">
import AppLayout from '@/Layouts/AppLayout.vue';
import { Head, useForm, usePage, Link, router } from '@inertiajs/vue3';
import countryStore from '../../../routes/admin/country-store'
import countryEdit from '../../../routes/admin/country-edit'
import countryClone from '../../../routes/admin/country-edit-clone'
import countryShow from '../../../routes/country';
import builderRedirect from '../../../routes/admin/form-builder/redirect'
import { ref } from 'vue';
import { computed } from 'vue';
import { useConfirm } from 'primevue';
const { props } = usePage();
const AppName = computed(() => props.appName);
const cloneCountryDialog = ref(false);
const showCloneDialog = (country: any) => {
    cloneCountryDialog.value = true;
    cloneForm.countryId = country.id;
    cloneForm.newName = 'New ' + country.name;
    if (country.visa_types_from) {
        country.visa_types_from.forEach((visaTypeId: string) => {
            const visaType = visaTypes.value.find((type) => type.id === visaTypeId);
            if (visaType) {
                clonedVisaTypes.push(visaType);
            }
        });
    } else {
        clonedVisaTypes.length = 0; // Clear the array if no visa types are found
    }
};
const clonedVisaTypes: any[] = [];
const confirm = useConfirm();
const cloneForm = useForm({
    countryId: '',
    visaTypes: [] as string[],
    newName: ''
});

const submitCloneRequest = () => {
    confirm.require({
        message: 'Are you sure you want to clone this country?',
        accept: () => {
            cloneForm.post(
                countryClone.url(), {
                onSuccess: () => {
                    cloneCountryDialog.value = false;
                    cloneForm.reset();
                    router.reload({ only: ['countries'] });
                },
            }
            );
        },
    });
}
defineOptions({
    layout: AppLayout,
})

interface VisaType {
    id: string;
    name: string;
}
const allVisaTypes = [
    { id: 'tourist', name: 'Tourist Visa' },
    { id: 'business', name: 'Business Visa' },
    { id: 'student', name: 'Student Visa' },
];

const visaTypes = ref<VisaType[]>([...allVisaTypes]);


const countries = computed(() => usePage().props.countries as any[]);
const visible = ref(false);
const builderDialog = ref(false);
const thumbnailSrc = ref<string | null>(null);
const imageSrc = ref<string | null>(null);
type VisaForm = { visa_type?: string };
const builder = useForm({
    visa_type: 'student',
    country_id: null as number | null,
    alreadyVisa: [] as VisaForm[],
});

const getEVisaTypes = (visaTypesData: string | Record<string, string> | undefined): string[] => {
    const data = typeof visaTypesData === 'string'
        ? JSON.parse(visaTypesData)
        : visaTypesData || {};
    return Object.entries(data)
        .filter(([_, value]) => value === 'evisas')
        .map(([type]) => type);
};

const openBuilder = (country: any) => {
    builder.country_id = country.id;
    builder.alreadyVisa = country.forms || [];
    builderDialog.value = true;
    const evisaTypes = getEVisaTypes(country?.visa_types_data);
    visaTypes.value = allVisaTypes.filter(type => evisaTypes.includes(type.id));
};


const builderError = computed(() => {
    return builder.errors;
});

const submitBuilder = () => {
    builder.post(
        builderRedirect.url()
    );
}
function onFileSelect(event: { files: File[] }, type: 'thumbnail' | 'image') {
    const file = event.files[0];
    const reader = new FileReader();

    reader.onload = (e: ProgressEvent<FileReader>) => {
        if (e.target?.result) {
            if (type === 'thumbnail') {
                thumbnailSrc.value = e.target.result as string;
                form.thumbnail_image = file;
            } else if (type === 'image') {
                imageSrc.value = e.target.result as string;
                form.image_image = file;
            }
        }
    };

    if (file) {
        reader.readAsDataURL(file);
    }
}

const form = useForm({
    name: '',
    seo_title: '',
    visa_fee: '',
    service_fee: '',
    approval_time: '',
    processing_time: '',
    rating: '',
    currency: 'INR',
    thumbnail_image: null as File | null,
    image_image: null as File | null,
});
const submit = () => {
    const result = form.post(
        countryStore.url(), {
        onSuccess: () => {
            visible.value = false;
            thumbnailSrc.value = null;
            imageSrc.value = null;
            form.reset();
            router.reload({ only: ['countries'] });
        },
    }
    );
};
const errors = computed(() => {
    return form.errors;
});
const canCreate = computed(() => props.canCreate as boolean);
const canEdit = computed(() => props.canEdit as boolean);
const formBuilder = computed(() => usePage().props.canUseFromBuilder as boolean);

// Add filters object for DataTable filtering
import { reactive } from 'vue';
const filters = reactive({
    global: { value: '', matchMode: 'contains' }
});

// Add clearFilter method to reset filters
function clearFilter() {
    filters.global.value = '';
}
</script>
