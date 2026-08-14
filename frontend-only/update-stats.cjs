const fs = require('fs');
let s = fs.readFileSync('js/mock-inertia.ts', 'utf8');
const newStats = `stats: [
    { number: '2014+', title: 'HAPPY CLIENTS' },
    { number: '195+', title: 'COUNTRIES COVERED' },
    { number: '98%', title: 'APPROVAL RATE' },
    { number: '4.9★', title: 'CUSTOMER RATING' },
    { number: 'Varies', title: 'DEPENDENT ON SELECTED COUNTRY' }
]`;
s = s.replace(/stats:\s*\[.*?\]/g, newStats);
fs.writeFileSync('js/mock-inertia.ts', s, 'utf8');
console.log('Replaced stats array');
