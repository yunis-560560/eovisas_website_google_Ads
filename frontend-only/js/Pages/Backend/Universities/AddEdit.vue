<template>

    <Head>
        <title>{{ university?.id ? 'Edit' : 'Create' }} University - {{ AppName }}</title>
    </Head>

    <div class="p-6 mx-auto">
        <!-- University Info -->
        <div class="bg-white rounded-2xl shadow p-6 space-y-6 ">
            <h2 class="text-2xl font-bold mb-4">
                {{ university?.id ? 'Edit' : 'Create' }} University
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div>
                    <label class="block text-sm font-medium text-gray-700">Country</label>
                    <Select v-model="form.country_id" class="w-full" :options="countries" option-label="label"
                        option-value="value" />
                    <span v-if="errors.country_id" class="text-red-500 text-sm">{{ errors.country_id }}</span>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700">State</label>
                    <InputText v-model="form.state" class="mt-1 w-full" />
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700">City</label>
                    <InputText v-model="form.city" class="mt-1 w-full" />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Name</label>
                    <InputText v-model="form.name" class="mt-1 w-full" />
                    <span v-if="errors.name" class="text-red-500 text-sm">{{ errors.name }}</span>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700">Website</label>
                    <InputText v-model="form.website" class="mt-1 w-full" />
                    <span v-if="errors.website" class="text-red-500 text-sm">{{ errors.website }}</span>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700">Email</label>
                    <InputText v-model="form.email" class="mt-1 w-full" />
                    <span v-if="errors.email" class="text-red-500 text-sm">{{ errors.email }}</span>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700">Contact Number</label>
                    <InputText v-model="form.contact_number" class="mt-1 w-full" />
                    <span v-if="errors.contact_number" class="text-red-500 text-sm">{{ errors.contact_number }}</span>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700">Ranking</label>
                    <InputText v-model="form.ranking" class="mt-1 w-full" />
                    <span v-if="errors.ranking" class="text-red-500 text-sm">{{ errors.ranking }}</span>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Type</label>
                    <InputText v-model="form.type" class="mt-1 w-full" />
                    <span v-if="errors.type" class="text-red-500 text-sm">{{ errors.type }}</span>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Living Expenses</label>
                    <InputText v-model="form.living_expenses" class="mt-1 w-full" />
                    <span v-if="errors.living_expenses" class="text-red-500 text-sm">{{ errors.living_expenses }}</span>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Part Time Jobs</label>
                    <InputText v-model="form.part_time_jobs" class="mt-1 w-full" />
                    <span v-if="errors.part_time_jobs" class="text-red-500 text-sm">{{ errors.part_time_jobs }}</span>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700">Logo</label>
                    <div class="flex flex-row items-center gap-4 ">
                        <FileUpload mode="basic" @select="(e) => onFileSelect(e, 'logo')" accept="image/*" customUpload
                            auto class="mt-1" />
                        <img v-if="logoPreview" :src="logoPreview" alt="Logo" class="mt-2 w-32 rounded-md" />
                    </div>
                </div>

                <div v-for="req in requirementTypes" :key="req.id" class="mb-4">
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                        {{ req.name }}
                    </label>
                    <InputText v-model="form.requirements[req.name]" class="w-full"
                        :placeholder="`Enter ${req.name}`" />
                </div>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700">Short Description</label>
                <Textarea v-model="form.short_description" rows="4" class="w-full" />
                <span v-if="errors.short_description" class="text-red-500 text-sm">{{ errors.short_description }}</span>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700">Long Description</label>
                <Editor v-model="form.long_description" editorStyle="height: 250px" />
                <span v-if="errors.long_description" class="text-red-500 text-sm">{{ errors.long_description }}</span>
            </div>
        </div>

        <!-- Courses Section -->
        <div class="bg-white rounded-2xl shadow p-6 mt-8 space-y-6">
            <div class="flex items-center mb-4">
                <h2 class="text-xl font-semibold text-gray-800">Courses</h2>
                <Button icon="pi pi-plus" label="Add Course" class="ml-auto p-button-secondary" @click="addCourse" />
            </div>

            <div v-if="form.courses.length === 0" class="text-gray-500 text-center py-8 border rounded-md">
                No courses added yet. Click "Add Course" to begin.
            </div>

            <div v-for="(course, index) in form.courses" :key="index"
                class="border border-gray-200 rounded-xl p-6 mb-6 bg-gray-50 relative shadow-sm">
                <div class="absolute top-4 right-4 ">
                    <Link v-if="course.uuid" :href="studentFormBuilder.url(course.uuid)">
                        <Button v-if="course.uuid" icon="pi pi-pencil" class="p-button-rounded p-button-info p-button-sm me-5"
                            v-tooltip="'Edit Course Form'" />
                    </Link>
                    <Badge v-if="course.new" value="New" severity="warning" class="me-2" />
                    <Badge v-else value="Saved" severity="success" class="me-2" />
                    <Button icon="pi pi-trash" class="p-button-rounded p-button-danger p-button-sm ms-5"
                        @click="removeCourse(index)" v-tooltip="'Remove Course'" />
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-7">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
                        <InputText v-model="course.name" class="w-full" placeholder="Course Name" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                        <InputText v-model="course.slug" class="w-full" placeholder="course-name" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                        <InputText v-model="course.duration" class="w-full" placeholder="e.g. 2 Years" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Degree Level</label>
                        <InputText v-model="course.degree_level" class="w-full" placeholder="e.g. Bachelor" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Application Fee</label>
                        <InputText v-model="course.application_fee" class="w-full" placeholder="e.g. 100 USD" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Tuition Fee</label>
                        <InputText v-model="course.tuition_fee" class="w-full" placeholder="e.g. 5000 USD/year" />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Mode</label>
                        <InputText v-model="course.mode" class="w-full" placeholder="e.g. Full-time" />
                        <label class="block text-sm font-medium text-gray-700 mb-1 mt-4">Two Step Form</label>
                        <InputSwitch v-model="course.two_step_form" value="1" checked="course.two_step_form"/>
                    </div>
                    <div>
                        <label>Thumbnail</label>
                        <div class="flex flex-row items-center gap-4">
                            <FileUpload mode="basic" @select="(e) => onFileSelect(e, 'thumbnail', index)" accept="image/*"
                                customUpload auto class="w-full"/>
                            <img v-if="course.thumbnail" :src="course.thumbnail" alt="Thumbnail"
                                class="mt-2 w-32 rounded-md" />
                        </div>
                    </div>
                    
                    <div class="md:col-span-2">
                        <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <Textarea v-model="course.description" rows="3" class="w-full"
                            placeholder="Course Description" />
                    </div>
                </div>
            </div>
        </div>

        <!-- Submit -->
        <div class="flex justify-end mt-8">
            <Button icon="pi pi-check" :label="university?.id ? 'Update University' : 'Create University'"
                class="p-button-success px-6 py-2 rounded-lg" @click="submitForm" :disabled="form.processing" />
        </div>
    </div>
    <ConfirmDialog />
</template>

<script setup lang="ts">
import { usePage, Head, useForm, router, Link } from '@inertiajs/vue3';
import AppLayout from '../../../Layouts/AppLayout.vue';
import { computed, ref } from 'vue';
import universityStoreUpdate from '../../../routes/admin/universities/storeorupdate';
import studentFormBuilder from '../../../routes/admin/student-form-builder';
import { useConfirm, useToast } from 'primevue';
const confirm = useConfirm();
const toast = useToast();

defineOptions({ layout: AppLayout });

const { props } = usePage<{ university?: any; countries: any[]; appName: string }>();
const AppName = computed(() => props.appName);

const logoPreview = ref<string | null>(null);

const university = computed(() => props.university || null);
const requirementTypes = computed<{ id: number; name: string }[]>(() =>
    Array.isArray(props.requirementTypes) ? props.requirementTypes : []
);
const form = useForm({
    name: university.value?.name || '',
    country_id: university.value?.country_id || '',
    city: university.value?.city || '',
    state: university.value?.state || '',
    website: university.value?.website || '',
    email: university.value?.email || '',
    contact_number: university.value?.contact_number || '',
    short_description: university.value?.short_description || '',
    long_description: university.value?.long_description || '',
    ranking: university.value?.ranking || '',
    logo: null as File | null,
    courses: university.value?.courses || [],
    type: university.value?.type || '',
    living_expenses: university.value?.living_expenses || '',
    part_time_jobs: university.value?.part_time_jobs || '',
    requirements: university.value?.additional_data?.requirements || {} as Record<string, string>,
});

if (university.value?.logo) {
    logoPreview.value = university.value.logo;
}
const countries = computed(() =>
    props.countries.map((c) => ({ label: c.name, value: c.id }))
);

function onFileSelect(event: { files: File[] }, type: 'logo' | 'thumbnail', index?: number) {
    const file = event.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e: any) => {
            if (type === 'logo') {
                logoPreview.value = e.target.result;
                form.logo = file;
            } else if (type === 'thumbnail' && index !== undefined) {
                form.courses[index].thumbnail = e.target.result;
                form.courses[index].thumbnailFile = file;
            }
        };
        reader.readAsDataURL(file);
    }
}


const addCourse = () => {
    form.courses.push({
        name: '',
        thumbnail: '',
        degree_level: '',
        duration: '',
        mode: '',
        description: '',
        new: true,
    });
};

const removeCourse = (index: number) => {
    confirm.require({
        message: 'Are you sure you want to remove this course?',
        header: 'Confirm Course Removal',
        accept: () => {
            form.courses.splice(index, 1);
        },
        reject: () => {
            toast.add({
                severity: 'info',
                summary: 'Action Cancelled',
                detail: 'Course removal cancelled.',
                group: 'br'
            });
        },
    });
};

const errors = computed(() => form.errors);

const submitForm = () => {
    const url = university.value
        ? universityStoreUpdate.url(university.value.uuid)
        : universityStoreUpdate.url();
    form.post(url, {
        forceFormData: true,
        onSuccess: () => {
            router.visit('/admin/universities');
        },
    });
};
</script>
