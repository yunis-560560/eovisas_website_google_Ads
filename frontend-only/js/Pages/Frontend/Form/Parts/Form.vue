<template>
    <div class="flex flex-col md:flex-row gap-8 md:gap-12 w-full">
        <!-- Left: Form Inputs -->
        <div class="flex-1 bg-white p-6 md:p-10">
            <div class="mb-8" v-if="!application.user_id">
                <h2 class="text-2xl font-bold mb-2">Personal Information</h2>
                <p class="text-gray-500 text-sm">Fill in your details to apply for your student visa.</p>
            </div>
            <div v-if="!application.user_id" class="mb-8">
                <div class="grid grid-cols-1 gap-6">
                    <div>
                        <label class="block font-medium mb-1" for="applicant_name">
                            Applicant name <span class="text-red-500">*</span>
                        </label>
                        <InputText id="applicant_name" name="applicant_name" placeholder="Enter Full Name"
                            v-model="formValues['applicant_name']" class="w-full" />
                        <p v-if="errors['applicant_name']" class="text-xs text-red-600 mt-1">{{ errors['applicant_name']
                            }}</p>
                    </div>
                    <div>
                        <label class="block font-medium mb-1" for="applicant_email">
                            Email <span class="text-red-500">*</span>
                        </label>
                        <InputText id="applicant_email" name="applicant_email" type="email"
                            placeholder="Enter your Email" v-model="formValues['applicant_email']" class="w-full" />
                        <p v-if="errors['applicant_email']" class="text-xs text-red-600 mt-1">{{
                            errors['applicant_email'] }}</p>
                    </div>
                    <div>
                        <label class="block font-medium mb-1" for="applicant_phone">
                            Phone <span class="text-red-500">*</span>
                        </label>
                        <InputText id="applicant_phone" name="applicant_phone" type="tel"
                            placeholder="Enter Phone Number" v-model="formValues['applicant_phone']" class="w-full" />
                        <p v-if="errors['applicant_phone']" class="text-xs text-red-600 mt-1">{{
                            errors['applicant_phone'] }}</p>
                    </div>
                </div>
            </div>

            <div v-for="(section, sectionIndex) in formData" :key="sectionIndex" class="mb-8">
                <h3 v-if="section.heading && section.heading !== 'above'" class="text-xl font-semibold mb-4">{{
                    section.heading }}</h3>
                <div :class="`grid gap-6 md:grid-cols-${section.layout}`">
                    <div v-for="(column, columnIndex) in section.columns" :key="columnIndex"
                        :class="`md:col-span-${getColSpan(section.layout, section.columns.length)}`">
                        <div 
                            v-for="(field, fieldIndex) in column.fields" 
                            :key="fieldIndex" 
                            v-show="shouldShowField(field)"
                            class="mb-4"
                        >
                            <label class="block font-medium mb-1"
                                :for="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex)">
                                {{ field.label }}
                                <span v-if="field.required" class="text-red-500">*</span>
                            </label>
                            <!-- Input types (reuse your logic) -->
                            <div
                                v-if="['text', 'email', 'phone', 'firstName', 'lastName', 'passportNumber'].includes(field.type)">
                                <InputText :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex)"
                                    :name="getFieldKey(field.label)" :type="field.type === 'phone' ? 'tel' : 'text'"
                                    :placeholder="field.placeholder" v-model="formValues[getFieldKey(field.label)]"
                                    class="w-full" />
                            </div>
                            <div v-else-if="field.type === 'gender'">
                                <Select :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex)"
                                    :name="getFieldKey(field.label)"
                                    :options="[{ label: 'Male', value: 'male' }, { label: 'Female', value: 'female' }, { label: 'Other', value: 'other' }]"
                                    option-label="label" option-value="value"
                                    v-model="formValues[getFieldKey(field.label)]" class="w-full" />
                            </div>
                            <div v-else-if="field.type === 'nationality' || field.type === 'country'">
                                <Select :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex)"
                                    :name="getFieldKey(field.label)" :options="countries" option-label="name"
                                    option-value="name" filter v-model="formValues[getFieldKey(field.label)]"
                                    class="w-full" />
                            </div>
                            <div v-else-if="field.type === 'select'">
                                <Select
                                    :options="field.options.map(opt => 
                                        typeof opt === 'string'
                                            ? { label: opt, value: opt }
                                            : {
                                                label: opt.label || opt.name,
                                                value: opt.value || opt.name
                                            }
                                    )"
                                    option-label="label"
                                    option-value="value"
                                    v-model="formValues[getFieldKey(field.label)]"
                                    class="w-full"
                                />
                            </div>
                            <div v-else-if="field.type === 'date' || field.type === 'passportExpiry'">
                                <!-- ✅ ONLY for Year of Passing -->
                                <DatePicker
                                    v-if="getFieldKey(field.label) === 'year_of_passing_from_the_institute'"
                                    v-model="formValues[getFieldKey(field.label)]"
                                    view="year"
                                    dateFormat="yy"
                                    showIcon
                                    class="w-full"
                                />

                                <!-- ✅ Normal DatePicker for all other fields -->
                                <DatePicker
                                    v-else
                                    :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex)"
                                    :name="getFieldKey(field.label)"
                                    v-model="formValues[getFieldKey(field.label)]"
                                    showIcon
                                    showButtonBar
                                    iconDisplay="input"
                                    class="w-full"
                                />
                            </div>
                            <div v-else-if="field.type === 'dob'">
                                <DatePicker :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex)"
                                    :name="getFieldKey(field.label)" v-model="formValues[getFieldKey(field.label)]"
                                    @date-select="handleDobChange" showIcon showButtonBar iconDisplay="input"
                                    class="w-full" />
                                <div v-if="userAge !== null && userAge < 18" class="mt-3">
                                    <label class="block font-medium mb-1" for="birth_certificate">
                                        Birth Certificate <span class="text-red-500">*</span>
                                    </label>
                                    <div v-if="!formValues['birth_certificate']">
                                        <FileUpload id="birth_certificate" name="birth_certificate" mode="basic"
                                            customUpload auto chooseLabel="Select File"
                                            style="width: 100%; background-color: #f9fafb; color: #4b5563; border-color: #d1d5db; border-radius: 0.575rem;"
                                            @select="onFileChange($event.originalEvent, { label: 'Birth Certificate' })" />
                                    </div>
                                    <div v-else class="flex items-center gap-4 mt-2">
                                        <img v-if="formValues['birth_certificate']?.type?.startsWith('image/')"
                                            :src="filePreviews['birth_certificate']" alt="Preview"
                                            class="w-16 h-16 object-cover border rounded" />
                                        <span class="text-sm text-gray-600">
                                            {{ formValues['birth_certificate']?.name || 'Selected file' }}
                                        </span>
                                        <Button label="Change" size="small" severity="secondary"
                                            @click="removeFile({ label: 'Birth Certificate' })" />
                                    </div>
                                </div>
                            </div>
                            <div v-else-if="field.type === 'textarea'">
                                <Textarea :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex)"
                                    :name="getFieldKey(field.label)" v-model="formValues[getFieldKey(field.label)]"
                                    :placeholder="field.placeholder" :rows="3" class="w-full" />
                            </div>
                            <div v-else-if="field.type === 'radio'" class="flex gap-4 mt-2">
                                <div v-for="(option, optionIndex) in field.options" :key="optionIndex">
                                    <input type="radio"
                                        :id="`${getFieldId(field.label, sectionIndex, columnIndex, fieldIndex)}_${optionIndex}`"
                                        :name="getFieldKey(field.label)" :value="option"
                                        v-model="formValues[getFieldKey(field.label)]" class="hidden" />
                                    <label
                                        :for="`${getFieldId(field.label, sectionIndex, columnIndex, fieldIndex)}_${optionIndex}`"
                                        class="px-4 py-2 rounded-lg cursor-pointer border text-center select-none"
                                        :class="{
                                            'bg-black text-white': formValues[getFieldKey(field.label)] === option,
                                            'bg-white text-black border-black': formValues[getFieldKey(field.label)] !== option
                                        }">
                                        {{ option }}
                                    </label>
                                </div>
                            </div>
                            <div v-else-if="field.type === 'checkbox'">
                                <div v-for="(option, optionIndex) in field.options" :key="optionIndex"
                                    class="flex items-center gap-2">
                                    <Checkbox
                                        :inputId="`${getFieldId(field.label, sectionIndex, columnIndex, fieldIndex)}_${optionIndex}`"
                                        :value="option" v-model="formValues[getFieldKey(field.label)]"
                                        @update:modelValue="(value) => {
                                            if (!Array.isArray(formValues[getFieldKey(field.label)])) {
                                                formValues[getFieldKey(field.label)] = [];
                                            }
                                            formValues[getFieldKey(field.label)] = value;
                                        }" class="cursor-pointer" />
                                    <label
                                        :for="`${getFieldId(field.label, sectionIndex, columnIndex, fieldIndex)}_${optionIndex}`"
                                        class="text-sm">
                                        {{ option }}
                                    </label>
                                </div>
                            </div>
                            <div v-else-if="field.type === 'file'">
                                <div v-if="!formValues[getFieldKey(field.label)]">
                                    <FileUpload :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex)"
                                        :name="getFieldKey(field.label)" mode="basic" customUpload auto
                                        chooseLabel="Select File"
                                        style="width: 100%; background-color: #f9fafb; color: #4b5563; border-color: #d1d5db; border-radius: 0.575rem;"
                                        @select="onFileChange($event.originalEvent, field)" />
                                    <p class="text-xs text-gray-500 mt-1">
                                        Allowed types: {{ formatAcceptedTypes(field.accept) }}
                                    </p>
                                </div>
                                <div v-else class="flex items-center gap-4 mt-2">
                                    <img v-if="formValues[getFieldKey(field.label)]?.type?.startsWith('image/')"
                                        :src="filePreviews[getFieldKey(field.label)]" alt="Preview"
                                        class="w-16 h-16 object-cover border rounded" />
                                    <span class="text-sm text-gray-600">
                                        {{ formValues[getFieldKey(field.label)]?.name || 'Selected file' }}
                                    </span>
                                    <Button label="Change" size="small" severity="secondary"
                                        @click="removeFile(field)" />
                                </div>
                            </div>
                            <div v-else-if="field.type === 'datetime'">
                                <DatePicker :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex)"
                                    :placeholder="field.placeholder" :name="getFieldKey(field.label)"
                                    v-model="formValues[getFieldKey(field.label)]" showIcon showButtonBar
                                    iconDisplay="input" class="w-full" :showTime="true" />
                            </div>
                            <div v-else-if="field.type === 'time'">
                                <DatePicker :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex)"
                                    :placeholder="field.placeholder" :name="getFieldKey(field.label)"
                                    v-model="formValues[getFieldKey(field.label)]" timeOnly iconDisplay="input" showIcon
                                    showButtonBar class="w-full" />
                            </div>
                            <p v-if="errors[getFieldKey(field.label)]" class="text-xs text-red-600 mt-1">
                                {{ errors[getFieldKey(field.label)] }}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="flex items-center gap-2 mb-6">
                <div class="text-sm text-gray-600 leading-7">
                    By submitting this form, you accept our
                    <a
                        href="/page/terms-and-conditions"
                        target="_blank"
                        class="font-semibold text-black hover:underline"
                    >
                        Terms of Service
                    </a>
                    and
                    <a
                        href="/page/privacy-policy"
                        target="_blank"
                        class="font-semibold text-black hover:underline"
                    >
                        Privacy Policy
                    </a>.
                </div>
            </div>
            <Button @click="submitForm"
            :disabled="form.processing"
            label="Continue" size="large" severity="contrast" class="w-full"
                v-if="formData?.length" />
        </div>
        <!-- Right: Sidebar Info (optional, for summary or contact) -->
        <div class="w-full md:w-80 flex-shrink-0">
            <div class="bg-white rounded-xl shadow-md p-6 mb-6">
                <h4 class="text-lg font-semibold mb-2">Applying For</h4>
                <ul>
                    <li>
                        <b>Course:</b> {{ course?.name }}
                    </li>
                </ul>
            </div>
            <div class="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center min-h-[70px] mt-5">
                <div class="flex flex-col items-center">
                    <div class="bg-gray-100 rounded-lg p-3 mb-4">
                        <i class="pi pi-envelope text-2xl text-black"></i>
                    </div>
                    <span class="text-lg font-medium text-center text-gray-700">
                        {{ siteSettings?.contactEmails.join('\n ') }}
                    </span>
                </div>
            </div>
            <div class="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center min-h-[70px] mt-5">
                <div class="flex flex-col items-center">
                    <div class="bg-gray-100 rounded-lg p-3 mb-4">
                        <i class="pi pi-phone text-2xl text-black"></i>
                    </div>
                    <span class="text-lg font-medium text-gray-700">
                        {{ siteSettings?.contactNumbers }}
                    </span>
                </div>
            </div>
            <div class="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center min-h-[70px] mt-5">
                <div class="flex flex-col items-center">
                    <div class="bg-gray-100 rounded-lg p-3 mb-4">
                        <i class="pi pi-map-marker text-2xl text-black"></i>
                    </div>
                    <span class="text-lg font-medium text-gray-700">
                        {{ siteSettings?.address || 'Your Address Here' }}
                    </span>
                </div>
            </div>
            <div class="bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-center min-h-[70px] mt-5">
                <div class="flex flex-col items-center">
                    <div class="flex gap-4 mb-4">
                        <a href="#" class="bg-gray-100 rounded-lg p-4 hover:bg-gray-200 transition">
                            <i class="pi pi-facebook text-2xl text-black"></i>
                        </a>
                        <a href="#" class="bg-gray-100 rounded-lg p-4 hover:bg-gray-200 transition">
                            <i class="pi pi-twitter text-2xl text-black"></i>
                        </a>
                        <a href="#" class="bg-gray-100 rounded-lg p-4 hover:bg-gray-200 transition">
                            <i class="pi pi-linkedin text-2xl text-black"></i>
                        </a>
                    </div>
                    <div class="text-xl font-medium text-gray-700 mt-2">Social Profiles</div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { useForm, usePage } from '@inertiajs/vue3';
import { useToast } from 'primevue';
import { computed, defineProps, onMounted, reactive, ref, watch } from 'vue';
import countryUrl from '../../../../routes/ajax/countries';
const props = defineProps<{
    formBuilder: any;
    application: any;
}>();
const form_data = props.formBuilder.form_data;
const application = computed(() => props.application as any);
const course = computed(() => usePage().props.course as any);
const siteSettings = computed(() => usePage().props.siteSettings as any);
const formData = ref<any[]>(form_data);
const toast = useToast();
import courseApplication from '../../../../routes/course/application'

const onFileChange = (event: Event, field: any) => {
    const target = event.target as HTMLInputElement;
    const key = getFieldKey(field.label);

    if (target.files && target.files.length > 0) {
        const file = target.files[0];
        formValues[key] = file;

        // Revoke previous preview URL if exists
        if (filePreviews[key]) {
            URL.revokeObjectURL(filePreviews[key]!);
        }

        // Only preview for image/video types
        if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
            filePreviews[key] = URL.createObjectURL(file);
        } else {
            filePreviews[key] = null;
        }
    } else {
        formValues[key] = null;
        if (filePreviews[key]) {
            URL.revokeObjectURL(filePreviews[key]!);
            filePreviews[key] = null;
        }
    }
};

const removeFile = (field: any) => {
    const key = getFieldKey(field.label);

    if (filePreviews[key]) {
        URL.revokeObjectURL(filePreviews[key]!);
        filePreviews[key] = null;
    }

    formValues[key] = null;
};

const userAge = ref<number | null>(null);

const handleDobChange = (dobValue: string | Date) => {
    const dob = new Date(dobValue);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
    userAge.value = age;
};



const filePreviews = reactive<Record<string, string | null>>({});

const formValues = useForm<Record<string, string | number | boolean | File | null | Array<any>>>({});
const errors = ref<Record<string, string>>({});

const getFieldKey = (label: string): string => {
    return label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
};

const getFieldId = (label: string, sectionIndex: number, columnIndex: number, fieldIndex: number) => {
    return `${getFieldKey(label)}_${sectionIndex}_${columnIndex}_${fieldIndex}`;
};

// Compute column span based on layout and number of columns
const getColSpan = (layout: number, columnsLength: number): number => {
    return Math.floor(layout / columnsLength) || 1;
};

const countries = ref([]);
onMounted(async () => {
    if (formData.value) {
        formData.value.forEach((section: any) => {
            section.columns.forEach((column: { fields: any[]; }) => {
                column.fields.forEach((field: { label: string; }) => {
                    const key = getFieldKey(field.label);
                    if (!(key in formValues)) {
                        formValues[key] = '';
                    }
                });
            });
        });
    }
    // Fetch countries if not already provided
    if (!countries.value.length) {
        // use api to fetch countries
        countries.value = await fetchCountries();
    }
});

const formatAcceptedTypes = (accept: { label: string }[]) => {
    return accept.map((type: { label: string }) => {
        return type?.label;
    }).join(', ');
};
const fetchCountries = async () => {
    try {
        const response = await fetch(countryUrl.url(), {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        if (!response.ok) {
            return [];
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching countries:', error);
        return [];
    }
};

const form = useForm<{
    applicant_name: string;
    applicant_email: string;
    applicant_phone: string;
    formData: Array<{ heading: any; columns: any }>;
}>({
    applicant_name: '',
    applicant_email: '',
    applicant_phone: '',
    formData: [],
});

const submitForm = async () => {
    errors.value = {};
    const payload = formData.value.map((section) => ({
        heading: section.heading,
        columns: section.columns.map((column: { fields: any[] }) => ({
            fields: column.fields.map((field: {
                // @ts-ignore
                [x: string]: never[]; label: string; required: any; type: string
            }) => {
                const key = getFieldKey(field.label);

                let value = formValues[key];

                // Convert year picker date to only year
                if (
                    key === 'year_of_passing_from_the_institute' &&
                    value instanceof Date
                ) {
                    value = value.getFullYear();
                }

                if (field.required && !value) {
                    errors.value[key] = `${field.label} is required`;
                }

                if (field.type === 'email') {
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (value && typeof value === 'string' && !emailPattern.test(value)) {
                        errors.value[key] = 'Invalid email format';
                    }
                }

                if (field.type === 'phone') {
                    const phonePattern = /^(?:(?:\+|0{0,2})91(\s*[\-]\s*)?|[0]?)?[789]\d{9}$/;
                    if (value && typeof value === 'string' && !phonePattern.test(value)) {
                        errors.value[key] = 'Invalid phone number format';
                    }
                }

                // Inject birth_certificate into DOB field if under 18
                if (field.type === 'dob' && userAge.value !== null && userAge.value < 18) {
                    const birthCertKey = 'birth_certificate';
                    if (!formValues[birthCertKey]) {
                        errors.value[birthCertKey] = 'Birth Certificate is required for applicants under 18';
                    }

                    return {
                        type: field.type,
                        label: field.label,
                        accept: field.accept || [],
                        value,
                        required: field.required,
                        birth_certificate: formValues[birthCertKey] || null // Appended here
                    };
                }


                return {
                    type: field.type,
                    label: field.label,
                    accept: field.accept || [],
                    value,
                    required: field.required,
                };
            }),
        })),
    }));
    // validate the applicant information if the user is a guest
    if (!application.value.user_id) {
        const requiredFields = ['applicant_name', 'applicant_email', 'applicant_phone'];
        requiredFields.forEach((field) => {
            if (!formValues[field]) {
                errors.value[field] = `${field.replace(/_/g, ' ')} is required`;
            }
        });

        // Validate email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (formValues.applicant_email && !emailPattern.test(String(formValues.applicant_email))) {
            errors.value.applicant_email = 'Invalid email format';
        }
    }

    if (userAge.value !== null && userAge.value < 18) {
        const key = 'birth_certificate';
        if (!formValues[key]) {
            errors.value[key] = 'Birth Certificate is required for applicants under 18';
        }
    }



    if (Object.keys(errors.value).length > 0) {
        toast.add({
            severity: 'error',
            summary: 'Validation Errors',
            detail: Object.values(errors.value).join('\n'),
            life: 3000,
            group: 'br',
        });
        return;
    }

    // Add applicant information if the user is a guest
    if (!application.value.user_id) {
        form.applicant_name = typeof formValues['applicant_name'] === 'string' ? formValues['applicant_name'] : '';
        form.applicant_email = typeof formValues['applicant_email'] === 'string' ? formValues['applicant_email'] : '';
        form.applicant_phone = typeof formValues['applicant_phone'] === 'string' ? formValues['applicant_phone'] : '';
    }

    form.formData = payload;
    form.post(courseApplication.url({ token: application.value.application_token }), {
        preserveScroll: true,
        onSuccess: () => {
            toast.add({
                severity: 'success',
                summary: 'Form Submitted',
                detail: 'Your application has been submitted successfully.',
                life: 3000,
                group: 'br',
            });
            location.reload(); // Reload the page to reflect changes
        },
        onError: (errors) => {
            toast.add({
                severity: 'error',
                summary: 'Submission Error',
                detail: 'There was an error submitting your application. Please try again.',
                life: 3000,
                group: 'br',
            });
        },
    });
}

const shouldShowField = (field: any) => {
    if (!field || !field.label) return true;

    const key = getFieldKey(field.label);

    if (key === 'if_other_specify_intake') {
        const intake = formValues['intake'];

        return String(intake).toLowerCase() === 'others';
    }

    if (key === 'if_other_specify_highest_education') {
        const intake = formValues['highest_education'];

        return String(intake).toLowerCase() === 'other';
    }

    if (key === 'total_backlogs') {
        const intake = formValues['any_backlogs'];

        return String(intake).toLowerCase() === 'yes';
    }

    return true;
};

watch(() => formValues['intake'], (val) => {
    if (String(val).toLowerCase() !== 'others') {
        formValues['if_other_specify_intake'] = '';
    }
});

watch(() => formValues['highest_education'], (val) => {
    if (String(val).toLowerCase() !== 'other') {
        formValues['if_other_specify_highest_education'] = '';
    }
});

watch(() => formValues['any_backlogs'], (val) => {
    if (String(val).toLowerCase() !== 'yes') {
        formValues['total_backlogs'] = '';
    }
});

</script>
