const fs = require('fs');
let s = fs.readFileSync('js/mock-inertia.ts', 'utf8');

const prefix = `import { h, defineComponent, reactive } from 'vue';
import { useRouter } from 'vue-router';

export const globalStats = reactive([
    { number: '2014+', title: 'HAPPY CLIENTS' },
    { number: '195+', title: 'COUNTRIES COVERED' },
    { number: '98%', title: 'APPROVAL RATE' },
    { number: '4.9★', title: 'CUSTOMER RATING' },
    { number: 'Varies', title: 'DEPENDENT ON SELECTED COUNTRY' }
]);

if (typeof window !== 'undefined' && window.localStorage) {
    const saved = localStorage.getItem('happyClientsCount');
    if (saved) {
        globalStats[0].number = saved;
    }
}

export const incrementHappyClients = () => {
    let current = parseInt(globalStats[0].number.replace('+', ''));
    if (isNaN(current)) current = 2014;
    globalStats[0].number = \`\${current + 1}+\`;
    if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('happyClientsCount', globalStats[0].number);
    }
};

export const Link = defineComponent({`;

s = s.replace(/import \{ h, defineComponent \} from 'vue';.*?export const Link = defineComponent\(\{/, prefix);

s = s.replace(/props:\s*\{/, 'props: { get stats() { return globalStats; },');

s = s.replace(/stats:\s*\[[\s\S]*?DEPENDENT ON SELECTED COUNTRY'\s*\}\s*\],?/g, '');

fs.writeFileSync('js/mock-inertia.ts', s, 'utf8');
console.log('Fixed mock-inertia.ts properly');
