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

export const Link = defineComponent({
    props: ['href'],
    setup(props, { slots }) {
        const router = useRouter();
        return () => h('a', {
            href: props.href,
            onClick: (e: Event) => {
                e.preventDefault();
                router.push(props.href);
            }
        }, slots.default ? slots.default() : []);
    }
});

export const usePage = () => {
    return {
        url: window.location.pathname,
        props: {
            get stats() { return globalStats; },
`;

// Remove the old first line
s = s.replace(/import \{ h, defineComponent \}.*?props: \{/, prefix);

// Remove the old stats array
s = s.replace(/stats:\s*\[[\s\S]*?DEPENDENT ON SELECTED COUNTRY' \}\n\s*\]/, '');

fs.writeFileSync('js/mock-inertia.ts', s, 'utf8');
console.log('Fixed mock-inertia.ts');
