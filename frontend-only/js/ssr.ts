// ssr.ts
import { createSSRApp, h } from "vue";
import { renderToString } from "@vue/server-renderer";
import { createInertiaApp } from "@inertiajs/vue3";
import createServer from "@inertiajs/vue3/server";

import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";
import { ToastService } from "primevue";

import "../css/app.css";
import "primeicons/primeicons.css";

createServer(
  (page) =>
    createInertiaApp({
        page,
        id: 'app-visa',
      render: renderToString,
      resolve: (name) => {
        const pages = import.meta.glob("./Pages/**/*.vue", {
          eager: true,
        }) as Record<string, { default: any }>;

        // More robust resolution (case-sensitive match on Unix, case-insensitive on Windows)
        const match = Object.entries(pages).find(([path]) =>
          path.endsWith(`/${name}.vue`)
        );

        if (!match) {
          console.error(`❌ SSR page not found: "${name}"`);
          console.log("Available SSR pages:", Object.keys(pages));
          throw new Error(`SSR page "${name}" not found.`);
        }

        return match[1].default;
      },
      setup({ App, props, plugin }) {
        return createSSRApp({
          render: () => h(App, props),
        })
          .use(plugin)
          .use(PrimeVue, {
            theme: {
              preset: Aura,
              options: {
                darkModeSelector: ".system",
              },
            },
          })
          .use(ToastService);
      },
    }),
  { cluster: true }
);
