const fs = require('fs');
let s = fs.readFileSync('js/mock-inertia.ts', 'utf8');

const newPostsStr = `posts: {
    data: [
        {
            id: 1,
            title: 'Greenland – Arctic Wonders, Natural Highlights & Best Time to Visit',
            slug: 'greenland',
            image: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80',
            excerpt: 'GREENLAND – NORTH AMERICA Greenland - What it\\'s Famous ForGreenland is one of the most unique and remote places on Earth. Here\\'s what makes it special...',
            created_at: 'April 16, 2026',
            shares: 10000,
            author: { name: 'Pavan', avatar: '' }
        },
        {
            id: 2,
            title: 'United States of America – Highlights, Attractions & Best Time to Visit',
            slug: 'usa',
            image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&q=80',
            excerpt: 'North America - Continent United states - North America United States Is Famous For🗽 Iconic Cities &amp; LandmarksNew York City - skyscrapers, Statue...',
            created_at: 'April 16, 2026',
            shares: 10000,
            author: { name: 'Pavan', avatar: '' }
        },
        {
            id: 3,
            title: 'Australian Capital Territory, Australia – Top Attractions & Best Time to Visit',
            slug: 'australia',
            image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80',
            excerpt: 'AUSTRALIAN CAPITAL TERRITORY - AUSTRALIA Australian Capital Territory (ACT) is famous for 🏛️ 1. Canberra – Australia\\'s capital city:Parliament House –...',
            created_at: 'April 16, 2026',
            shares: 10000,
            author: { name: 'Pavan', avatar: '' }
        },
        {
            id: 4,
            title: 'Finland – Europe Travel Guide',
            slug: 'finland',
            image: 'https://images.unsplash.com/photo-1531366935537-f5e5b565a4e3?auto=format&fit=crop&q=80',
            excerpt: 'Finland is known for its beautiful nature, lakes, and forests. Here is what you need to know before visiting this stunning European country...',
            created_at: 'April 15, 2026',
            shares: 8500,
            author: { name: 'Pavan', avatar: '' }
        },
        {
            id: 5,
            title: 'Bangladesh – Asia Travel Guide',
            slug: 'bangladesh',
            image: 'https://images.unsplash.com/photo-1587321307008-8e65fa896478?auto=format&fit=crop&q=80',
            excerpt: 'Bangladesh is a South Asian country with lush greenery and many waterways. Its Padma, Meghna, and Jamuna rivers create fertile plains...',
            created_at: 'April 14, 2026',
            shares: 6200,
            author: { name: 'Pavan', avatar: '' }
        },
        {
            id: 6,
            title: 'Northern Territory, Australia – Top Attractions & Best Time to Visit',
            slug: 'northern-territory',
            image: 'https://images.unsplash.com/photo-1518134346374-184f9d21cea2?auto=format&fit=crop&q=80',
            excerpt: 'Northern Territory is a massive territory in the central and central northern regions of Australia. It is known for its Outback desert landscapes...',
            created_at: 'April 13, 2026',
            shares: 4100,
            author: { name: 'Pavan', avatar: '' }
        },
        {
            id: 7,
            title: 'Sweden – Europe Travel Guide',
            slug: 'sweden',
            image: 'https://images.unsplash.com/photo-1509356843151-3e7d96241e11?auto=format&fit=crop&q=80',
            excerpt: 'Sweden is a Scandinavian nation with thousands of coastal islands and inland lakes, along with vast boreal forests and glaciated mountains...',
            created_at: 'April 12, 2026',
            shares: 3200,
            author: { name: 'Pavan', avatar: '' }
        },
        {
            id: 8,
            title: 'Pakistan – Asia Travel Guide',
            slug: 'pakistan',
            image: 'https://images.unsplash.com/photo-1586521995568-39abaa0c2311?auto=format&fit=crop&q=80',
            excerpt: 'Pakistan is a country in South Asia known for its stunning landscapes, high mountain peaks, and rich cultural heritage...',
            created_at: 'April 11, 2026',
            shares: 2800,
            author: { name: 'Pavan', avatar: '' }
        },
        {
            id: 9,
            title: 'Norway – Europe Travel Guide',
            slug: 'norway',
            image: 'https://images.unsplash.com/photo-1513515860215-20155b9e5900?auto=format&fit=crop&q=80',
            excerpt: 'Norway is a Scandinavian country encompassing mountains, glaciers and deep coastal fjords. Oslo, the capital, is a city of green spaces...',
            created_at: 'April 10, 2026',
            shares: 5500,
            author: { name: 'Pavan', avatar: '' }
        },
        {
            id: 10,
            title: 'India – Asia Travel Guide',
            slug: 'india',
            image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80',
            excerpt: 'India is a vast South Asian country with diverse terrain – from Himalayan peaks to Indian Ocean coastline – and history reaching back 5 millennia...',
            created_at: 'April 9, 2026',
            shares: 9200,
            author: { name: 'Pavan', avatar: '' }
        }
    ]
}, `;

// Replace the previous posts array with the new one containing 10 posts
s = s.replace(/posts:\s*\{\s*data:\s*\[[\s\S]*?\]\s*\},/, newPostsStr);
fs.writeFileSync('js/mock-inertia.ts', s, 'utf8');
console.log('Injected 10 posts data');
