<template>

    <Head>
        <title>Sign Up</title>
        <meta name="description" content="Sign up page for new users to create an account." />
        <link rel="icon" href="/favicon.ico" />
    </Head>

    <div class="w-full flex flex-col lg:flex-row h-screen">
        <div class="w-full lg:w-3/5 flex items-center h-full justify-center px-6 py-12 bg-white">
            <div class="w-full max-w-md relative">

                <!-- OVERLAY -->
                <div v-if="isLoading"
                    class="absolute inset-0 bg-white/70 flex items-center justify-center z-50 rounded-lg">

                    <i class="pi pi-spin pi-spinner text-2xl"></i>

                </div>
                <!-- HEADER -->
                <div class="flex items-center justify-between mb-4">
                    <Button 
                        label="Back"
                        icon="pi pi-arrow-left"
                        class="p-button-text"
                        @click="router.visit('/')"
                        type="button"
                    />
                </div>

                <form @submit.prevent="handleSubmit">
                    <div class="space-y-4">
                        <div v-if="!otpVerified">
                            <h1 class="text-3xl font-bold mb-2">Hey there,</h1>
                            <p class="text-gray-500 mb-6">Enter your email or Phone number to join us or sign in.</p>
                            <div :class="`flex flex-grow-1 ${signInType === 'email' ? '' : 'hidden'}`">
                                <InputGroup class="mt-2">
                                    <InputText id="emailInput" v-model.trim="emailOrPhone" size="large"
                                        placeholder="Email Address" />
                                    <Button
                                        :label="otpSent ? resendButtonLabel : 'Send OTP'"
                                        type="submit"
                                        :disabled="isSendingOtp || (otpSent && !canResend)"
                                        class="rounded-r-lg"
                                        :class="{ 'custom-button': otpSent }"
                                        icon="pi pi-send"
                                        severity="contrast"
                                    />
                                </InputGroup>
                            </div>
                            <div :class="`flex flex-grow-1 ${signInType === 'phone' ? '' : 'hidden'}`">
                                <InputGroup class="mt-2">
                                    <Select v-model="selectedCountry" :options="countries" filter optionLabel="phoneCode"
                                        placeholder="Select a Country" class="w-full">
                                        <template #value="slotProps">
                                            <div v-if="slotProps.value" class="flex items-center h-[100%]">
                                                <img :alt="slotProps.value.name"
                                                    :src="`https://flagcdn.com/w40/${slotProps.value.code.toLowerCase()}.png`"
                                                    class="mr-2" style="width:40px" />
                                            </div>
                                            <span v-else>{{ slotProps.placeholder }}</span>
                                        </template>
                                        <template #option="slotProps">
                                            <div class="flex items-center">
                                                <img :alt="slotProps.option.name"
                                                    :src="`https://flagcdn.com/w40/${slotProps.option.code.toLowerCase()}.png`"
                                                    class="mr-2" style="width: 18px" />
                                                <div>{{ slotProps.option.phoneCode }}</div>
                                            </div>
                                        </template>
                                    </Select>
                                    <InputText id="phoneInput" v-model.trim="emailOrPhone" size="large" @input="handlePhoneInput" maxlength="10"
                                        placeholder="Phone Number" />
                                    <Button
                                        :label="otpSent ? resendButtonLabel : 'Send OTP'"
                                        type="submit"
                                        :disabled="isSendingOtp || (otpSent && !canResend)"
                                        class="rounded-r-lg"
                                        :class="{ 'custom-button': otpSent }"
                                        icon="pi pi-send"
                                        severity="contrast"
                                    />
                                </InputGroup>
                            </div>
                            <div class="flex items-center my-4">
                                <div class="flex-grow border-t border-gray-300"></div>
                                <div class="flex items-center w-full justify-center gap-2">
                                    <div class="flex-grow border-t border-gray-300"></div>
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
                                    <div class="flex-grow border-t border-gray-300"></div>
                                </div>
                            </div>
                        </div>
                        <div :key="recaptchaKey" id="recaptcha-container"></div>
                        <!-- OTP Field with countdown -->
                        <div v-if="otpSent && !otpVerified" class="flex flex-col items-center space-y-2">
                            <label for="otp" class="text-sm text-gray-600">Enter the OTP sent to your email</label>
                            <InputOtp v-model="otp" :length="6" style="gap: 0" size="large" @complete="otpFilled = true"
                                @input="otpFilled = otp.length === 6" integerOnly>
                                <template #default="{ attrs, events, index }">
                                    <input type="text" v-bind="attrs" v-on="events" class="custom-otp-input" />
                                    <div v-if="index === 3" class="px-4">
                                        <i class="pi pi-minus" />
                                    </div>
                                </template>
                            </InputOtp>
                            <span v-if="!canResend" class="text-sm text-gray-500">Resend OTP in {{ countdown }}s</span>
                            <span class="text-sm text-gray-500">
                                We sent the OTP
                                <template v-if="/^\d{10,}$/.test(emailOrPhone)">
                                    to your phone number.
                                </template>
                                <template v-else>
                                    to your email address.
                                </template>
                            </span>
                            <div class="flex mt-4">
                                <Button label="Verify OTP" severity="contrast" :disabled="otp.length !== 6 || !emailOrPhone"
                                    type="submit" />
                            </div>
                        </div>

                        <div class="mt-4">
                            <Button
                                label="Continue with Google"
                                icon="pi pi-google"
                                class="w-full"
                                severity="secondary"
                                @click="handleGoogleSignup"
                            />
                        </div>
                        <br />
                        <div class="text-sm">
                            <span class="text-gray-500">Already have an account?</span>
                            <a href="/login" class="text-black font-semibold underline ml-1">Sign In</a>
                        </div>

                        <!-- Password setup fields after OTP verification -->
                        <div v-if="otpVerified" class="mt-6 space-y-4">
                            <h2 class="text-2xl font-semibold mb-2">Let’s set things up</h2>
                            <p class="text-gray-500 mb-4">Secure your account with a password.</p>

                            <div>
                                <label class="block text-gray-700 mb-1">Full Name</label>
                                <InputText v-model="name" class="w-full" placeholder="Enter your name" />
                            </div>

                            <!-- If user used PHONE → ask EMAIL -->
                            <div v-if="otpVerified && signInType === 'phone'">
                                <label class="block text-gray-700 mb-1">Email Address</label>
                                <InputText v-model="email" class="w-full" placeholder="Enter your email" />
                            </div>

                            <!-- If user used EMAIL → ask PHONE -->
                            <div v-if="otpVerified && signInType === 'email'">
                                <label class="block text-gray-700 mb-1">Phone Number</label>
                                <InputText v-model="phone" class="w-full"
                                inputmode="numeric" @input="handlePhoneInput" maxlength="10"
                                placeholder="Enter your phone number" />
                            </div>

                            <div>
                                <label for="password" class="block text-gray-700 mb-1">Password</label>
                                <Password id="password" v-model="password" toggleMask class="w-full"
                                    inputClass="w-full border rounded-lg px-4 py-3" placeholder="Enter password"
                                    :feedback="true">
                                    <template #header>
                                        <div class="font-semibold text-xm mb-4">Pick a password</div>
                                    </template>
                                    <template #footer>
                                        <Divider />
                                        <ul class="pl-2 my-0 leading-normal">
                                            <li>At least one lowercase</li>
                                            <li>At least one uppercase</li>
                                            <li>At least one numeric</li>
                                            <li>Minimum 8 characters</li>
                                        </ul>
                                    </template>
                                </Password>
                            </div>

                            <div>
                                <label for="confirmPassword" class="block text-gray-700 mb-1">Confirm password</label>
                                <Password id="confirmPassword" v-model="confirmPassword" toggleMask class="w-full"
                                    inputClass="w-full border rounded-lg px-4 py-3" placeholder="Confirm password"
                                    :feedback="false">

                                </Password>
                                <div v-if="password && confirmPassword && password !== confirmPassword"
                                    class="text-red-500 text-sm mb-2">
                                    Passwords do not match.
                                </div>
                                <div v-if="confirmPassword && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(confirmPassword)"
                                    class="text-red-500 text-sm mb-2">
                                    Password must contain uppercase, lowercase, number, and special character.
                                </div>
                            </div>

                            <p class="text-xs text-gray-500 mt-1">
                                Use 8 or more characters with a mix of letters, numbers &amp; symbols
                            </p>

                            <div class="flex items-center mt-4">
                                <Checkbox inputId="agree" v-model="agree" :binary="true" class="mr-2" />
                                <label for="agree" class="text-gray-700">
                                    Agree to our <a href="#" class="underline">Terms of use</a> and
                                    <a href="#" class="underline">Privacy Policy</a>
                                </label>
                            </div>

                            <div class="flex items-center mt-2">
                                <Checkbox inputId="newsletter" v-model="newsletter" :binary="true" class="mr-2" />
                                <label for="newsletter" class="text-gray-700">Subscribe to our monthly newsletter</label>
                            </div>


                            <div class="flex mt-6">
                                <Button label="Create Account" severity="contrast"
                                    :disabled="!password || !confirmPassword || password !== confirmPassword || !agree || (password && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(password))"
                                    @click="finalSubmit" />
                            </div>
                        </div>
                    </div>
                </form>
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
import { Head, useForm, usePage, router } from '@inertiajs/vue3';
import { useToast } from 'primevue';
import { ref, computed, onMounted, onBeforeMount } from 'vue';
import userotp from '../../routes/userotp';
import userverifyOtp from '../../routes/userverifyOtp';
import userregister from '../../routes/userregister';
import Select from 'primevue/select';
import axios from 'axios';
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../../firebase";

declare global {
    interface Window {
        confirmationResult: any;
    }
}

const isLoading = ref(false)

const handleGoogleSignup = async () => {
    try {
        const provider = new GoogleAuthProvider();

        const result = await signInWithPopup(auth, provider);

        const token = await result.user.getIdToken();

        // ✅ Send token to backend
        await axios.post('/firebase-login', {
            token: token
        });

        // ✅ Redirect after success
        router.visit('/');

    } catch (error: any) {
        console.error(error);

        toast.add({
            severity: 'error',
            summary: 'Google Sign Up Failed',
            detail: error.message,
            group: 'br',
            life: 3000,
        });
    }
};
const handleSubmit = () => {
    // STEP 1: Send OTP
    if (!otpSent.value) {
        if (signInType.value === 'email') {
            handleSendOtp(new Event('submit')); // backend email OTP
        } else {
            sendOtp(); // firebase phone OTP
        }
        return;
    }

    // STEP 2: Verify OTP
    if (otpSent.value && !otpVerified.value) {
        if (signInType.value === 'email') {
            submitOpt(); // backend verify
        } else {
            verifyOtp(); // firebase verify
        }
        return;
    }

    // STEP 3: Final submit (if you enable password step later)
    if (otpVerified.value) {
        finalSubmit();
    }
};

const recaptchaKey = ref(0);
let recaptchaVerifier: any = null;

const resetRecaptcha = () => {
    if (recaptchaVerifier) {
        try {
            recaptchaVerifier.clear();
        } catch (e) {}
        recaptchaVerifier = null;
    }

    // 🔥 Force DOM recreate
    recaptchaKey.value++;
};

const initRecaptcha = () => {
    if (!recaptchaVerifier) {
        recaptchaVerifier = new RecaptchaVerifier(
            auth,
            'recaptcha-container',
            { size: 'invisible' }
        );
    }
};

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

    phone.value = value;
};

const isSendingOtp = ref(false);

const sendOtp = async () => {
    isLoading.value = true
    isSendingOtp.value = true
    const phone = emailOrPhone.value.trim();
    const isValidNumber = /^\d{10}$/.test(phone);
    const isValidStart = /^[6-9]/.test(phone);

    if (!isValidNumber || !isValidStart) {
        toast.add({
            severity: 'error',
            summary: 'Input Error',
            detail: 'Please enter a valid 10 digit phone number.',
            group: 'br',
            life: 3000,
        });
        isSendingOtp.value = false;
        return;
    }

    // ✅ Now create full phone number
    const phoneNumber = `+${selectedCountry.value.phoneCode.replace('+','')}${emailOrPhone.value}`;
    try {

        const checkResponse = await axios.post('/check-phone-exists', {
            phone: emailOrPhone.value
        });

        if (checkResponse.data.exists) {

            toast.add({
                severity: 'error',
                summary: 'Phone Already Exists',
                detail: 'This phone number is already registered.',
                group: 'br',
                life: 3000,
            });

            isSendingOtp.value = false;
            isLoading.value = false;

            return;
        }

    } catch (error) {

        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Unable to validate phone number.',
            group: 'br',
            life: 3000,
        });

        isSendingOtp.value = false;
        isLoading.value = false;

        return;
    }
    try {
        initRecaptcha();

        const confirmation = await signInWithPhoneNumber(
            auth,
            phoneNumber,
            recaptchaVerifier
        );

        window.confirmationResult = confirmation;
        otpSent.value = true;

        toast.add({
            severity: 'success',
            summary: 'OTP Sent',
            detail: 'OTP sent successfully',
            group: 'br',
            life: 3000,
        });

        otpSent.value = true;
                canResend.value = false;
                countdown.value = 60;
                if (countdownTimer) clearInterval(countdownTimer);
                countdownTimer = setInterval(() => {
                    countdown.value--;
                    if (countdown.value <= 0) {
                        clearInterval(countdownTimer!);
                        canResend.value = true;
                    }
                }, 1000);
    } catch (error: any) {
        console.error(error);

        // 🔥 CRITICAL FIX
        resetRecaptcha();

        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: error.message,
            group: 'br',
            life: 3000,
        });
    }finally {
        isLoading.value = false;
        isSendingOtp.value = false;
    }
};

const verifyOtp = async () => {
    isLoading.value = true
    try {
        const result = await window.confirmationResult.confirm(otp.value);

        const token = await result.user.getIdToken();

        // OPTIONAL: send token if needed
        await axios.post('/verify-firebase-token', {
            token: token
        });

        // ✅ DO NOT REDIRECT
        otpVerified.value = true;

        toast.add({
            severity: 'success',
            summary: 'OTP Verified',
            detail: 'OTP verified successfully.',
            group: 'br',
            life: 3000,
        });

    } catch (error: any) {
        toast.add({
            severity: 'error',
            summary: 'OTP Error',
            detail: 'Invalid OTP',
            group: 'br',
            life: 3000,
        });
    }
    isLoading.value = false
};

const selectedCountry = ref();
const countries = ref([]);
const signInType = ref('email'); // Default to email, can be toggled to phone
const emailOrPhone = ref(''); // This will hold either email or phone number based on signInType
const countryCode = computed(() => {
    return selectedCountry.value ? selectedCountry.value.code : '';
});
const toggleEmail = (type: string) => {
    otpSent.value = false;
    otp.value = '';
    otpVerified.value = false;
    emailOrPhone.value = '';
    signInType.value = type === 'email' ? 'email' : 'phone';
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
const toast = useToast();

const name = ref('');
const email = ref('');
const phone = ref('');
const otp = ref('');
const otpSent = ref(false);
const canResend = ref(true);
const countdown = ref(30);
const otpFilled = ref(false);
const otpVerified = ref(false);

const password = ref('');
const confirmPassword = ref('');
const agree = ref(false);
const newsletter = ref(false);

let countdownTimer: ReturnType<typeof setInterval> | null = null;

const resendButtonLabel = computed(() => {
    return canResend.value ? 'Resend OTP' : 'Wait (' + countdown.value + 's)';
});

const handleSendOtp = async (e: Event) => {
    isSendingOtp.value = true;
    e.preventDefault();
    if (signInType.value === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailOrPhone.value.trim())) {
            toast.add({
                severity: 'error',
                summary: 'Input Error',
                detail: 'Please enter a valid email address.',
                group: 'br',
                life: 3000,
            });
            isSendingOtp.value = false;
            return;
        }
    }
    if (signInType.value === 'phone') {
        const phoneRegex = /^\d{7,15}$/;
        if (!phoneRegex.test(emailOrPhone.value.trim())) {
            toast.add({
                severity: 'error',
                summary: 'Input Error',
                detail: 'Please enter a valid phone number (7-15 digits).',
                group: 'br',
                life: 3000,
            });
            isSendingOtp.value = false;
            return;
        }
    }
    if (otpSent.value && !canResend.value) {
        toast.add({
            severity: 'warn',
            summary: 'Wait to Resend',
            detail: 'Please wait before requesting a new OTP.',
            group: 'br',
            life: 3000,
        });
        isSendingOtp.value = false;
        return;
    }
    try {
        const form = useForm({
            emailOrPhone: emailOrPhone.value,
            countryCode: countryCode.value
        });
        form.post(userotp.url(), {
            preserveState: true,
            preserveScroll: true,
            preserveUrl: true,
            onSuccess(page: any) {
                if (!page.props?.success) {
                    toast.add({
                        severity: 'error',
                        summary: 'OTP Sent',
                        detail: page.props?.message || 'Failed To Send Otp',
                        group: 'br',
                        life: 3000,
                    });
                    return;
                }
                otpSent.value = true;
                canResend.value = false;
                countdown.value = 60;
                if (countdownTimer) clearInterval(countdownTimer);
                countdownTimer = setInterval(() => {
                    countdown.value--;
                    if (countdown.value <= 0) {
                        clearInterval(countdownTimer!);
                        canResend.value = true;
                    }
                }, 1000);
            },
            onError(errors: any) {
                toast.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: errors.emailOrPhone.message || 'An error occurred while sending OTP.',
                    group: 'br',
                    life: 3000,
                });
            }
        });
    } catch (error: any) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: error.message || 'An error occurred while sending OTP.',
            group: 'br',
            life: 3000,
        });
    }
    isSendingOtp.value = false;
};

const submitOpt = async () => {
    isLoading.value = true
    if (!otp.value.trim() || otp.value.length !== 6) {
        toast.add({
            severity: 'error',
            summary: 'OTP Error',
            detail: 'Please enter a valid 6-digit OTP.',
            group: 'br',
            life: 3000,
        });
        
        isLoading.value = false;
        return;
    }

    try {
        const form = useForm({
            emailOrPhone: emailOrPhone.value,
            otp: otp.value,
        });
        form.post(userverifyOtp.url(), {
            preserveState: true,
            preserveScroll: true,
            preserveUrl: true,
            onSuccess(page: any) {
                if (!page.props?.success) {
                    toast.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: page.props?.message || 'An error occurred while verifying OTP.',
                        group: 'br',
                        life: 3000,
                    });
                    return;
                }
                otpVerified.value = true;
                toast.add({
                    severity: 'success',
                    summary: 'OTP Verified',
                    detail: page.props?.message || 'OTP verified successfully.',
                    group: 'br',
                    life: 3000,
                });
            },
            onError(errors: any) {
                toast.add({
                    severity: 'error',
                    summary: 'OTP Error',
                    detail: errors.otp || 'Invalid OTP.',
                    group: 'br',
                    life: 3000,
                });
            }
        });
    } catch (error: any) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: error.message || 'An error occurred while verifying OTP.',
            group: 'br',
            life: 3000,
        });
    }
    isLoading.value = false
};

const finalSubmit = async () => {
    if (!password.value || !confirmPassword.value || password.value !== confirmPassword.value || !agree.value) {
        toast.add({
            severity: 'error',
            summary: 'Validation Error',
            detail: 'Please complete all fields correctly.',
            group: 'br',
            life: 3000,
        });
        return;
    }

    if (
        !name.value ||
        !password.value ||
        !confirmPassword.value ||
        password.value !== confirmPassword.value
    ) {
        toast.add({
            severity: 'error',
            summary: 'Validation Error',
            detail: 'All fields are required',
            group: 'br',
            life: 3000,
        });
        return;
    }

    // ✅ Conditional validation
    if (signInType.value === 'phone' && !email.value) {
        toast.add({
            severity: 'error',
            summary: 'Validation Error',
            detail: 'Email is required',
            group: 'br',
            life: 3000,
        });
        return;
    }

    if (signInType.value === 'email' && !phone.value) {
        toast.add({
            severity: 'error',
            summary: 'Validation Error',
            detail: 'Phone number is required',
            group: 'br',
            life: 3000,
        });
        return;
    }

    try {
        const form = useForm({
            name: name.value,
            email: signInType.value === 'phone' ? email.value : emailOrPhone.value,
            phone: signInType.value === 'email' ? phone.value : emailOrPhone.value,
            password: password.value,
            password_confirmation: confirmPassword.value,
            countryCode: countryCode.value,
            agree: agree.value,            // ✅ ADD THIS
            newsletter: newsletter.value,  // ✅ (optional)
        });
        form.post(userregister.url(), {
            preserveState: true,
            preserveScroll: true,

            onSuccess() {
                toast.add({
                    severity: 'success',
                    summary: 'Account Created',
                    detail: 'Account created successfully',
                    group: 'br',
                    life: 3000,
                });

                router.visit('/');
            },

            onError(errors: any) {
                const allErrors = Object.values(errors).flat();

                toast.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: allErrors[0] || 'Validation failed',
                    group: 'br',
                    life: 3000,
                });
            }
        });
    } catch (error: any) {
        toast.add({
            severity: 'error',
            summary: 'Error',
            detail: error.message || 'An error occurred while creating the account.',
            group: 'br',
            life: 3000,
        });
    }
};
</script>

<style scoped>
.custom-otp-input {
    width: 48px;
    height: 48px;
    font-size: 24px;
    appearance: none;
    text-align: center;
    transition: all 0.2s;
    border-radius: 0;
    border: 1px solid var(--p-inputtext-border-color);
    background: transparent;
    outline-offset: -2px;
    outline-color: transparent;
    border-right: 0 none;
    transition: outline-color 0.3s;
    color: var(--p-inputtext-color);
}

/* .custom-button {
    background-color: black !important;
} */

.custom-otp-input:focus {
    outline: 2px solid black;
}

.custom-otp-input:first-child,
.custom-otp-input:nth-child(5) {
    border-top-left-radius: 12px;
    border-bottom-left-radius: 12px;
}

.custom-otp-input:nth-child(3),
.custom-otp-input:last-child {
    border-top-right-radius: 12px;
    border-bottom-right-radius: 12px;
    border-right-width: 1px;
    border-right-style: solid;
    border-color: var(--p-inputtext-border-color);
}

/* .p-inputtext {
    background-color: black !important;
    color: white !important;
    border-radius: 8px;
} */

.p-inputtext:focus,
.p-password-input:focus,
.p-select:focus {
    border-color: black !important;
}

.p-inputtext:enabled:focus,
.p-password-input:enabled:focus,
.p-select:enabled:focus,
.p-select:not(.p-disabled).p-focus {
    border-color: black !important;
}

button {
    border-radius: 8px;
}

.p-floatlabel-in label {
    background-color: black !important;
    color: white !important;
}

.p-inputgroup .p-inputwrapper {
    flex: none;
    width: 20% !important;
}

.p-inputgroup .p-inputwrapper .p-inputtext {
    width: 100% !important;
}
</style>
<style>
    .p-select-dropdown{
        display: none !important;
    }
</style>
