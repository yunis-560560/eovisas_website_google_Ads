<template>

    <Head>
        <title>Sign In</title>
        <meta name="description" content="Login page for returning users." />
    </Head>

    <div class="w-full flex flex-col lg:flex-row h-screen">
        <!-- Left: Login form -->
        <div class="w-full lg:w-3/5 flex items-center justify-center h-full px-6 py-12 bg-white overflow-hidden">
            <div class="w-full max-w-md relative">

                <!-- LOADER OVERLAY -->
                <div v-if="isLoading"
                    class="absolute inset-0 bg-white/70 flex items-center justify-center z-50 rounded-lg">

                    <i class="pi pi-spin pi-spinner text-2xl"></i>

                </div>

                <div class="mb-4">
                    <Button 
                        label="Back"
                        icon="pi pi-arrow-left"
                        class="p-button-text"
                        @click="router.visit('/')"
                        type="button"
                    />
                </div>
                <h1 class="text-3xl font-bold mb-2">Back again?</h1>
                <p class="text-gray-500 mb-6">Log in to continue your journey</p>
                <form @submit.prevent="handleLogin" class="space-y-6">
                    <div>
                        <div class="flex items-center justify-between mb-1">
                            <label for="emailorphone" class="inline-block text-gray-700">Email / Phone address</label>
                            <button v-if="signInType === 'phone'" @click="toggleEmail('email')"
                                class="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded hover:bg-gray-200 transition-colors focus:outline-none"
                                type="button">
                                Continue with Email
                            </button>
                            <button v-if="signInType === 'email'" @click="toggleEmail('phone')"
                                class="px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded hover:bg-gray-200 transition-colors focus:outline-none"
                                type="button">
                                Continue with Phone
                            </button>
                        </div>
                        <template :class="`flex flex-grow-1 ${signInType === 'email' ? '' : 'hidden'}`">
                            <InputText id="emailorphone" v-model.trim="emailorphone"
                                class="w-full mt-2" size="large" placeholder="Email address" type="email" />
                        </template>
                        <template :class="`flex flex-grow-1 ${signInType === 'phone' ? '' : 'hidden'}`">
                            <InputGroup class="mt-2">
                                <div class="flex items-stretch" style="width: 20%;">
                                    <Select v-model="selectedCountry" :options="countries" filter
                                        optionLabel="phoneCode" placeholder="Select a Country" class="rounded-r-none"
                                        style="border-top-right-radius: 0; border-bottom-right-radius: 0;">
                                        <!-- Selected Value -->
                                        <template #value="slotProps">
                                            <div v-if="slotProps.value" class="flex items-center h-[100%]">
                                                <img :alt="slotProps.value.name"
                                                    :src="`https://flagcdn.com/w40/${slotProps.value.code.toLowerCase()}.png`"
                                                    class="mr-2" style="width:40px" />
                                            </div>
                                            <span v-else>{{ slotProps.placeholder }}</span>
                                        </template>

                                        <!-- Dropdown Options -->
                                        <template #option="slotProps">
                                            <div class="flex items-center">
                                                <img :alt="slotProps.option.name"
                                                    :src="`https://flagcdn.com/w40/${slotProps.option.code.toLowerCase()}.png`"
                                                    class="mr-2" style="width: 18px" />
                                                <div>{{ slotProps.option.phoneCode }}</div>
                                            </div>
                                        </template>
                                    </Select>
                                </div>
                                <InputText 
                                    id="phoneInput"
                                    v-model.trim="emailorphone"
                                    size="large"
                                    maxlength="10"
                                    class="w-full rounded-l-none"
                                    placeholder="Phone Number"
                                    inputmode="numeric"
                                    @input="handlePhoneInput"
                                />


                                </InputGroup>
                            <div id="recaptcha-container"></div>
                        </template>

                    </div>
                    <div>
                        <label for="password" class="block text-gray-700 mb-1" v-if="signInType === 'email'">Password</label>
                        <Password id="password" v-model="password" toggleMask class="w-full" v-if="signInType === 'email'"
                            inputClass="w-full border rounded-lg px-4 py-3" placeholder="Password" :feedback="false" />
                        <Link :href="forgetpasswordform.url()" as="link" v-if="signInType === 'email'"
                            class="text-gray-500 cursor-pointer underline text-sm block text-right">Forgot
                        password</Link>
                    </div>

                    <!-- OTP SECTION -->
                    <!-- BEFORE OTP -->
                    <div v-if="signInType === 'phone' && !showOtp" class="flex mt-6">
                        <Button 
                            label="Send OTP" 
                            @click="sendOtp" 
                            type="button"
                            severity="contrast"
                            :disabled="!/^[6-9]\d{9}$/.test(emailorphone)"
                            class="w-full"
                        />
                    </div>

                    <!-- AFTER OTP -->
                    <div v-if="showOtp" class="flex flex-col items-center space-y-3 mt-6">

                        <label class="text-sm text-gray-600">
                            Enter the OTP sent to your phone
                        </label>

                        <!-- OTP BOX -->
                        <InputOtp 
                            v-model="otp" 
                            :length="6" 
                            style="gap: 0"
                            size="large"
                            @input="otpFilled = otp.length === 6"
                            integerOnly
                        >
                            <template #default="{ attrs, events, index }">
                                <input type="text" v-bind="attrs" v-on="events" class="custom-otp-input" />
                                <div v-if="index === 3" class="px-4">
                                    <i class="pi pi-minus" />
                                </div>
                            </template>
                        </InputOtp>

                        <!-- TIMER -->
                        <span v-if="!canResend" class="text-sm text-gray-500">
                            Resend OTP in {{ countdown }}s
                        </span>

                        <!-- RESEND -->
                        <Button 
                            v-if="canResend"
                            label="Resend OTP"
                            icon="pi pi-send"
                            @click="sendOtp"
                            :disabled="!/^[6-9]\d{9}$/.test(emailorphone)"
                            severity="contrast"
                        />

                        <!-- VERIFY -->
                        <Button 
                            label="Verify OTP"
                            severity="contrast"
                            :disabled="!otp || otp.length !== 6"
                            @click="verifyOtp"
                            class="mt-2"
                        />
                    </div>

                    <div class="flex mt-6 items-center justify-between">
                        <Button 
                            label="Sign in" 
                            v-if="signInType === 'email'" 
                            severity="contrast" 
                            type="submit" 
                        />

                        <div class="text-sm">
                            <span class="text-gray-500">Don't have an account?</span>
                            <Link 
                                :href="'/register'" 
                                class="ml-1 text-black font-semibold underline cursor-pointer"
                            >
                                Sign Up
                            </Link>
                        </div>
                    </div>
                </form>
                <div class="mt-4">
                    <div class="flex items-center my-4">
                        <div class="flex-grow border-t"></div>
                        <span class="mx-2 text-gray-400 text-sm">OR</span>
                        <div class="flex-grow border-t"></div>
                    </div>

                    <Button 
                        label="Continue with Google" 
                        icon="pi pi-google"
                        class="w-full !bg-white !text-black border border-gray-300 hover:!bg-gray-100"
                        @click="loginWithGoogle"
                        type="button"
                    />
                </div>
            </div>
        </div>
        <!-- Right: Welcome image -->
        <div class="hidden lg:flex w-full lg:w-2/5 bg-black text-white justify-center items-center overflow-hidden">
            <img src="https://eovisas.com/public-assets/images/bag.jpg" alt="Welcome" class="object-fill w-full h-full" />
        </div>
        <Toast group="br" position="bottom-right" />
    </div>
</template>

<script setup lang="ts">
import { Head, useForm, router, Link } from '@inertiajs/vue3';
import { useToast } from 'primevue';
import { computed, onBeforeMount, onMounted, ref } from 'vue';
import userlogin from '../../routes/userlogin';
import forgetpasswordform from '../../routes/forgetpasswordform';
import axios from 'axios';

import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../../firebase";

const otp = ref('');
const confirmationResult = ref(null);
const showOtp = ref(false);

const canResend = ref(false);
const countdown = ref(60);
const otpFilled = ref(false);

const isLoading = ref(false)

const handlePhoneInput = (e: any) => {
    let value = e.target.value.replace(/\D/g, ''); // allow only digits

    // ❌ If first digit is not 6-9, remove it
    if (value.length > 0 && !/^[6-9]/.test(value)) {
        value = value.slice(1);
    }

    // if (!/^[6-9]\d{9}$/.test(emailorphone.value)) {
    //     toast.add({
    //         severity: 'error',
    //         summary: 'Invalid Phone',
    //         detail: 'Enter a valid 10-digit mobile number starting from 6-9',
    //         group: 'br'
    //     });
    //     return;
    // }

    // ✅ Limit to 10 digits
    value = value.slice(0, 10);

    emailorphone.value = value;
};

let countdownTimer: any = null;

const sendOtp = async () => {
    isLoading.value = true;

    if (!/^\d{10}$/.test(emailorphone.value)) {
        toast.add({
            severity: 'error',
            summary: 'Invalid Phone',
            detail: 'Phone number must be exactly 10 digits',
            group: 'br'
        });

        isLoading.value = false;
        return;
    }

    try {

        // CHECK IF USER EXISTS
        const checkResponse = await axios.post('/check-phone-registered', {
            phone: emailorphone.value
        });

        if (!checkResponse.data.exists) {

            toast.add({
                severity: 'error',
                summary: 'Account Not Found',
                detail: 'This phone number is not registered.',
                group: 'br'
            });

            isLoading.value = false;
            return;
        }

        const fullPhone =
            selectedCountry.value.phoneCode +
            emailorphone.value;

        if (!window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(
                auth,
                'recaptcha-container',
                {
                    size: 'invisible',
                    callback: () => {}
                }
            );
        }

        confirmationResult.value = await signInWithPhoneNumber(
            auth,
            fullPhone,
            window.recaptchaVerifier
        );

        // KEEP YOUR EXISTING TIMER
        showOtp.value = true;

        canResend.value = false;
        countdown.value = 60;

        if (countdownTimer) {
            clearInterval(countdownTimer);
        }

        countdownTimer = setInterval(() => {

            countdown.value--;

            if (countdown.value <= 0) {

                clearInterval(countdownTimer);

                canResend.value = true;
            }

        }, 1000);

        toast.add({
            severity: 'success',
            summary: 'OTP Sent',
            detail: 'Check your phone',
            group: 'br'
        });

    } catch (error) {

        console.error(error);

        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Unable to send OTP',
            group: 'br'
        });
    }

    isLoading.value = false;
};

const verifyOtp = async () => {
    isLoading.value = true
    try {
        const result = await confirmationResult.value.confirm(otp.value);

        const user = result.user;

        // 🔥 Send this token to Laravel
        const token = await user.getIdToken();

        // Call backend
        router.post('/firebase-login', {
            token: token
        });

    } catch (error) {
        toast.add({
            severity: 'error',
            summary: 'Invalid OTP',
            group: 'br'
        });
    }
    isLoading.value = false
};
const toast = useToast();
const emailorphone = ref('');
const password = ref('');
const selectedCountry = ref();
const countries = ref([]);
const signInType = ref('email'); // Default to email, can be toggled to phone
const countryCode = computed(() => {
    return selectedCountry.value ? selectedCountry.value.code : '';
});

const loginWithGoogle = () => {
    window.location.href = '/auth/google';
};

onBeforeMount(async () => {
    try {

        const response = await fetch(
            'https://api.restcountries.com/countries/v5?q=india',
            {
                headers: {
                    Authorization:
                        'Bearer rc_live_ff61b7cd98044786a9146698c99402f6'
                }
            }
        );

        const result = await response.json();
        const parsed = result.data.objects.map((c) => ({
            name: c.names.common,
            code: c.codes.alpha_2,
            phoneCode: c.calling_codes?.length
                ? `+${c.calling_codes[0]}`
                : '',
            countryCode: c.codes.alpha_2
        }))
            .filter((c: any) => c.phoneCode)
            .sort((a: any, b: any) => a.name.localeCompare(b.name));
        countries.value = parsed;
        const defaultCountryCode = 'IN';
        selectedCountry.value = parsed.find((c: any) => c.code === defaultCountryCode);
    } catch (err) {
        console.error('Failed to load countries:', err);
    }
});
const toggleEmail = (type: string) => {
    // 🔥 RESET EVERYTHING
    showOtp.value = false;
    otp.value = '';
    confirmationResult.value = null;

    canResend.value = false;
    countdown.value = 60;
    otpFilled.value = false;

    if (countdownTimer) {
        clearInterval(countdownTimer);
    }

    // switch type
    signInType.value = type === 'email' ? 'email' : 'phone';
};
const handleLogin = async () => {
    isLoading.value = true
    if (signInType.value === 'email') {

    if (!emailorphone.value || !password.value) {
            toast.add({
                severity: 'error',
                summary: 'Validation Error',
                detail: 'Please fill in all fields correctly.',
                group: 'br',
                life: 3000,
            });

            isLoading.value = false;
            return;
        }

    } else {

        if (!emailorphone.value) {
            toast.add({
                severity: 'error',
                summary: 'Validation Error',
                detail: 'Please enter a valid phone number.',
                group: 'br',
                life: 3000,
            });

            isLoading.value = false;
            return;
        }
    }
    // Replace with your login endpoint
    const form = useForm({
        emailorphone: emailorphone.value,
        password: password.value,
        countryCode: countryCode.value,
    });
    form.post(userlogin.url(), {
        onSuccess() {
            toast.add({
                severity: 'success',
                summary: 'Login Successful',
                detail: 'Welcome back!',
                group: 'br',
                life: 3000,
            });
            router.visit('/');
        },
        onError(errors: any) {
            toast.add({
                severity: 'error',
                summary: 'Login Failed',
                detail: errors.emailorphone || errors.password || 'Invalid credentials.',
                group: 'br',
                life: 3000,
            });
        }
    });
    isLoading.value = false
};
</script>

<style scoped>
.p-inputtext:focus,
.p-password-input:focus,
.p-inputtext:enabled:focus {
    border-color: black !important;
}

.p-inputtext:enabled:focus {
    border-color: black !important;
}

.p-password-input:enabled:focus {
    border-color: black !important;
}

button {
    border-radius: 8px;
}

.p-floatlabel-in label {
    background-color: black !important;
    color: white !important;
}
</style>

<style>
    .p-select-dropdown{
        display: none !important;
    }
    .custom-otp-input {
    width: 48px;
    height: 48px;
    font-size: 22px;
    text-align: center;
    border: 1px solid #ccc;
}

.custom-otp-input:focus {
    outline: 2px solid black;
}
.custom-otp-input {
    width: 48px;
    height: 48px;
    font-size: 22px;
    text-align: center;
    border: 1px solid #ccc;
}

.custom-otp-input:focus {
    outline: 2px solid black;
}
</style>
