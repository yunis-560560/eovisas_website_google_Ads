<template>
    <nav :class="isMobile ? '' : 'flex gap-2.5'">
        <div :class="isMobile ? 'flex flex-col gap-3' : 'flex gap-8'">
            <template v-for="item in menuItems" :key="item.name">
                <component
                    :is="item.external ? 'a' : Link"
                    :href="item.link"
                    class="menu-link text-xl flex items-center relative overflow-hidden"
                    :class="{
                        'lg:bg-black lg:text-white py-1 lg:px-3 rounded': currentUrl === item.link,
                        'text-gray-700 py-2 px-2': currentUrl !== item.link
                    }"
                >

                    <!-- Icon -->
                    <component :is="item.icon" class="w-5 h-5" />

                    &nbsp; {{ item.name }}
                </component>
                
            </template>

            <!-- Auth-related buttons -->
            <!-- <template v-if="!authUser">
                <Link :href="register.url()"
                    class="text-xl py-1 flex items-center gap-2"
                    :class="{ 'lg:bg-black lg:text-white py-1 lg:px-3 rounded': currentUrl === register.url() }">

                    <UserPlus class="w-5 h-5" />
                    Sign Up
                </Link>

                <Link :href="login.url()"
                    class="text-xl py-1 flex items-center gap-2"
                    :class="{ 'lg:bg-black lg:text-white py-1 lg:px-3 rounded': currentUrl === login.url() }">

                    <LogIn class="w-5 h-5" />
                    Login
                </Link>
            </template> -->


            <!-- <template v-else>
                <Link :href="myprofile.url()" class="text-xl py-1 flex items-center gap-2"
                    :class="{
                    'lg:bg-black lg:text-white py-1 lg:px-3 rounded': currentUrl === myprofile.url()
                }">
                    <User class="w-5 h-5" />
                    My Profile
                </Link>

                <Link :href="adminDashboard.url()" v-if="userType === 'backend'"
                    class="text-xl py-1 flex items-center gap-2" 
                    :class="{
                        'lg:bg-black lg:text-white py-1 lg:px-3 rounded': currentUrl === adminDashboard.url()
                    }">
                    <LayoutDashboard class="w-5 h-5" />
                    Admin Dashboard
                </Link>

                <Link :href="userlogout.url()" method="post"
                    class="text-xl flex items-center gap-2 py-1 lg:px-3 rounded hover:bg-gray-200 transition">
                    <LogOut class="w-5 h-5" />
                    Logout
                </Link>
            </template> -->

        </div>
    </nav>
</template>

<script setup lang="ts">
import { Link, usePage } from '@inertiajs/vue3';
import { computed, ref, onMounted, onBeforeUnmount } from 'vue';
import userlogout from '../../../routes/userlogout';
import register from '../../../routes/register';
import login from '../../../routes/login';
import trackApplication from '../../../routes/trackApplication';
import blogs from '../../../routes/blogs';
import about from '../../../routes/about';
import home from '../../../routes/home';
import myprofile from '../../../routes/myprofile';
import adminDashboard from '../../../routes/admin/dashboard';
import tutorials from '../../../routes/tutorials';
import myApplications from '../../../routes/myApplications';
import visaForms from '../../../routes/visa-forms/index';

import {
    Home,
    Info,
    BookOpen,
    Search,
    GraduationCap,
    FileText,
    User,
    LayoutDashboard,
    LogOut,
    Phone
} from 'lucide-vue-next';

import { LogIn, UserPlus } from 'lucide-vue-next';

const dropdownRef = ref<HTMLElement | null>(null);

function handleClickOutside(event: MouseEvent) {
    const target = event.target as Node;

    if (dropdownRef.value && !dropdownRef.value.contains(target)) {
        isOpen.value = false;
    }
}

onMounted(() => {
    document.addEventListener('click', handleClickOutside);
});

onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside);
});

const isOpen = ref(false);

defineProps<{ isMobile: boolean }>();

interface CustomPageProps {
    authUser?: any;
    [key: string]: unknown;
}

import { useRoute } from 'vue-router';

const page = usePage<CustomPageProps>();
const authUser = computed(() => (page.props as CustomPageProps).authUser);
const userType = computed(() => page.props.authUser?.userType || 'frontend');

// Use vue-router's route to make the URL reactively update during client-side navigation
const route = useRoute();
const currentUrl = computed(() => route?.path || usePage().url);
console.log('Current URL:', currentUrl.value);

// const menuItems = computed<Record<string, string>>(() => {
//     const items: Record<string, string> = {
//         'Home': home.url(),
//         'About Us': about.url(),
//         'Blogs': blogs.url(),
//         'Track': trackApplication.url(),
//         'Tutorials': tutorials.url(),
//     };

//     // ✅ Only for guest users (NOT logged in)
//     if (!authUser.value) {
//         items['My Applications'] = myApplications.list.url();
//     }

//     return items;
// });

const menuItems = computed(() => {
    const items = [
        { name: 'Home', link: home.url(), icon: Home },
        { name: 'About Us', link: about.url(), icon: Info },
        { name: 'Blogs', link: blogs.url(), icon: BookOpen },
        { name: 'Track', link: trackApplication.url(), icon: Search },
        { name: 'Tutorials', link: tutorials.url(), icon: GraduationCap },
        // { name: '9515813111', link: 'tel:9515813111', icon: Phone, external: true },
    ];

    // if (!authUser.value) {
    //     items.push({
    //         name: 'My Applications',
    //         link: myApplications.list.url(),
    //         icon: FileText
    //     });
    // }

    return items;
});
</script>

<style scoped>

.menu-link{
    transition: all 0.35s ease;
    border-radius: 12px;
    position: relative;
    z-index: 1;
}

.menu-link::before{
    content: '';
    position: absolute;
    inset: 0;
    background: #a3a2a238;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.35s ease;
    z-index: -1;
    border-radius: 12px;
}

.menu-link:hover::before{
    transform: scaleX(1);
}

.menu-link:hover{
    transform: translateY(-2px);
}

.menu-link svg{
    transition: transform 0.3s ease;
}

.menu-link:hover svg{
    transform: scale(1.15);
}
</style>
