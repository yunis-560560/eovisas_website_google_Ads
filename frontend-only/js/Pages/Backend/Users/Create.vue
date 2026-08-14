<template>

  <Head>
    <title>
      {{ form.uuid ? 'Edit' : 'Create' }} {{ usertype.charAt(0).toUpperCase() + usertype.slice(1) }} - {{ AppName }}
    </title>
  </Head>

  <div class="container mx-auto">
    <div class="card px-5 shadow-lg py-5 rounded-lg">
      <h3 class="text-2xl font-bold mb-4">
        {{ form.uuid ? 'Edit' : 'Create' }} {{ usertype.charAt(0).toUpperCase() + usertype.slice(1) }} 
      </h3>
      <form @submit.prevent="submitForm" enctype="multipart/form-data">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="mb-4">
            <label for="name" class="block text-sm font-semibold mb-1">Name</label>
            <input type="text" id="name" name="name" v-model="form.name"
              class="border border-gray-300 rounded p-2 w-full" />
            <span class="text-red-500" v-if="errors.name">{{ errors.name }}</span>
          </div>
          <div class="mb-4">
            <label for="email" class="block text-sm font-semibold mb-1">Email</label>
            <input type="email" id="email" name="email" v-model="form.email"
              class="border border-gray-300 rounded p-2 w-full" />
            <span class="text-red-500" v-if="errors.email">{{ errors.email }}</span>
          </div>

          <div class="mb-4">
            <label for="phone" class="block text-sm font-semibold mb-1">Phone</label>
            <input type="text" id="phone" name="phone" v-model="form.phone"
              class="border border-gray-300 rounded p-2 w-full" />
            <span class="text-red-500" v-if="errors.phone">{{ errors.phone }}</span>
          </div>
          <div class="mb-4">
            <label for="password" class="block text-sm font-semibold mb-1">Password</label>
            <input type="password" id="password" name="password" v-model="form.password"
              class="border border-gray-300 rounded p-2 w-full" />
            <span class="text-red-500" v-if="errors.password">{{ errors.password }}</span>
          </div>

          <div class="mb-4" v-if="user.role !== 'admin' && usertype !== 'user'">
            <label for="role" class="block text-sm font-semibold mb-1">Role</label>
            <select id="role" name="role" v-model="form.role" class="border border-gray-300 rounded p-2 w-full">
              <option value="">Select Role</option>
              <option v-for="role in roles" :key="role.id" :value="role.name">{{ role.name }}</option>
            </select>
            <span class="text-red-500" v-if="errors.role">{{ errors.role }}</span>
          </div>

          <div class="mb-4">
            <label class="block text-sm font-semibold mb-1">Profile Picture</label>
            <input type="file" @change="onProfilePictureChange" accept="image/*"
              class="border border-gray-300 rounded p-2 w-full" />
            <div v-if="form.profile_picture_preview" class="mt-2">
              <img :src="form.profile_picture_preview" alt="Profile Preview"
                class="h-20 rounded-full border-2 border-dashed shadow-lg" />
            </div>
            <span class="text-red-500" v-if="errors.profile_picture">{{ errors.profile_picture }}</span>
          </div>
        </div>
        <div class="mt-6">
          <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            :disabled="form.processing">
            {{ form.uuid ? 'Update' : 'Create' }} {{ usertype.charAt(0).toUpperCase() + usertype.slice(1) }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppLayout from '@/Layouts/AppLayout.vue';
import { Head, usePage, router, useForm } from '@inertiajs/vue3';
import { computed } from 'vue';
import storeorupdate from '../../../routes/admin/users/storeorupdate';

interface Role {
  id: number | string;
  name: string;
}

interface User {
  uuid?: number | string;
  name?: string;
  email?: string;
  phone?: string;
  app_role?: number | string;
  role?: string | string;
  profile_picture?: string;
}

const { props } = usePage<{
  appName: string;
  user?: User;
  roles: Role[];
  usertype?: string;
}>();

const AppName = computed(() => props.appName);
const user: User = props.staff || {};
const roles: Role[] = props.roles || [];
const usertype = props.usertype || 'staff';
const form = useForm({
  uuid: user.uuid ?? null,
  name: user.name ?? '',
  email: user.email ?? '',
  phone: user.phone ?? '',
  password: '',
  role: user.app_role ?? '',
  profile_picture: null as File | null,
  profile_picture_preview: user.profile_picture ?? '',
});

const errors = computed<Record<string, string>>(() => form.errors || {});

function onProfilePictureChange(e: Event) {
  const target = e.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    form.profile_picture = target.files[0];
    form.profile_picture_preview = URL.createObjectURL(target.files[0]);
  } else {
    form.profile_picture = null;
    form.profile_picture_preview = '';
  }
}

const submitForm = () => {
  form.post(
    storeorupdate.url({ uuid: user.uuid ?? undefined, usertype: usertype ?? 'staff' }),
    {
      onSuccess: () => form.reset(),
      forceFormData: true,
    }
  );
};

defineOptions({
  layout: AppLayout,
});
</script>
