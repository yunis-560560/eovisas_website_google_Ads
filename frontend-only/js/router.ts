import { createRouter, createWebHistory } from 'vue-router';
import Home from './Pages/Frontend/Home.vue';
import About from './Pages/Frontend/About.vue';
import Blogs from './Pages/Frontend/Blogs.vue';
import Track from './Pages/Frontend/TrackApplication.vue';
import Tutorials from './Pages/Frontend/Tutorials.vue';
import CountryHome from './Pages/Frontend/Country-Home.vue';

const routes = [
    { path: '/', component: Home },
    { path: '/about', component: About },
    { path: '/blogs', component: Blogs },
    { path: '/track', component: Track },
    { path: '/tutorials', component: Tutorials },
    { path: '/country/:slug', component: CountryHome },
    // Catch-all
    { path: '/:pathMatch(.*)*', component: Home }
];

export const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        } else {
            return { top: 0, left: 0 };
        }
    }
});
