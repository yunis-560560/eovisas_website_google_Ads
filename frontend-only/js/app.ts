import "../css/app.css";

import { createApp, h } from "vue";
import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";
import "primeicons/primeicons.css";
import { ConfirmationService, ToastService } from "primevue";
import { router as vueRouter } from "./router";
import { RouterView } from "vue-router";

import FrontLayout from "./Layouts/FrontLayout.vue";

// Main App component that just renders the router view
const App = {
    render: () => h(FrontLayout, null, {
        default: () => h(RouterView)
    })
};

const app = createApp(App);

// Listen for mocked inertia visits
window.addEventListener('inertia-visit', (e: any) => {
    vueRouter.push(e.detail);
});

app.use(vueRouter)
   .use(PrimeVue, {
       theme: {
           preset: Aura,
           options: {
               darkModeSelector: ".system",
           },
       },
   })
   .use(ToastService)
   .use(ConfirmationService)
   .mount("#app-visa");
