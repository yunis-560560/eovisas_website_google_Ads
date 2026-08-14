<script setup lang="ts">
import FrontLayout from '../../../Layouts/FrontLayout.vue';

defineOptions({
  layout: FrontLayout,
});

import { usePage, Head, Link } from '@inertiajs/vue3';
import { computed, ref, onMounted } from 'vue';

const { props } = usePage();
const page = computed(() => {
  return props.page as any;
});

// Shadow Root Ref
const shadowHost = ref<HTMLElement | null>(null);

onMounted(() => {
  if (shadowHost.value) {
    const shadowRoot = shadowHost.value.attachShadow({ mode: 'open' });

    const style = document.createElement('style');
    style.textContent = `
      body, div {
        font-family: Arial, sans-serif;
        line-height: 1.6;
        word-wrap: break-word;
        padding: 0;
        margin: 0;
      }
      p { margin-bottom: 1em; }
      h1, h2, h3 { margin: 1em 0 0.5em; }
    `;

    const wrapper = document.createElement('div');
    wrapper.innerHTML = page.value.content || '';

    shadowRoot.appendChild(style);
    shadowRoot.appendChild(wrapper);
  }
});
</script>

<template>
  <Head>
    <title>{{ page.meta_title || page.title }}</title>
    <meta name="description" :content="page.meta_description" />
    <meta name="keywords" :content="page.meta_keywords" />
  </Head>
  <div class="container mx-auto mt-5 lg:px-7.5 px-2 lg:pt-5 lg:pb-10 mb-10">
    <Card>
      <template #content>
        <div class="text-center mb-10">
          <h1 class="text-3xl font-bold mb-2">{{ page.title }}</h1>
          <!-- Breadcrumb -->
          <nav class="text-sm text-gray-600">
            <ol class="list-reset flex justify-center">
              <li>
                <Link href="/" class="text-blue-500 hover:text-blue-700">Home</Link>
              </li>
              <li class="mx-2">/</li>
              <li class="text-gray-500">{{ page.title }}</li>
            </ol>
          </nav>
        </div>

        <!-- Shadow DOM container -->
        <div ref="shadowHost" style="min-height: 300px;"></div>
      </template>
    </Card>
  </div>
</template>
