<template>

    <Head>
        <title>Sign Up</title>
        <meta name="description" content="Sign up page for new users to create an account." />
        <link rel="icon" href="/favicon.ico" />
    </Head>

    <div class="w-full flex flex-col lg:flex-row h-screen">
        <!-- Left: Sign-in form -->
        <div class="w-full lg:w-3/5 flex items-center justify-center px-6 py-12 bg-white h-screen">
            <div class="w-full max-w-md">
                <div class="space-y-4">
                    <!-- Email/Phone Input and OTP button -->
                    <div v-if="!otpVerified">
                        <h1 class="text-3xl font-bold mb-2">Hey there,</h1>
                        <p class="text-gray-500 mb-6">Enter your email or Phone to reset Password.</p>
                        <div :class="`flex flex-grow-1 ${signInType === 'email' ? '' : 'hidden'}`">
                            <InputGroup class="mt-2">
                                <InputText id="emailInput" v-model.trim="emailOrPhone" size="large"
                                    placeholder="Email Address" />
                                <Button :label="otpSent ? resendButtonLabel : 'Send OTP'" @click="handleSendOtp"
                                    class="rounded-r-lg" :class="{ 'custom-button': otpSent }" icon="pi pi-send"
                                    severity="contrast" />
                            </InputGroup>
                        </div>
                        <div :class="`flex flex-grow-1 ${signInType === 'phone' ? '' : 'hidden'}`">
                            <InputGroup class="mt-2">
                                <Select v-model="selectedCountry" :options="countries" filter optionLabel="phoneCode"
                                    placeholder="Select a Country" class="w-full">
                                    <!-- Selected Value -->
                                    <template #value="slotProps">
                                        <div v-if="slotProps.value" class="flex items-center justify-center h-[100%]">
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
                                <InputText id="phoneInput" v-model.trim="emailOrPhone" size="large"
                                    placeholder="Phone Number" />
                                <Button :label="otpSent ? resendButtonLabel : 'Send OTP'" @click="handleSendOtp"
                                    class="rounded-r-lg" :class="{ 'custom-button': otpSent }" icon="pi pi-send"
                                    severity="contrast" />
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

                    <!-- OTP Field with countdown -->
                    <div v-if="otpSent && !otpVerified" class="flex flex-col items-center space-y-2">
                        <label for="otp" class="text-sm text-gray-600">Enter the OTP sent to your email or phone</label>
                        <InputOtp v-model="otp" :length="6" style="gap: 0" size="large" @complete="otpFilled = true"
                            @input="otpFilled = otp.length === 6">
                            <template #default="{ attrs, events, index }">
                                <input type="text" v-bind="attrs" v-on="events" class="custom-otp-input" />
                                <div v-if="index === 3" class="px-4">
                                    <i class="pi pi-minus" />
                                </div>
                            </template>
                        </InputOtp>
                        <span class="text-sm text-gray-500">
                            We sent the OTP
                            <template v-if="/^\d{10,}$/.test(emailOrPhone)">
                                on WhatsApp to your phone number.
                            </template>
                            <template v-else>
                                to your email address.
                            </template>
                        </span>
                        <span v-if="!canResend" class="text-sm text-gray-500">Resend OTP in {{ countdown }}s</span>

                        <div class="flex mt-4">
                            <Button label="Verify OTP" severity="contrast" :disabled="!!(!otpFilled || !emailOrPhone)"
                                @click="submitOpt" />
                        </div>
                    </div>

                    <!-- Password setup fields after OTP verification -->
                    <div v-if="otpVerified" class="mt-6 space-y-4">
                        <h2 class="text-2xl font-semibold mb-2">Let’s set things up</h2>
                        <p class="text-gray-500 mb-4">Secure your account with a password.</p>

                        <div>
                            <label for="password" class="block text-gray-700 mb-1">Password</label>
                            <Password id="password" v-model="password" toggleMask class="w-full"
                                inputClass="w-full border rounded-lg px-4 py-3" placeholder="Enter password"
                                :feedback="false" />
                        </div>

                        <div>
                            <label for="confirmPassword" class="block text-gray-700 mb-1">Confirm password</label>
                            <Password id="confirmPassword" v-model="confirmPassword" toggleMask class="w-full"
                                inputClass="w-full border rounded-lg px-4 py-3" placeholder="Confirm password"
                                :feedback="false" />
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

                        <div class="flex mt-6">
                            <Button label="Change Password" severity="contrast"
                                :disabled="!password || !confirmPassword || password !== confirmPassword || (password && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(password))"
                                @click="finalSubmit" />
                        </div>
                    </div>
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
import { Head, useForm, usePage, router } from '@inertiajs/vue3';
import { useToast } from 'primevue';
import { ref, computed, onBeforeMount } from 'vue';
import sendpasswordotp from '../../routes/sendpasswordotp';
import verifypasswordotp from '../../routes/verifypasswordotp';
import changepassword from '../../routes/changepassword';
const selectedCountry = ref();
const countries = ref([]);
const toast = useToast();
const emailOrPhone = ref('');
const otp = ref('');
const otpSent = ref(false);
const canResend = ref(true);
const countdown = ref(30);
const otpFilled = ref(false);
const otpVerified = ref(false);
const signInType = ref('email'); // Default to email, can be toggled to phone

const password = ref('');
const confirmPassword = ref('');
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
        const res = await fetch('https://restcountries.com/v3.1/all?fields=name,cca2,idd');
        const data = await res.json();
        const parsed = data
            .map((c: any) => ({
                name: c.name.common,
                code: c.cca2,
                phoneCode: c.idd?.root
                    ? `${c.idd.root}${c.idd.suffixes ? c.idd.suffixes[0] : ''}`
                    : '',
                countryCode: c.cca2 // Add country code (ISO 3166-1 alpha-2)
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
let countdownTimer: ReturnType<typeof setInterval> | null = null;

const resendButtonLabel = computed(() => {
    return canResend.value ? 'Resend OTP' : 'Wait (' + countdown.value + 's)';
});

const handleSendOtp = async (e: Event) => {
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
        return;
    }

    try {
        const form = useForm({
            emailOrPhone: emailOrPhone.value,
            countryCode: countryCode.value,
        });
        form.post(sendpasswordotp.url(), {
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
                countdown.value = 30;
                toast.add({
                    severity: 'info',
                    summary: 'OTP Sent',
                    detail: page.props?.message || 'OTP sent successfully.',
                    group: 'br',
                    life: 3000,
                });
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
                    detail: errors.emailOrPhone || 'An error occurred while sending OTP.',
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
};

const submitOpt = async () => {
    if (!otp.value.trim() || otp.value.length !== 6) {
        toast.add({
            severity: 'error',
            summary: 'OTP Error',
            detail: 'Please enter a valid 6-digit OTP.',
            group: 'br',
            life: 3000,
        });
        return;
    }

    try {
        const form = useForm({
            emailOrPhone: emailOrPhone.value,
            otp: otp.value,
        });
        form.post(verifypasswordotp.url(), {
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
};

const finalSubmit = async () => {
    if (!password.value || !confirmPassword.value || password.value !== confirmPassword.value) {
        toast.add({
            severity: 'error',
            summary: 'Validation Error',
            detail: 'Please complete all fields correctly.',
            group: 'br',
            life: 3000,
        });
        return;
    }

    try {
        const form = useForm({
            contact: emailOrPhone.value,
            countryCode: countryCode.value,
            password: password.value,
            password_confirmation: confirmPassword.value,
        });
        form.post(changepassword.url(), {
            preserveState: true,
            preserveScroll: true,
            preserveUrl: true,
            onSuccess(page: any) {
                if (page.props?.success) {
                    toast.add({
                        severity: 'success',
                        summary: 'Account Created',
                        detail: page.props?.message || 'Account created successfully.',
                        group: 'br',
                        life: 3000,
                    });
                } else {
                    toast.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: page.props?.message || 'Failed to create account.',
                        group: 'br',
                        life: 3000,
                    });
                }
                router.visit('/');
            },
            onError(errors: any) {
                toast.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: errors.password || errors.contact || 'Failed to create account.',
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

.p-inputgroup .p-inputwrapper {
    flex: none;
    width: 20% !important;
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
.p-password-input:focus {
    border-color: black !important;
}

.p-inputtext:enabled:focus,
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
</style>
