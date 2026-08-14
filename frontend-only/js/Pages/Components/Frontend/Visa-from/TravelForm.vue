<template>
    <div class="grid gap-4 px-[1%] sm:px-[9%]" :class="isUSA ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'">
        <!-- Left: Form Inputs -->
        <!-- Left: Form Inputs -->
<div class="px-[3%] space-y-6" :class="isUSA ? 'col-span-full' : ''">

    <!-- ✅ MOBILE ONLY: Uploaded Documents -->
    <div v-if="!isUSA" class="block sm:hidden mb-6">
        <h3 class="text-xl font-semibold mb-2">Uploaded Documents</h3>

        <section v-if="!isVisaOnArrivalCountry">
            <h2 class="font-semibold mb-2">Photo submitted</h2>
            <div class="w-32 h-32 rounded-lg bg-gray-200 border overflow-hidden">
                <img v-if="profileImage" :src="profileImage" class="w-full h-full object-cover" />
            </div>
        </section>

        <section>
            <h2 class="font-semibold mb-2">Passport submitted</h2>
            <div class="flex gap-3">
                <div>
                    <span class="text-sm">Front</span>
                    <img v-if="passportFront" :src="passportFront" class="w-32 h-32 object-cover rounded" />
                </div>
                <div>
                    <span class="text-sm">Back</span>
                    <img v-if="passportBack" :src="passportBack" class="w-32 h-32 object-cover rounded" />
                </div>
            </div>
        </section>
    </div>

    <!-- EXISTING MOBILE APPLYING FOR BLOCK -->
            <div class="sm:hidden ">
                <h4 class="text-xl font-semibold mb-2">Applying For</h4>
                <ul>
                    <li>
                        <b>Country:</b> {{ country.name }}
                    </li>
                    <li class="capitalize">
                        <b>Visa Type:</b> {{ application.visa_type }}
                    </li>
                    <li>
                        <b>Visa Fee:</b> {{ application.currency == 'INR' ? '₹' : '$' }} {{ country.visa_fee
                        }}
                    </li>
                    <li>
                        <b>Service Fee:</b> {{ application.currency == 'INR' ? '₹' : '$' }} {{ country.service_fee
                        }}
                    </li>
                    <li>
                        <b>Total Fee:</b> {{ application.currency == 'INR' ? '₹' : '$' }} {{ application.payment_amount
                        }}
                    </li>
                </ul>
            </div>
            <div v-if="application.is_guest" class="flex flex-col gap-4">
                <div class="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-md mb-4">
                    <p class="text-sm text-blue-700">
                        Please fill out the form below to apply for your travel visa. All fields marked with an asterisk
                        (<span class="text-red-500">*</span>) are required.
                    </p>
                </div>
                <div class="mb-4">
                    <h3 class="text-lg font-semibold text-gray-800">
                        Applicant Information
                    </h3>
                    <p class="text-sm text-gray-600">
                        <em>(Only for guests)</em> You can skip this if you sign in with your account.
                    </p>
                </div>
                <div>
                    <label class="block font-medium" for="applicant_name">
                        Name <span class="text-red-500">*</span>
                    </label>
                    <InputText id="applicant_name" name="applicant_name" placeholder="Enter your name"
                        v-model="formValues['applicant_name']" class="w-full" />
                    <p v-if="errors['applicant_name']" class="text-sm text-red-600 capitalize">{{
                        errors['applicant_name'] }}</p>
                </div>

                <div>
                    <label class="block font-medium" for="applicant_email">
                        Email <span class="text-red-500">*</span>
                    </label>
                    <InputText id="applicant_email" name="applicant_email" type="email" placeholder="Enter your email"
                        v-model="formValues['applicant_email']" class="w-full" />
                    <p v-if="errors['applicant_email']" class="text-sm text-red-600 capitalize">{{
                        errors['applicant_email'] }}</p>
                </div>

                <div>
                    <label class="block font-medium" for="applicant_phone">
                        Phone <span class="text-red-500">*</span>
                    </label>
                    <InputText
                        id="applicant_phone"
                        name="applicant_phone"
                        type="tel"
                        maxlength="10"
                        inputmode="numeric"
                        placeholder="Enter your phone number"
                        @input="(e) => {
                            e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
                            formValues.applicant_phone = e.target.value;
                        }"
                        v-model="formValues.applicant_phone"
                        class="w-full"
                    />
                    <p v-if="errors['applicant_phone']" class="text-sm text-red-600 capitalize">{{
                        errors['applicant_phone'] }}</p>
                </div>
            </div>

            <section v-for="(section, sectionIndex) in formData" :key="sectionIndex"
                v-show="
                    (
                        !section.heading?.toLowerCase().includes('australia travel details') 
                        || hasTravelledToAustralia
                    )
                    &&
                    (
                        !section.heading?.toLowerCase().includes('visa application details') 
                        || hasAppliedAustraliaVisa
                    )
                "
                :class="section.heading == 'above' ? 'mb-4' : 'mb-4'">
                <div
                    v-if="isUSA"
                    class="bg-green-50 border-l-4 border-green-500 p-4 rounded-md mb-4"
                >
                    <p class="text-sm text-green-700">
                        For United States visa applications, photo and passport uploads are not required at this stage.
                    </p>
                </div>
                <h2 class="font-semibold underline underline-offset-4 mb-3 text-xl mt-4"
                    v-if="section.heading != 'above'">{{ section.heading }}</h2>

                <div 
                    v-if="section.heading?.toLowerCase().includes('travel information')"
                    class="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md mb-4"
                >
                    <p class="text-sm text-yellow-800">
                        Visa processing may take a few days. Please plan your trip after considering the visa processing time instead of counting those processing days as part of your travel duration.
                    </p>
                </div>

                <div :class="[
                    'grid gap-4',
                    section.layout === 1 ? 'sm:grid-cols-1' :
                    section.layout === 2 ? 'sm:grid-cols-2' :
                    section.layout === 3 ? 'sm:grid-cols-3' :
                    section.layout === 4 ? 'sm:grid-cols-4' : 'sm:grid-cols-2'
                ]">
                    <div v-for="(column, columnIndex) in section.columns" :key="columnIndex"
                        :class="[
                            'space-y-4',
                            getColSpan(section.layout, section.columns.length) === 1 ? 'sm:col-span-1' :
                            getColSpan(section.layout, section.columns.length) === 2 ? 'sm:col-span-2' :
                            getColSpan(section.layout, section.columns.length) === 3 ? 'sm:col-span-3' :
                            'sm:col-span-1'
                        ]" class="space-y-4">

                            <div v-for="(field, fieldIndex) in column.fields" :key="fieldIndex" v-show="shouldShowField(field, section)" class="space-y-1">
                                <label class="block font-medium"
                                    :for="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)">
                                    {{ field.label }}
                                    <span v-if="isFieldRequired(field)" class="text-red-500">*</span>
                                </label>
                                <!-- firstName -->
                                <div v-if="field.type === 'firstName'" class="space-y-2">
                                    <InputText :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                        :name="getFieldKey(field.label, field.type)" :placeholder="field.placeholder"
                                        :data-type="field.type"
                                        v-model="formValues[getFieldKey(field.label, field.type)]" class="w-full"
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }" />
                                </div>
                                <!-- lastName -->
                                <div v-if="field.type === 'lastName'" class="space-y-2">
                                    <InputText :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                        :name="getFieldKey(field.label, field.type)" :placeholder="field.placeholder"
                                        :data-type="field.type"
                                        v-model="formValues[getFieldKey(field.label, field.type)]" class="w-full" 
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }" />
                                </div>
                                <!-- gender -->
                                <div v-if="field.type === 'gender'" class="space-y-2">
                                    <Select :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                        :name="getFieldKey(field.label, field.type)"
                                        :options="[{ 'label': 'Male', 'value': 'male' }, { 'label': 'Female', 'value': 'female' }, { 'label': 'Other', 'value': 'other' }]"
                                        :placeholder="field.placeholder" option-label="label" option-value="value"
                                        :data-type="field.type"
                                        v-model="formValues[getFieldKey(field.label, field.type)]" class="w-full" 
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }">
                                    </Select>
                                </div>
                                <!-- passportNumber -->
                                <div v-if="field.type === 'passportNumber'" class="space-y-2">
                                    <InputText :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                        :name="getFieldKey(field.label, field.type)" :placeholder="field.placeholder"
                                        :data-type="field.type"
                                        v-model="formValues[getFieldKey(field.label, field.type)]" class="w-full" 
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }" />
                                </div>

                                <!-- nationality use countries -->
                                <div v-if="field.type === 'nationality'" class="space-y-2">
                                    <Select :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                        :name="getFieldKey(field.label, field.type)" :options="countries" option-label="name"
                                        :data-type="field.type"
                                        option-value="name" filter v-model="formValues[getFieldKey(field.label, field.type)]"
                                        class="w-full" 
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }" />
                                </div>

                                <!-- passportExpiry -->
                                <div v-if="field.type === 'passportExpiry'" class="space-y-2">
                                    <DatePicker :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                        :name="getFieldKey(field.label, field.type)" v-model="formValues[getFieldKey(field.label, field.type)]"
                                        :data-type="field.type"
                                        showIcon showButtonBar iconDisplay="input" class="w-full" 
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }">
                                        <template #inputicon="slotProps">
                                            <i class="pi pi-calendar" @click="slotProps.clickCallback" />
                                        </template>
                                    </DatePicker>
                                </div>

                                <!-- PrimeVue InputText -->
                                <div v-if="['text', 'email', 'phone'].includes(field.type)">
                                    <InputText
                                        :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                        :name="getFieldKey(field.label, field.type)"
                                        :type="field.type === 'phone' ? 'tel' : field.type"
                                        :placeholder="field.placeholder"
                                        :maxlength="field.type === 'phone' ? 10 : null"
                                        :inputmode="field.type === 'phone' ? 'numeric' : null"
                                        :modelValue="formValues[getFieldKey(field.label, field.type)]"
                                        @update:modelValue="(value) => {

                                            if (field.type === 'phone') {

                                                // remove non-numeric
                                                let cleaned = value.replace(/\D/g, '');

                                                // first digit must be 6-9
                                                if (cleaned.length > 0 && !/^[6-9]/.test(cleaned)) {
                                                    cleaned = '';
                                                }

                                                // limit to 10 digits
                                                cleaned = cleaned.slice(0, 10);

                                                formValues[getFieldKey(field.label, field.type)] = cleaned;

                                            } else {
                                                formValues[getFieldKey(field.label, field.type)] = value;
                                            }
                                        }"
                                        class="w-full"
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }"
                                    />
                                </div>

                                <!-- Select -->
                                <div v-else-if="field.type === 'select'" class="space-y-2">
                                    <Select :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                        :name="getFieldKey(field.label, field.type)" :options="field.options"
                                        v-model="formValues[getFieldKey(field.label, field.type)]" class="w-full" 
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }" />
                                </div>

                                <!-- Date -->
                                <div v-else-if="field.type === 'date'" class="space-y-2">

                                    <DatePicker
                                        :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                        :name="getFieldKey(field.label, field.type)"
                                        v-model="formValues[getFieldKey(field.label, field.type)]"

                                        :minDate="
                                            section.heading?.toLowerCase().includes('travel information') &&
                                            (
                                                field.label?.toLowerCase().includes('from') ||
                                                field.label?.toLowerCase().includes('to')
                                            )
                                                ? minTravelDate
                                                : null
                                        "

                                        showIcon
                                        showButtonBar
                                        iconDisplay="input"
                                        class="w-full"
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }"
                                    >
                                    </DatePicker>

                                </div>
                                
                                <div v-else-if="field.type === 'dob'" class="space-y-2">
                                    <DatePicker :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                        :name="getFieldKey(field.label, field.type)" v-model="formValues[getFieldKey(field.label, field.type)]"
                                        @date-select="handleDobChange" showIcon showButtonBar iconDisplay="input"
                                        class="w-full"
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }">
                                    </DatePicker>


                                    <!-- // Upload Image Proof -->
                                    <div v-if="userAge !== null && userAge < 18" class="space-y-2">
                                        <label class="block font-medium" for="birth_certificate">
                                            Birth Certificate <span class="text-red-500">*</span>
                                        </label>

                                        <div v-if="!formValues['birth_certificate']">
                                            <FileUpload id="birth_certificate" name="birth_certificate" mode="basic"
                                                customUpload auto chooseLabel="Select File"
                                                style="width: 100%; background-color: #f9fafb; color: #4b5563; border-color: #d1d5db; border-radius: 0.575rem;"
                                                @select="onFileChange($event.originalEvent, { label: 'Birth Certificate' })" />
                                        </div>

                                        <!-- Preview + Change Button -->
                                        <div v-else class="space-y-2 border rounded-lg p-3 bg-gray-50">
                                            <div class="flex items-center justify-between mb-2">
                                                <span class="font-medium text-gray-700">Selected File</span>
                                                <Button label="Change File" size="small" severity="secondary"
                                                    @click="removeFile({ label: 'Birth Certificate' })" />
                                            </div>
                                            <div class="flex items-center space-x-3">
                                                <img v-if="formValues['birth_certificate']?.type?.startsWith('image/')"
                                                    :src="filePreviews['birth_certificate']" alt="Preview"
                                                    class="w-20 h-20 object-cover border rounded" />
                                                <span v-if="formValues['birth_certificate']?.type?.startsWith('image/')">
                                                    <span class="text-sm text-gray-600">
                                                        {{ formValues['birth_certificate']?.name || 'Selected image' }}
                                                    </span>
                                                </span>
                                                <div v-else class="flex items-center space-x-2 text-gray-600">
                                                    <i class="pi pi-file text-xl" />
                                                    <span class="text-sm">
                                                        {{ formValues['birth_certificate']?.name || 'Selected file' }}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>

                                <!-- Textarea -->
                                <div
                                    v-else-if="field.type === 'textarea'"
                                    v-show="
                                        !isTouristVisa ||
                                        getFieldKey(field.label, field.type) !== 'textarea_reason' ||
                                        formValues['radio_other_information'] === 'Other'
                                    "
                                    class="space-y-2"
                                >

                                    <Textarea :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                        :name="getFieldKey(field.label, field.type)" v-model="formValues[getFieldKey(field.label, field.type)]"
                                        :placeholder="field.placeholder" :rows="3" class="w-full" 
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }" />
                                </div>

                                <!-- Time -->
                                <div v-else-if="field.type === 'time'" class="space-y-2">
                                    <DatePicker :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                        :placeholder="field.placeholder" :name="getFieldKey(field.label, field.type)"
                                        v-model="formValues[getFieldKey(field.label, field.type)]" timeOnly iconDisplay="input" showIcon
                                        showButtonBar class="w-full" 
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }" >
                                        <template #inputicon="slotProps">
                                            <i class="pi pi-clock" @click="slotProps.clickCallback" />
                                        </template>
                                    </DatePicker>
                                </div>

                                <!-- Toggle Buttons for Radio -->
                                <div v-else-if="field.type === 'radio'" class="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
                                    <div v-for="(option, optionIndex) in field.options" :key="optionIndex">
                                        <input
                                            type="radio"
                                            :id="`${getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)}_${optionIndex}`"
                                            :name="getFieldKey(field.label, field.type)"
                                            :value="option"
                                            v-model="formValues[getFieldKey(field.label, field.type)]"
                                            class="hidden"
                                        />
                                        <label
                                            :for="`${getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)}_${optionIndex}`"
                                            class="block w-full text-center px-3 py-2 rounded-lg cursor-pointer border transition"
                                            :class="{
                                                'bg-black text-white': formValues[getFieldKey(field.label, field.type)] === option,
                                                'bg-white text-black border-gray-300 hover:border-black': formValues[getFieldKey(field.label, field.type)] !== option
                                            }"
                                        >
                                            {{ option }}
                                        </label>
                                    </div>
                                </div>

                                <!-- Country -->
                                <div v-else-if="field.type === 'country'" class="space-y-2">
                                    <Select :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                        :name="getFieldKey(field.label, field.type)" :options="countries" filter
                                        placeholder="Select a country" option-label="name" option-value="name"
                                        v-model="formValues[getFieldKey(field.label, field.type)]" class="w-full" 
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }" />
                                </div>

                                <!-- Multiple Country -->
                                <div v-else-if="field.type === 'multipleCountry'" class="space-y-2">
                                    <MultiSelect
                                        :options="countries"
                                        option-label="name"
                                        option-value="name"
                                        filter
                                        display="chip"
                                        placeholder="Select multiple countries"
                                        v-model="formValues[getFieldKey(field.label, field.type)]"
                                        class="w-full"
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }"
                                    />
                                </div>

                                <!-- Checkbox -->
                                <div v-else-if="field.type === 'checkbox'" class="space-y-2">
                                    <div v-for="(option, optionIndex) in field.options" :key="optionIndex"
                                        class="flex items-center gap-2">
                                        <Checkbox
                                            :inputId="`${getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)}_${optionIndex}`"
                                            :value="option" v-model="formValues[getFieldKey(field.label, field.type)]"
                                            @update:modelValue="(value) => {
                                                if (!Array.isArray(formValues[getFieldKey(field.label, field.type)])) {
                                                    formValues[getFieldKey(field.label, field.type)] = [];
                                                }
                                                formValues[getFieldKey(field.label, field.type)] = value;
                                            }" class="cursor-pointer me-2" 
                                            :class="{
                                                'border-green-500 bg-green-50': isFieldFilled(field),
                                                '': !isFieldFilled(field) && isFieldRequired(field),
                                            }" />
                                        <label
                                            :for="`${getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)}_${optionIndex}`">
                                            {{ option }}
                                        </label>
                                        <!-- Help text -->
                                    </div>
                                </div>
                                <!-- File -->
                                <div
                                    v-else-if="field.type === 'file'"
                                    v-show="
                                        !isBusinessVisa ||
                                        getFieldKey(field.label, field.type) !== 'file_invitation_letter' ||
                                        formValues['radio_do_you_have_invitation_letter'] === 'Yes'
"
                                    class="space-y-2"
                                >
                                    <div v-if="!formValues[getFieldKey(field.label, field.type)]">
                                        <FileUpload :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                            :name="getFieldKey(field.label, field.type)" mode="basic" customUpload auto
                                            chooseLabel="Select File"
                                            style="width: 100%; background-color: #f9fafb; color: #4b5563; border-color: #d1d5db; border-radius: 0.575rem;"
                                            @select="onFileChange($event.originalEvent, field)" />
                                        <!-- Allowed Upload Type -->
                                        <p class="text-sm text-gray-500 mt-1">
                                            Allowed types: {{ formatAcceptedTypes(field.accept) }}
                                        </p>
                                    </div>

                                    <!-- Preview + Change Button -->
                                    <div v-else class="space-y-2 border rounded-lg p-3 bg-gray-50">
                                        <!-- File Info Badge -->
                                        <div class="flex items-center justify-between mb-2">
                                            <span class="font-medium text-gray-700">
                                                Selected File
                                            </span>
                                            <Button label="Change File" size="small" severity="secondary"
                                                @click="removeFile(field)" />
                                        </div>

                                        <!-- Preview Content -->
                                        <div class="flex items-center space-x-3">
                                            <!-- Image Preview -->
                                            <img v-if="formValues[getFieldKey(field.label, field.type)]?.type?.startsWith('image/')"
                                                :src="filePreviews[getFieldKey(field.label, field.type)]" alt="Preview"
                                                class="w-20 h-20 object-cover border rounded" />
                                            <span v-if="formValues[getFieldKey(field.label, field.type)]?.type?.startsWith('image/')">
                                                <span class="text-sm text-gray-600">
                                                    {{ formValues[getFieldKey(field.label, field.type)]?.name || 'Selected image' }}
                                                </span>
                                            </span>

                                            <!-- File Icon + Name for non-image -->
                                            <div v-else class="flex items-center space-x-2 text-gray-600">
                                                <i class="pi pi-file text-xl" />
                                                <span class="text-sm">
                                                    {{ formValues[getFieldKey(field.label, field.type)]?.name || 'Selected file' }}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                </div>



                                <!-- DateTime -->
                                <div v-else-if="field.type === 'datetime'" class="space-y-2">
                                    <DatePicker :id="getFieldId(field.label, sectionIndex, columnIndex, fieldIndex, field.type)"
                                        :placeholder="field.placeholder" :name="getFieldKey(field.label, field.type)"
                                        v-model="formValues[getFieldKey(field.label, field.type)]" showIcon showButtonBar
                                        iconDisplay="input" class="w-full" :showTime="true" 
                                        :class="{
                                            'filled-field': isFieldFilled(field),
                                            'empty-required-field': !isFieldFilled(field) && isFieldRequired(field),
                                        }">
                                        <template #inputicon="slotProps">
                                            <i class="pi pi-calendar" @click="slotProps.clickCallback" />
                                        </template>
                                    </DatePicker>
                                </div>

                                <!-- Error -->
                                <p v-if="errors[getFieldKey(field.label, field.type)]" class="text-sm text-red-600">
                                    {{ errors[getFieldKey(field.label, field.type)] }}
                                </p>

                                <!-- Companion Dynamic Form -->
                                <div 
                                    v-if="column.fields.some(f => isCompanionQuestion(f.label)) && hasCompanions"
                                    class="sm:col-span-full mt-6 space-y-6"
                                >
                                    <div 
                                        v-for="(companion, index) in companions" 
                                        :key="index"
                                        class="border rounded-lg p-4 bg-gray-50 relative"
                                    >
                                        <h3 class="font-semibold mb-4">Companion {{ index + 1 }}</h3>

                                        <button 
                                            v-if="companions.length > 1"
                                            @click="removeCompanion(index)"
                                            class="absolute top-2 right-2 text-red-500"
                                        >
                                            ✕
                                        </button>

                                        <div class="grid sm:grid-cols-2 gap-4">

                                            <!-- Family Name -->
                                            <div class="space-y-1">
                                                <label class="block font-medium">
                                                    Family Name <span class="text-red-500">*</span>
                                                </label>
                                                <InputText v-model="companion.family_name" class="w-full" />
                                            </div>

                                            <!-- Given Name -->
                                            <div class="space-y-1">
                                                <label class="block font-medium">
                                                    Given Name <span class="text-red-500">*</span>
                                                </label>
                                                <InputText v-model="companion.given_name" class="w-full" />
                                            </div>

                                            <!-- Date of Birth -->
                                            <div class="space-y-1">
                                                <label class="block font-medium">
                                                    Date of Birth <span class="text-red-500">*</span>
                                                </label>
                                                <DatePicker v-model="companion.dob" class="w-full" />
                                            </div>

                                            <!-- Relationship -->
                                            <div class="space-y-1">
                                                <label class="block font-medium">
                                                    Relationship <span class="text-red-500">*</span>
                                                </label>
                                                <Select 
                                                    v-model="companion.relationship"
                                                    :options="[
                                                        'Parent','Child','Sibling','Spouse',
                                                        'Grandparent','Grandchild','Other Relative'
                                                    ]"
                                                    class="w-full"
                                                />
                                            </div>

                                        </div>
                                    </div>

                                    <Button label="+ Add Companion" @click="addCompanion" class="w-full bg-black text-white" />
                                </div>

                                <div 
                                    v-if="column.fields.some(f => isNonTravellingFamilyQuestion(f.label)) && hasNonTravellingFamily"
                                    class="sm:col-span-full mt-6 space-y-6"
                                >

                                    <div 
                                        v-for="(member, index) in nonTravellingFamily" 
                                        :key="index"
                                        class="border rounded-lg p-4 bg-gray-50 relative"
                                    >
                                        <!-- Title -->
                                        <h3 class="font-semibold mb-4">
                                            Family Member {{ index + 1 }}
                                        </h3>

                                        <!-- Remove button -->
                                        <button 
                                            v-if="nonTravellingFamily.length > 1"
                                            @click="removeFamilyMember(index)"
                                            class="absolute top-2 right-2 text-red-500 text-lg"
                                        >
                                            ✕
                                        </button>

                                        <div class="grid sm:grid-cols-2 gap-4">

                                            <!-- Family Name -->
                                            <div class="space-y-1">
                                                <label class="block font-medium">
                                                    Family Name <span class="text-red-500">*</span>
                                                </label>
                                                <InputText v-model="member.family_name" class="w-full" />
                                            </div>

                                            <!-- Given Name -->
                                            <div class="space-y-1">
                                                <label class="block font-medium">
                                                    Given Name <span class="text-red-500">*</span>
                                                </label>
                                                <InputText v-model="member.given_name" class="w-full" />
                                            </div>

                                            <!-- Date of Birth -->
                                            <div class="space-y-1">
                                                <label class="block font-medium">
                                                    Date of Birth <span class="text-red-500">*</span>
                                                </label>
                                                <DatePicker 
                                                    v-model="member.dob" 
                                                    showIcon 
                                                    class="w-full"
                                                />
                                            </div>

                                            <!-- Relationship -->
                                            <div class="space-y-1">
                                                <label class="block font-medium">
                                                    Relationship <span class="text-red-500">*</span>
                                                </label>
                                                <Select 
                                                    v-model="member.relationship"
                                                    :options="relationshipOptions"
                                                    optionLabel="label"
                                                    optionValue="value"
                                                    class="w-full"
                                                />
                                            </div>

                                        </div>
                                    </div>

                                    <!-- Add Button -->
                                    <Button 
                                        label="+ Add Family Member" 
                                        @click="addFamilyMember" 
                                        class="w-full bg-black text-white"
                                    />
                                </div>

                                <div 
                                    v-if="column.fields.some(f => isVisaHistoryQuestion(f.label)) && hasVisaHistory"
                                    class="sm:col-span-full mt-6 space-y-6"
                                >

                                    <div 
                                        v-for="(record, index) in visaRecords" 
                                        :key="index"
                                        class="border rounded-lg p-4 bg-gray-50 relative"
                                    >
                                        <!-- Title -->
                                        <h3 class="font-semibold mb-4">
                                            Visa Record {{ index + 1 }}
                                        </h3>

                                        <!-- Remove -->
                                        <button 
                                            v-if="visaRecords.length > 1"
                                            @click="removeVisaRecord(index)"
                                            class="absolute top-2 right-2 text-red-500 text-lg"
                                        >
                                            ✕
                                        </button>

                                        <div class="grid sm:grid-cols-3 gap-4">

                                            <!-- Country -->
                                            <div class="space-y-1">
                                                <label class="block font-medium">
                                                    Country <span class="text-red-500">*</span>
                                                </label>
                                                <Select 
                                                    v-model="record.country"
                                                    :options="countries"
                                                    optionLabel="name"
                                                    optionValue="name"
                                                    filter
                                                    placeholder="Select country"
                                                    class="w-full"
                                                />
                                            </div>

                                            <!-- Visa Type -->
                                            <div class="space-y-1">
                                                <label class="block font-medium">
                                                    Visa Type <span class="text-red-500">*</span>
                                                </label>
                                                <Select 
                                                    v-model="record.visa_type"
                                                    :options="['Tourist Visa','Business Visa','Student Visa','Work Visa','Transit Visa','Visitor Visa','Other']"
                                                    placeholder="Select type"
                                                    class="w-full"
                                                />
                                            </div>

                                            <!-- Duration -->
                                            <div class="space-y-1">
                                                <label class="block font-medium">
                                                    Duration <span class="text-red-500">*</span>
                                                </label>
                                                <InputText 
                                                    v-model="record.duration" 
                                                    placeholder="e.g., 6 months"
                                                    class="w-full"
                                                />
                                            </div>

                                        </div>
                                    </div>

                                    <!-- Add Button -->
                                    <Button 
                                        label="+ Add Visa Record" 
                                        @click="addVisaRecord" 
                                        class="w-full bg-black text-white border-black"
                                    />
                                </div>

                                 <div 
                                    v-if="
                                        getFieldKey(field.label, field.type) === 'radio_travel_to_usa_canada_eu_etc_number_of_visits' &&
                                        showTravelHistory
                                    "
                                    class="sm:col-span-full mt-6 space-y-6"
                                >
                                    <div 
                                        v-for="(item, index) in travelHistory" 
                                        :key="index"
                                        class="border rounded-lg p-4 bg-gray-50 relative"
                                    >
                                        <h3 class="font-semibold mb-4">
                                            Travel Record {{ index + 1 }}
                                        </h3>

                                        <button 
                                            v-if="travelHistory.length > 1"
                                            @click="removeTravelHistory(index)"
                                            class="absolute top-2 right-2 text-red-500 text-lg"
                                        >
                                            ✕
                                        </button>

                                        <div class="grid sm:grid-cols-2 gap-4">
                                            <div>
                                                <label>Country *</label>
                                                <InputText v-model="item.country" class="w-full" />
                                            </div>

                                            <div>
                                                <label>Reason *</label>
                                                <InputText v-model="item.reason" class="w-full" />
                                            </div>

                                            <div>
                                                <label>Entry Date *</label>
                                                <DatePicker v-model="item.entry_date" class="w-full" />
                                            </div>

                                            <div>
                                                <label>Exit Date *</label>
                                                <DatePicker v-model="item.exit_date" class="w-full" />
                                            </div>
                                        </div>
                                    </div>

                                    <Button 
                                        label="+ Add More" 
                                        @click="addTravelHistory" 
                                        class="w-full bg-black text-white"
                                    />
                                </div>
                            </div>
                    </div>
                </div>
            </section>

            <!-- Add A Default Checkbox which is checked and it only for readonly and in the text it will say by submit thi sform you accept our privacy and terms -->
            <div class="border-t pt-4 mt-6 text-sm text-gray-700">

                <div class="flex items-start gap-3">
                    
                    <!-- Checkbox -->
                    <input 
                        type="checkbox" 
                        id="accept_terms" 
                        checked 
                        disabled 
                        class="mt-1 accent-black"
                    />

                    <!-- Text -->
                    <div class="leading-relaxed">
                        By submitting this form, you agree to our
                        <span class="inline-flex flex-wrap gap-1">
                            <template v-for="(page, index) in policyPages" :key="index">
                                <a 
                                    :href="page.url" 
                                    target="_blank"
                                    class="text-blue-600 hover:text-blue-800 hover:underline font-medium transition"
                                >
                                    {{ page.title }}
                                </a>

                                <span v-if="index < policyPages.length - 2">,</span>
                                <span v-else-if="index === policyPages.length - 2">and</span>
                            </template>
                        </span>.
                    </div>

                </div>

            </div>

            <!-- Submit -->
            <Button @click="submitForm" label="Continue" size="large" severity="contrast" class="w-full"
                v-if="formData?.length" />
        </div>

        <!-- Right: Uploaded Images -->
        <div v-if="!isUSA" class="hidden sm:block w-full pl-6 space-y-6 sm:sticky sm:top-0">

            <h3 class="text-xl font-semibold mb-0">Uploaded Documents</h3>
            <p class="text-sm text-gray-600 mb-4">
                Please review the photos and documents you have submitted. If you need to change any, please go back to
                the form.
            </p>
            <section v-if="!isVisaOnArrivalCountry">
                <h2 class="font-semibold mb-2">Photo submitted</h2>
                <div class="w-40 h-40 rounded-lg bg-gray-200 border border-gray-300 overflow-hidden">
                    <img v-if="profileImage" :src="profileImage" alt="Submitted photo"
                        class="w-full h-full object-cover rounded-lg" />
                </div>
            </section>

            <section>
                <h2 class="font-semibold mb-2">Passport submitted</h2>
                <div class="flex flex-col sm:flex-row gap-4">
                    <div class="w-1/2">
                        <span class="block text-sm mb-1">Front</span>
                        <div class="w-40 h-40 rounded-lg bg-gray-200 border border-gray-300 overflow-hidden">
                            <img v-if="passportFront" :src="passportFront" alt="Passport front"
                                class="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                    <div class="w-1/2">
                        <span class="block text-sm mb-1">Back</span>
                        <div class="w-40 h-40 rounded-lg bg-gray-200 border border-gray-300 overflow-hidden">
                            <img v-if="passportBack" :src="passportBack" alt="Passport back"
                                class="w-full h-full object-cover rounded-lg" />
                        </div>
                    </div>
                </div>
            </section>
            <h4 class="text-xl font-semibold mb-2">Applying For</h4>
            <ul>
                <li>
                    <b>Country:</b> {{ country.name }}
                </li>
                <li class="capitalize">
                    <b>Visa Type:</b> {{ application.visa_type }}
                </li>
                <li>
                    <b>Visa Fee:</b> {{ application.currency == 'INR' ? '₹' : '$' }} {{ country.visa_fee }}
                </li>
                <li>
                    <b>Service Fee:</b> {{ application.currency == 'INR' ? '₹' : '$' }} {{ country.service_fee }}
                </li>
                <li>
                    <b>Total Amount:</b> {{ application.currency == 'INR' ? '₹' : '$' }} {{ application.payment_amount }}
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useForm, usePage } from '@inertiajs/vue3';
import { useToast } from 'primevue';
import { reactive } from 'vue';
import applicationRoute from '../../../../routes/application';
import { inject } from 'vue';
import countryUrl from '../../../../routes/ajax/countries';
import MultiSelect from 'primevue/multiselect';

const NextStep = inject('NextStep') as (key: string) => void;
const currentStep = inject('currentStep') as any;
const passportFrontResponse = ref<any>(null);
const policyPages = computed(() => {
    return usePage().props.policyPages as any[];
});

const toast = useToast();

const usaStepForced = ref(false);

const DEFAULT_STEPS = [
    { key: 'photo', label: 'Photo' },
    { key: 'passport', label: 'Passport' },
    { key: 'review', label: 'Review' },
    { key: 'checkout', label: 'Checkout' },
    { key: 'thankyou', label: 'Thank You' },
];


const USA_STEPS = [
    { id: 1, key: 'review', label: 'Review' },
    { id: 2, key: 'checkout', label: 'Checkout' },
    { id: 3, key: 'thankyou', label: 'Thank You' },
];

const isUSA = computed(() => {
    return country.value?.name === 'United States of America (USA)';
});

const isFieldFilled = (field: any) => {
    const key = getFieldKey(field.label, field.type);
    const value = formValues[key];

    if (Array.isArray(value)) {
        return value.length > 0;
    }

    return value !== null && value !== undefined && value !== '';
};

const VISA_ON_ARRIVAL_COUNTRIES = [
    'Turkmenistan',
    'Kazakhstan',
    'Russia',
    'American Samoa',
    'Niue',
    'Cook Islands',
    'French Polynesia',
    'North Korea',
    'Micronesia',
    'Palau',
    'Turkiye',
    'Marshall Islands',
    'Nauru',
    'Tuvalu',
    'Kiribati',
    'Solomon Islands',
    'Papua New Guinea',
    'Mongolia',
    'Tonga',
    'Vanuatu',
    'Samoa',
    'Fiji',
    'Timor-Leste',
    'Bhutan',
    'Nepal',
    'Bangladesh',
    'Macau',
    'Maldives',
    'Myanmar',
    'Sri Lanka',
    'Hong Kong',
    'Australia',
    'South Korea',
    'Japan',
    'China',
    'Philippines',
    'Brunei',
    'Indonesia',
    'Taiwan',
    'New Zealand',
    'Malaysia',
    'Thailand',
];

const isVisaOnArrivalCountry = computed(() => {
    return VISA_ON_ARRIVAL_COUNTRIES.includes(country.value?.name);
});

const activeSteps = computed(() => {

    if (isUSA.value) {
        return USA_STEPS;
    }

    if (isVisaOnArrivalCountry.value) {
        // remove Photo step only
        return DEFAULT_STEPS.filter(step => step.key !== 'photo');
    }

    return DEFAULT_STEPS;
});


const isGroupTravel = computed(() => {
    return formValues['radio_travelling_as_part_of_a_group'] === 'Yes';
});

const goToStepByKey = (key: string) => {
    NextStep(key); // ✅ directly pass key
};

const onFileChange = (event: Event, field: any) => {
    const target = event.target as HTMLInputElement;
    const key = getFieldKey(field.label, field.type);

    if (target.files && target.files.length > 0) {
        const file = target.files[0];
        formValues[key] = file;

        if (filePreviews[key]) {
            URL.revokeObjectURL(filePreviews[key]!);
        }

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
    const key = getFieldKey(field.label, field.type);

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
const props = defineProps<{
    profileImage?: string;
    passportFront?: string;
    passportBack?: string;
    passportFrontResponse?: { type: string; card_no: string; issuer: string; date_of_expiry: string; first_name: string; last_name: string; date_of_birth: string } | null;
}>();

const formData = computed(() => {
    return usePage().props.form as any[];
});
const application = computed(() => {
    return usePage().props.application as any;
});
const isBusinessVisa = computed(() => {
    return application.value?.visa_type === 'business';
});
const isTouristVisa = computed(() => {
    return application.value?.visa_type === 'tourist';
});
const country = computed(() => {
    return usePage().props.country as any;
});

const minTravelDate = computed(() => {

    const processingTime = country.value?.processing_time || '';

    // extract highest number from strings like:
    // "3-5 days"
    // "5 days"
    // "7-10 working days"

    const numbers = processingTime.match(/\d+/g);

    let maxDays = 0;

    if (numbers && numbers.length) {
        maxDays = Math.max(...numbers.map(Number));
    }

    const date = new Date();

    date.setHours(0, 0, 0, 0);

    date.setDate(date.getDate() + maxDays);

    return date;
});

const formValues = useForm<Record<string, string | number | boolean | File | null | Array<any>>>({});
const errors = ref<Record<string, string>>({});

const getFieldKey = (label: string, sectionType: string): string => {
    const labelKey = label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    return sectionType ? `${sectionType}_${labelKey}` : labelKey;
};

const getFieldId = (label: string, sectionIndex: number, columnIndex: number, fieldIndex: number, sectionType: string) => {
    return `${getFieldKey(label, sectionType)}_${sectionIndex}_${columnIndex}_${fieldIndex}`;
};

// Compute column span based on layout and number of columns
const getColSpan = (layout: number, columnsLength: number): number => {
    return Math.floor(layout / columnsLength) || 1;
};

const startProcess = computed(() => {
    return formValues['radio_start_process'] ?? null;
});

const applicationProcess = computed(() => {
    return formValues['radio_application_process'];
});

const ds160Creation = computed(() => {
    return formValues['radio_ds160_application_creation'];
});

const submittedDS160 = computed(() => {
    return formValues['radio_submitted_ds160_appliction'];
});

const shouldShowUSAField = (fieldLabel: string): boolean => {
    if (!isUSA.value) return true;

    const label = fieldLabel.trim().toLowerCase();

    // Always show email and contact fields
    if (
        label.includes('email') ||
        label.includes('contact')
    ) {
        return true;
    }

    // Always show Start Process
    if (label.includes('start process')) return true;

    // If Start Process not selected → hide everything else
    if (!startProcess.value) return false;

    if (startProcess.value === 'Only For Early Appointment') {
        return (
            label.includes('preferred slot') ||
            label.includes('preferred location') ||

            label.includes('username') ||

            label.includes('new password') ||
            label.includes('confirm new password') ||

            label.includes('sq1') ||
            label.includes('answer to sq1') ||

            label.includes('sq2') ||
            label.includes('answer to sq2') ||

            label.includes('sq3') ||
            label.includes('answer to sq3')
        );
    }

    if (startProcess.value === 'For Complete Process') {

        if (label.includes('application process')) return true;

        if (!applicationProcess.value) return false;

        if (applicationProcess.value === 'US Fresh Application') {
            return (
                label.includes('passport front') ||
                label.includes('passport back') ||
                label.includes('email') ||
                label.includes('contact')
            );
        }

        if (applicationProcess.value === 'DS160 Application Creation & Filling') {

            if (label.includes('ds160 application creation')) return true;

            if (!ds160Creation.value) return false;

            if (ds160Creation.value === 'New') {
                return (
                    label.includes('passport front') ||
                    label.includes('passport back') ||
                    label.includes('delivery address') ||
                    label.includes('contact')
                );
            }

            if (ds160Creation.value === 'Already Filled') {

                if (label.includes('submitted ds160')) return true;

                if (!submittedDS160.value) return false;

                if (submittedDS160.value === 'Yes') {
                    return (
                        label.includes('ds160 no') ||
                        label.includes('passport front') ||
                        label.includes('passport back') ||
                        label.includes('delivery address') ||
                        label.includes('contact')
                    );
                }

                return false;
            }
        }

        if (applicationProcess.value?.includes('Dropbox')) {
            return (
                label.includes('passport front') ||
                label.includes('passport back') ||
                label.includes('visa copy') ||
                label.includes('email') ||
                label.includes('contact')
            );
        }
    }

    return false; // ✅ VERY IMPORTANT
};


const isFieldRequired = (field: any): boolean => {

    // USA → required only if visible
    if (isUSA.value) {
        return shouldShowUSAField(field.label);
    }

    // ALL other countries → use backend required flag
    return !!field.required;
};


const countries = ref([]);

onMounted(async () => {
    if (
        isBusinessVisa.value &&
        formValues.hasOwnProperty('radio_do_you_have_invitation_letter') &&
        !formValues['radio_do_you_have_invitation_letter']
    ) {
        formValues['radio_do_you_have_invitation_letter'] = 'Yes';
    }

    if (formData.value) {
        formData.value.forEach((section) => {
            section.columns.forEach((column: { fields: any[]; }) => {
                column.fields.forEach((field: { label: string; type: string; }) => {
                    const key = getFieldKey(field.label, field.type);
                    if (!(key in formValues)) {
                        formValues[key] =
                            field.type === 'multipleCountry'
                                ? []
                                : field.type === 'checkbox'
                                    ? []
                                    : '';
                    }
                });
            });
        });


        // Prefill existing application form data
        if (application.value?.form_data?.length) {

            application.value.form_data.forEach((section) => {

                section.columns?.forEach((column) => {

                    column.fields?.forEach((field) => {

                        const key = getFieldKey(field.label, field.type);

                        let value = field.value ?? '';

                        // Convert dates for PrimeVue DatePicker
                        if (
                            field.type === 'date' ||
                            field.type === 'dob' ||
                            field.type === 'passportExpiry' ||
                            field.type === 'datetime'
                        ) {
                            value = value ? new Date(value) : null;
                        }

                        // Multiple Country
                        if (field.type === 'multipleCountry') {
                            value = Array.isArray(value) ? value : [];
                        }

                        // Checkbox
                        if (field.type === 'checkbox') {
                            value = Array.isArray(value) ? value : [];
                        }

                        formValues[key] = value;
                    });

                });

            });

            console.log('Prefilled form values:', formValues);
        }

        // Prefill guest applicant info
        if (application.value?.is_guest) {

            formValues['applicant_name'] =
                application.value.applicant_name ?? '';

            formValues['applicant_email'] =
                application.value.applicant_email ?? '';

            formValues['applicant_phone'] =
                application.value.applicant_phone ?? '';
        }
    }
    // Fetch countries if not already provided
    if (!countries.value.length) {
        // use api to fetch countries
        countries.value = await fetchCountries();
    }
    if (isUSA.value && !('radio_start_process' in formValues)) {
        formValues['radio_start_process'] = '';
    }
});

const hasTravelledToAustralia = computed(() => {
    return formValues['radio_has_the_applicant_previously_travelled_to_australia'] === 'Yes';
});

const hasAppliedAustraliaVisa = computed(() => {
    return formValues['radio_has_the_applicant_previously_applied_for_an_australian_visa'] === 'Yes';
});

const isCompanionQuestion = (label: string) => {
    return label?.toLowerCase().includes('are there other people travelling with you');
};

const hasCompanions = computed(() => {
    return formValues['radio_are_there_other_people_travelling_with_you'] === 'Yes';
});

const companions = ref([
    {
        family_name: '',
        given_name: '',
        dob: '',
        relationship: ''
    }
]);

const addCompanion = () => {
    companions.value.push({
        family_name: '',
        given_name: '',
        dob: '',
        relationship: ''
    });
};

const removeCompanion = (index: number) => {
    companions.value.splice(index, 1);
};

const nonTravellingFamily = ref([
    {
        family_name: '',
        given_name: '',
        dob: '',
        relationship: ''
    }
]);

const hasNonTravellingFamily = computed(() => {
    return formValues['radio_do_you_have_family_members_not_travelling_with_you'] === 'Yes';
});

const isNonTravellingFamilyQuestion = (label: string) => {
    return label?.toLowerCase().includes('family members not travelling with you');
};

const addFamilyMember = () => {
    nonTravellingFamily.value.push({
        family_name: '',
        given_name: '',
        dob: '',
        relationship: ''
    });
};

const removeFamilyMember = (index: number) => {
    nonTravellingFamily.value.splice(index, 1);
};

const relationshipOptions = [
    { label: 'Select relationship', value: '' },
    { label: 'Parent', value: 'Parent' },
    { label: 'Child', value: 'Child' },
    { label: 'Sibling', value: 'Sibling' },
    { label: 'Spouse', value: 'Spouse' },
    { label: 'Grandparent', value: 'Grandparent' },
    { label: 'Grandchild', value: 'Grandchild' },
    { label: 'Other Relative', value: 'Other Relative' }
];

const employmentStatus = computed(() => {
    return formValues['select_employment_status'];
});

const shouldShowEmploymentField = (label: string) => {
    const status = employmentStatus.value;
    const l = label.toLowerCase();

    if (!status) return false;

    // Job Title
    if (l.includes('job title')) {
        return status !== 'Unemployed' && status !== 'Student';
    }

    // Annual Income
    if (l.includes('annual income')) {
        return status !== 'Unemployed' && status !== 'Student';
    }

    // Unemployment Reason
    if (l.includes('unemployment reason')) {
        return status === 'Unemployed';
    }
    // EMPLOYED
    if (status === 'Employed') {
        return (
            l.includes('occupation') ||
            l.includes('job role') ||
            l.includes('organization name') ||
            l.includes('start date') ||
            l.includes('contact number') ||
            l.includes('organization address') ||
            l.includes('organization email')
        );
    }

    // SELF EMPLOYED
    if (status === 'Self-Employed') {
        return (
            l.includes('occupation') ||
            l.includes('job role') ||
            l.includes('business name') ||
            l.includes('start date') ||
            l.includes('contact number') ||
            l.includes('organization address') ||
            l.includes('organization email')
        );
    }

    // STUDENT
    if (status === 'Student') {
        return (
            l.includes('course') ||
            l.includes('program') ||
            l.includes('college') ||
            l.includes('school') ||
            l.includes('enrollment date') ||
            l.includes('contact number') ||
            l.includes('institution address') ||
            l.includes('institution email')
        );
    }

    return false;
};

const shouldShowJobField = (label: string) => {
    const status = employmentStatus.value;
    const l = label.toLowerCase();

    if (!status) return false;

    // EMPLOYED
    if (status === 'Employed') {
        return (
            l.includes('job title') ||
            l.includes('annual income')
        );
    }

    // STUDENT
    if (status === 'Student') {
        return false;
    }

    // UNEMPLOYED
    if (status === 'Unemployed') {
        return (
            l.includes('unemployment reason')
        );
    }

    // SELF EMPLOYED
    if (status === 'Self-employed') {
        return (
            l.includes('job title') ||
            l.includes('annual income')
        );
    }
    // RETIRED
    if (status === 'Retired') {
        return (
            l.includes('job title') ||
            l.includes('annual income')
        );
    }


    return false;
};

const financialSupportType = computed(() => {
    return formValues['select_financial_support_type'];
});

const shouldShowField = (field: any, section: any) => {
    const label = field.label.toLowerCase();
    const key = getFieldKey(field.label, field.type);
    const heading = section.heading?.toLowerCase() || '';

    // USA logic first
    if (!shouldShowUSAField(field.label)) return false;

    // ✅ Sponsor fields
    if (
        key === 'text_sponsor_name' ||
        key === 'select_relationship'
    ) {
        return shouldShowFinancialField(field.label);
    }
    
    if (
        key === 'text_financial_sponsor_name' ||
        key === 'text_sponsor_relationship'
    ) {
        return hasSponsor.value;
    }

    if (key === 'text_savings_amount_gbp') {
        return hasSavings.value;
    }

    if (key === 'nationality_other_nationality') {
        return shouldShowOtherNationalityField(field.label);
    }

    if (key === 'nationality_father_s_other_nationality') {
        return shouldShowFatherOtherNationalityField();
    }

    if (key === 'nationality_mother_s_other_nationality') {
        return shouldShowMotherOtherNationalityField();
    }

    // UK TRAVEL HISTORY LOGIC

    if (
        label.includes('previous travel date') ||
        label.includes('previous visa type')
    ) {
        return hasTravelledUK.value;
    }

    // GROUP LOGIC (FINAL FIX)

    const groupValue = formValues['radio_travelling_as_part_of_a_group'];

    // ❌ Default → hide both
    if (!groupValue) {
        if (
            label.includes('travelling with others') ||
            label.includes('group details')
        ) {
            return false;
        }
    }

    // If YES → show group details, hide others
    if (groupValue === 'Yes') {
        if (label.includes('travelling with others')) return false;
        if (label.includes('group details')) return true;
    }

    // If NO → show travelling with others, hide group details
    if (groupValue === 'No') {
        if (label.includes('travelling with others')) return true;
        if (label.includes('group details')) return false;
    }

    const groupTravellingWithOthers = formValues['radio_travelling_with_others'];

    // ❌ Default → hide both
    if (!groupTravellingWithOthers) {
        if (
            label.includes('companion name') ||
            label.includes('companion relationship')
        ) {
            return false;
        }
    }

    // If YES → show companion name and relationship
    if (groupTravellingWithOthers === 'Yes') {
        if (label.includes('companion name')) return true;
        if (label.includes('companion relationship')) return true;
    }

    // If NO → Hide companion name and relationship
    if (groupTravellingWithOthers === 'No') {
        if (label.includes('companion name')) return false;
        if (label.includes('companion relationship')) return false;
    }

    if (
        label.includes("family member's name") ||
        label.includes('relationship') ||
        label.includes('status in uk')
    ) {
        return shouldShowUKFamilyField(field.label, section);
    }

    if (
        key === 'radio_travel_to_usa_canada_eu_etc_number_of_visits'
    ) {
        return formValues['radio_travelled_to_other_countries'] === 'Yes';
    }

    if (key === 'file_invitation_letter') {
        return formValues['radio_do_you_have_invitation_letter'] === 'Yes';
    }

    // ✅ ONLY apply employment logic for this section
    if (heading.includes('professional') || heading.includes('educational')) {

        if (
            label.includes('occupation') ||
            label.includes('organization') ||
            label.includes('business') ||
            label.includes('course') ||
            label.includes('college') ||
            label.includes('school') ||
            label.includes('institution') ||
            label.includes('start date') ||
            label.includes('enrollment date') ||
            label.includes('contact number')
        ) {
            return shouldShowEmploymentField(field.label);
        }
    }

    if (heading.includes('employment details')) {

        if (
            label.includes('job title') ||
            label.includes('annual income') ||
            label.includes('unemployment reason')
        ) {
            return shouldShowJobField(field.label);
        }
    }

    if (
        label.includes('reason for refusal') ||
        label.includes('reason for cancellation') ||
        label.includes('country where it happened') ||
        label.includes('date of decision') ||
        label.includes('supporting explanation')
    ) {
        return shouldShowOutcomeField(field.label);
    }

    // ✅ Thailand Accommodation
    if (
        label.includes('if other') &&
        heading.includes('accommodation')
    ) {
        return formValues['select_type_of_accommodation_in_thailand'] === 'Others';
    }

    // ✅ Travel Information (Purpose of Travel)
    if (
        label.includes('if other') &&
        heading.includes('travel')
    ) {
        return formValues['select_purpose_of_travel'] === 'Other';
    }

    // Kenya previous stay date
    if (
        label.includes('date of previous stay in kenya')
    ) {
        return formValues['radio_have_you_ever_visited_kenya_before'] === 'Yes';
    }

    return true;
};

const shouldShowFinancialField = (label: string) => {
    const type = financialSupportType.value;

    // ❗ Default → HIDE
    if (type !== 'Supported by Another Person') {
        return false;
    }

    return true;
};

const hasVisaHistory = computed(() => {
    return formValues['radio_has_the_applicant_held_or_currently_holds_a_visa_for_australia_or_any_other_country'] === 'Yes';
});

const isVisaHistoryQuestion = (label: string) => {
    return label?.toLowerCase().includes('held or currently holds a visa');
};

const visaRecords = ref([
    {
        country: '',
        visa_type: '',
        duration: ''
    }
]);

const addVisaRecord = () => {
    visaRecords.value.push({
        country: '',
        visa_type: '',
        duration: ''
    });
};

const removeVisaRecord = (index: number) => {
    visaRecords.value.splice(index, 1);
};

const applicationOutcome = computed(() => {
    return formValues['select_outcome_of_the_application'];
});

const shouldShowOutcomeField = (label: string) => {
    const outcome = applicationOutcome.value;
    const l = label.toLowerCase();

    if (!outcome) return false;

    // REFUSED
    if (outcome === 'Refused') {
        return (
            l.includes('reason for refusal') ||
            l.includes('country where it happened') ||
            l.includes('date of decision') ||
            l.includes('supporting explanation')
        );
    }

    // CANCELLED
    if (outcome === 'Cancelled') {
        return (
            l.includes('reason for cancellation') ||
            l.includes('country where it happened') ||
            l.includes('date of decision') ||
            l.includes('supporting explanation')
        );
    }

    return false;
};

const hasOtherNationality = computed(() => {
    return formValues['radio_do_you_hold_another_country_nationality'] === 'Yes';
});

const shouldShowOtherNationalityField = (label: string) => {
    const l = label.toLowerCase();

    if (!hasOtherNationality.value) return false;

    return l.includes('other nationality');
};

const shouldShowFatherOtherNationalityField = () => {
    return formValues['radio_has_he_always_had_the_same_nationality'] === 'No';
};

const shouldShowMotherOtherNationalityField = () => {
    return formValues['radio_has_she_always_had_the_same_nationality'] === 'No';
};

const hasFamilyInUK = computed(() => {
    return formValues['radio_do_you_have_family_in_uk'] === 'Yes';
});

const shouldShowUKFamilyField = (label: string, section: any) => {
    const l = label.toLowerCase();
    const heading = section.heading?.toLowerCase() || '';

    // ❗ Only apply for Parent Details section
    if (!heading.includes('family in uk')) return true;

    // ❗ If not selected Yes → hide
    if (!hasFamilyInUK.value) return false;

    return (
        l.includes("family member's name") ||
        l.includes('relationship') ||
        l.includes('status in uk')
    );
};

const hasSponsor = computed(() => {
    return formValues['radio_do_you_have_sponsor'] === 'Yes';
});

const hasSavings = computed(() => {
    return formValues['radio_do_you_have_savings_or_other_income'] === 'Yes';
});

const hasTravelHistory = computed(() => {
    return String(formValues['radio_travelled_to_other_countries']) === 'Yes';
});

const showTravelHistory = computed(() => {
    const value = formValues['radio_travel_to_usa_canada_eu_etc_number_of_visits'];

    return ['1', '2-5', '6+'].includes(String(value));
});

const travelHistory = ref([
    {
        country: '',
        reason: '',
        entry_date: '',
        exit_date: ''
    }
]);

const addTravelHistory = () => {
    travelHistory.value.push({
        country: '',
        reason: '',
        entry_date: '',
        exit_date: ''
    });
};

const removeTravelHistory = (index: number) => {
    travelHistory.value.splice(index, 1);
};

const hasTravelledUK = computed(() => {
    return formValues['radio_travelled_uk_before'] === 'Yes';
});

watch(
    () => formValues['radio_has_he_always_had_the_same_nationality'],
    (value) => {
        if (value === 'Yes') {
            formValues['select_father_s_other_nationality'] = '';
        }
    }
);

watch(
    () => formValues['radio_has_she_always_had_the_same_nationality'],
    (value) => {
        if (value === 'Yes') {
            formValues['select_mother_s_other_nationality'] = '';
        }
    }
);

watch(
    () => formValues['radio_travelled_uk_before'],
    (value) => {
        if (value === 'No') {
            formValues['date_previous_travel_date'] = '';
            formValues['select_previous_visa_type'] = '';
        }
    }
);

watch(
    () => formValues['radio_travelling_as_part_of_a_group'],
    (value) => {
        if (value === 'Yes') {
            formValues['radio_are_there_other_people_travelling_with_you'] = '';
            companions.value = [{
                family_name: '',
                given_name: '',
                dob: '',
                relationship: ''
            }];
        }

        if (value === 'No') {
            // Optional: clear group-related data if you store it
        }
    }
);

watch(
    () => formValues['radio_travelled_to_other_countries'],
    (value) => {
        if (value === 'No') {
            travelHistory.value = [{
                country: '',
                reason: '',
                entry_date: '',
                exit_date: ''
            }];
        }
    }
);

watch(() => props.passportFrontResponse, (newValue) => {
    if (newValue) {
        passportFrontResponse.value = newValue;
        fetchPrefillData();
    }
}, { immediate: true });

watch(
    () => formValues['radio_do_you_have_invitation_letter'],
    (value) => {
        if (value === 'No') {
            formValues['file_invitation_letter'] = null;
        }
    }
);

watch(
    () => formValues['radio_other_information'],
    (value) => {
        if (value !== 'Other') {
            formValues['textarea_reason'] = '';
        }
    }
);

watch(
    () => formValues['radio_are_there_other_people_travelling_with_you'],
    (value) => {
        if (value === 'No') {
            companions.value = [{
                family_name: '',
                given_name: '',
                dob: '',
                relationship: ''
            }];
        }
    }
);

// watch(
//     [() => country.value, () => currentStep?.value],
//     async ([countryVal, step]) => {
//         if (!countryVal) return;
//         if (!isUSA.value) return;
//         if (usaStepForced.value) return;

//         // Parent always initializes step = 1 (Photo)
//         if (step === 1) {
//             usaStepForced.value = true;

//             // wait for parent render cycle
//             await Promise.resolve();

//             goToStepByKey('review');
//         }
//     },
//     { immediate: true }
// );



const fetchPrefillData = async () => {
    passportFrontResponse.value = props.passportFrontResponse || null;
    /*
    Example Data:
    {"type":"Passport","card_no":"ZA141980","issuer":"India","date_of_expiry":"2035-06-09","first_name":"AJIT KUMAR","last_name":"BEHERA","date_of_birth":"1979-07-14","gender":"Male","personal_number":"2075145673325","nationality":"India"}
    */
    if (passportFrontResponse.value) {
        let data = passportFrontResponse.value;
        const mapping: Record<string, any> = {
            'firstName': data.first_name,
            'lastName': data.last_name,
            'gender':
                data.gender?.toUpperCase() === 'M'
                    ? 'male'
                    : data.gender?.toUpperCase() === 'F'
                        ? 'female'
                        : 'other',
            'passportNumber': data.card_no,
            'nationality': data.nationality,
            'passportExpiry': data.date_of_expiry ? new Date(data.date_of_expiry) : '',
            'dob': data.date_of_birth ? new Date(data.date_of_birth) : '',
        };

        console.log('Mapping passport data:', mapping);

        console.log('response data:', data);

        formData.value.forEach((section) => {
            section.columns.forEach((column: { fields: any[] }) => {
                column.fields.forEach((field: { label: string; type: string }) => {
                    const key = getFieldKey(field.label, field.type);
                    const label = field.label.toLowerCase(); 

                    // ❗ Skip non-applicant fields
                    if (
                        label.includes('father') ||
                        label.includes('mother') ||
                        label.includes('partner') ||
                        label.includes('spouse')
                    ) {
                        return;
                    }

                    // ✅ DOB (already fixed)
                    if (field.type === 'dob') {
                        if (label.includes('date of birth')) {
                            formValues[key] = new Date(data.date_of_birth);
                        }
                        return;
                    }

                    // ✅ Passport Number (ONLY applicant)
                    if (field.type === 'passportNumber') {
                        if (label.includes('passport number')) {
                            formValues[key] = data.card_no;
                        }
                        return;
                    }

                    /**
                     * PLACE OF BIRTH
                     */
                    if (
                        label.includes('place of birth') ||
                        label.includes('birth of place')
                    ) {
                        if (data.place_of_birth) {
                            formValues[key] = data.place_of_birth;
                        }

                        return;
                    }

                    /**
                     * DATE OF ISSUE
                     */
                    if (
                        label.includes('date of issue') ||
                        label.includes('issue date')
                    ) {
                        if (data.date_of_issue) {
                            formValues[key] = new Date(data.date_of_issue);
                        }

                        return;
                    }

                    /**
                     * PLACE OF ISSUE
                     */
                    if (
                        label.includes('place of issue')
                    ) {
                        if (data.place_of_issue) {
                            formValues[key] = data.place_of_issue;
                        }

                        return;
                    }

                    /**
                     * NATIONALITY
                     */
                    if (label.includes('nationality')) {
                        const matchedCountry = countries.value.find(
                            (c: any) =>
                                c.name.toLowerCase().trim() ===
                                String(data.nationality).toLowerCase().trim()
                        );

                        if (matchedCountry) {
                            formValues[key] = matchedCountry.name;
                        }

                        return;
                    }

                    if (mapping.hasOwnProperty(field.type) && mapping[field.type] !== undefined && mapping[field.type] !== null && mapping[field.type] !== '') {
                        console.log(`Prefilling ${field.label} (${field.type}) with value:`, mapping[field.type]);
                        formValues[key] = mapping[field.type];
                    }
                });
            });
        });

    }
}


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

const isSectionVisible = (section: any) => {
    const heading = section.heading?.toLowerCase() || '';

    if (heading.includes('australia travel details')) {
        return hasTravelledToAustralia.value;
    }

    if (heading.includes('visa application details')) {
        return hasAppliedAustraliaVisa.value;
    }

    return true;
};

const submitForm = async () => {
    errors.value = {};

    const payload = formData.value.map((section) => ({
        heading: section.heading,
        columns: section.columns.map((column: { fields: any[] }) => ({
            fields: column.fields.map((field: {
                // @ts-ignore
                [x: string]: never[]; label: string; required: any; type: string
            }) => {
                const key = getFieldKey(field.label, field.type);
                const value = formValues[key];

                const isVisible = isSectionVisible(section) && shouldShowField(field, section);
                const required = isFieldRequired(field);

                const newPassword = formValues['text_new_password'];
            const confirmPassword = formValues['text_confirm_new_password'];

            if (newPassword) {

                // 8-16 chars and 3 of 4 rules
                const passwordRegex =
                    /^(?=.{8,16}$)(?:(?=(?:.*[a-z]))(?=(?:.*[A-Z]))(?=(?:.*\d))|(?=(?:.*[a-z]))(?=(?:.*[A-Z]))(?=(?:.*[@#$%^&*\-_\+=\[\]{}|\\:'",?/`~();.]))|(?=(?:.*[a-z]))(?=(?:.*\d))(?=(?:.*[@#$%^&*\-_\+=\[\]{}|\\:'",?/`~();.]))|(?=(?:.*[A-Z]))(?=(?:.*\d))(?=(?:.*[@#$%^&*\-_\+=\[\]{}|\\:'",?/`~();.]))).*$/;

                if (!passwordRegex.test(String(newPassword))) {

                    errors.value['text_new_password'] =
                        'Password must be 8-16 characters and include at least 3 of these: uppercase, lowercase, number, special character';

                    toast.add({
                        severity: 'error',
                        summary: 'Weak Password',
                        detail:
                            'Password must be 8-16 characters and include at least 3 of these: uppercase, lowercase, number, special character.',
                        life: 5000
                    });

                    return;
                }

                // Confirm password match
                if (newPassword !== confirmPassword) {

                    errors.value['text_confirm_new_password'] =
                        'Confirm password must match new password';

                    toast.add({
                        severity: 'error',
                        summary: 'Password Mismatch',
                        detail:
                            'New password and confirm password must be same.',
                        life: 4000
                    });

                    return;
                }
            }

                if (isVisible && required && !value) {
                    errors.value[key] = `${field.label} is required`;
                }

                if (field.type === 'email') {
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (value && typeof value === 'string' && !emailPattern.test(value)) {
                        errors.value[key] = 'Invalid email format';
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

    console.log('Form payload:', payload);

    // validate the applicant information if the user is a guest
    if (application.value.is_guest) {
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

        // Validate phone number format
        const phonePattern = /^[6-9]\d{9}$/;

        // Applicant phone
        if (
            formValues.applicant_phone &&
            !phonePattern.test(String(formValues.applicant_phone))
        ) {
            errors.value.applicant_phone =
                'Phone number must be 10 digits and start with 6-9';
        }

        // Contact number
        if (
            formValues.contact_number &&
            !phonePattern.test(String(formValues.contact_number))
        ) {
            errors.value.contact_number =
                'Contact number must be 10 digits and start with 6-9';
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
    if (application.value.is_guest) {
        form.applicant_name = typeof formValues['applicant_name'] === 'string' ? formValues['applicant_name'] : null;
        form.applicant_email = typeof formValues['applicant_email'] === 'string' ? formValues['applicant_email'] : null;
        form.applicant_phone = typeof formValues['applicant_phone'] === 'string' ? formValues['applicant_phone'] : null;
    }

    if (!isUSA.value) {
        form.passportFront = await toFile(props.passportFront ?? null, 'passport_front.jpg', 'image/jpeg');
        form.passportBack = await toFile(props.passportBack ?? null, 'passport_back.jpg', 'image/jpeg');
        form.profileImage = await toFile(props.profileImage ?? null, 'profile_image.jpg', 'image/jpeg');
    } else {
        form.passportFront = null;
        form.passportBack = null;
        form.profileImage = null;
    }

    // ✅ FIXED VERSION
    if (hasTravelHistory.value) {
        payload.push({
            heading: 'Travel History',
            columns: [
                {
                    fields: [
                        {
                            type: 'travel_history',
                            label: 'Travel History',
                            value: travelHistory.value // ✅ FULL ARRAY
                        }
                    ]
                }
            ]
        });
    }
    form.formData = payload;
    // BEFORE form.post()

    if (
        isBusinessVisa.value &&
        formValues['radio_do_you_have_invitation_letter'] === 'Yes' &&
        !formValues['file_invitation_letter']
    ) {
        errors.value['file_invitation_letter'] = 'Invitation Letter is required';
    }

    if (
        isTouristVisa.value &&
        formValues['radio_other_information'] === 'Other' &&
        !formValues['textarea_reason']
    ) {
        errors.value['textarea_reason'] = 'Reason is required';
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

    const confirmed = window.confirm(
        'Please recheck all details before submitting your application. Once submitted, some information may not be editable.\n\nDo you want to continue?'
    );

    if (!confirmed) {
        return;
    }


    form.post(applicationRoute.url({ applicationToken: application.value.token }), {
        preserveScroll: true,
        onSuccess: () => {
            toast.add({
                severity: 'success',
                summary: 'Form Submitted',
                detail: 'Your application has been submitted successfully.',
                life: 3000,
                group: 'br',
            });
            goToStepByKey('checkout');
        },
        onError: (errors) => {
            console.error('Form submission errors:', errors);
            toast.add({
                severity: 'error',
                summary: 'Submission Error',
                detail: 'There was an error submitting your application. Please try again.',
                life: 3000,
                group: 'br',
            });
        },
    });

    console.log('Form submitted with payload:', payload);


};

const toFile = async (input: string | null, filename: string, mimeType: string): Promise<File | null> => {
    if (!input) return null;

    // If input is a base64 data URL
    if (input.startsWith('data:')) {
        const arr = input.split(',');
        const mime = arr[0].match(/:(.*?);/)?.[1] || mimeType;
        const bstr = atob(arr[1]);
        let n = bstr.length;
        const u8arr = new Uint8Array(n);
        while (n--) {
            u8arr[n] = bstr.charCodeAt(n);
        }
        return new File([u8arr], filename, { type: mime });
    }

    return null;
};


const formError = computed(() => {
    return form.errors;
});

const form = useForm<{
    applicant_name: string | null;
    applicant_email: string | null;
    applicant_phone: string | null;
    passportFront: File | null;
    passportBack: File | null;
    profileImage: File | null;
    formData: any[];
}>({
    applicant_name: null,
    applicant_email: null,
    applicant_phone: null,
    passportFront: null,
    passportBack: null,
    profileImage: null,
    formData: [],
});
const formatAcceptedTypes = (accept: { label: string }[]) => {
    return accept.map((type: { label: string }) => {
        return type?.label;
    }).join(', ');
};
</script>
<style>
    /* .p-inputtext:enabled:focus , .p-select:not(.p-disabled).p-focus , .p-textarea:enabled:focus {
        border-color: black !important;
    } */
    .p-datepicker-input{
        padding-right: 2.5rem !important;
    }
    .bg-black{
        background-color: black !important;
    }

    .p-datepicker {
        width: 100%;
    }

    .p-datepicker .p-inputtext {
        width: 100%;
    }

    .p-datepicker .p-datepicker-trigger {
        right: 0.5rem;
    }
    .grid > div {
        min-width: 0;
    }
    .p-inputtext,
    .p-dropdown,
    .p-datepicker input {
        height: 42px;
    }
    label {
        display: flex;
        justify-content: flex-start;  /* ✅ LEFT ALIGN */
        align-items: center;
    }
    /* =========================
   FILLED FIELD
========================= */

.filled-field,
.filled-field input,
.filled-field textarea,
.filled-field .p-inputtext,
.filled-field .p-select-label,
.filled-field .p-multiselect-label {
    background: #f0fdf4 !important;
}

.filled-field.p-inputtext,
.filled-field.p-select,
.filled-field.p-dropdown,
.filled-field.p-multiselect,
.filled-field .p-inputtext,
.filled-field input,
.filled-field textarea {
    border: 1px solid #22c55e !important;
}


/* =========================
   EMPTY REQUIRED FIELD
========================= */

.empty-required-field,
.empty-required-field input,
.empty-required-field textarea,
.empty-required-field .p-inputtext,
.empty-required-field .p-select-label,
.empty-required-field .p-multiselect-label {
    /* background: #fff !important; */
}

.empty-required-field.p-inputtext,
.empty-required-field.p-select,
.empty-required-field.p-dropdown,
.empty-required-field.p-multiselect,
.empty-required-field .p-inputtext,
.empty-required-field input,
.empty-required-field textarea {
    /* border: 1px solid #3d3d3d !important */
}
</style>
