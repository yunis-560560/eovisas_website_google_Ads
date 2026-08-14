const fs = require('fs');
let s = fs.readFileSync('js/mock-inertia.ts', 'utf8');

let countryStart = s.indexOf('country: {');
if (countryStart === -1) {
    // maybe it is already get country()
    countryStart = s.indexOf('get country() {');
}

if (countryStart === -1) {
    console.log("Could not find 'country: {' or 'get country() {'");
    process.exit(1);
}

// Find the start of the next property after country, which is 'posts: {' or 'destinations: ['
const postsStart = s.indexOf('posts: {', countryStart);
let nextStart = postsStart !== -1 ? postsStart : s.indexOf('destinations: [', countryStart);

if (nextStart === -1) {
    console.log("Could not find next property after country");
    process.exit(1);
}

// Extract everything before country and everything after country
const before = s.substring(0, countryStart);
const after = s.substring(nextStart);

const dynamicCountryProp = `get country() {
                const url = window.location.pathname;
                const slug = url.replace('/country/', '').replace(/\\/$/, '');
                const dests = this.destinations || [];
                const matchedDest = dests.find(d => d.slug === slug) || dests[0] || { name: 'Dubai', visa_fee: '7499', image: '' };
                const name = matchedDest.name;
                
                return {
                    seo_title: name + ' Visa',
                    name: name,
                    slug: slug,
                    visa_fee: matchedDest.visa_fee || '5000',
                    currency: matchedDest.currency || 'INR',
                    heading: 'Select visa categories',
                    description: '',
                    travelling_title: 'Travelling to ' + name + ' is now easier than ever',
                    travelling_description: matchedDest.description || 'At EXPLORE OVERSEAS, Our expert team provides end-to-end guidance, from document preparation to application submission, ensuring a smooth and efficient process.',
                    hero: {
                        heading: 'Apply, Fly, ' + name + '.',
                        paragraph: 'Dreaming of ' + name + '\\\\'s stunning beaches? We make the visa process simple. At EXPLORE OVERSEAS, we guide you through every step, from document preparation to submission.',
                        btn_text: 'Get Started',
                        images: [matchedDest.image || 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80'],
                        required_documents: [
                            'Passport front and back copy',
                            'Digital photo (35 x 45 mm)',
                            'Proof of Accommodation',
                            'Flight Tickets',
                            'Identification Proof (Aadhaar, PAN)',
                            'Invitation Letter (Business Purpose)'
                        ]
                    },
                    visa_types: ['business', 'tourist', 'student'],
                    visa_types_data: {
                        business: 'evisas',
                        tourist: 'evisas',
                        student: 'static_form'
                    },
                    how_it_work: {
                        heading: 'How it works',
                        subheading: 'Applying for your visa is simple and hassle-free with EXPLORE OVERSEAS. Choose your destination, submit your details, and let our team handle the rest.',
                        steps: [
                            {
                                title: 'Choose country & upload documents',
                                description: 'Select your destination country, then upload your passport photo, passport copy, and basic travel details through our secure online application.'
                            },
                            {
                                title: 'Complete secure payment',
                                description: 'Make the payment securely to start your visa processing immediately.'
                            },
                            {
                                title: 'Relax while we process',
                                description: 'Our team handles the complete visa process and keeps you updated until your application is completed.'
                            }
                        ]
                    },
                    why_choose_us: {
                        heading: 'Why choose us',
                        subheading: 'Trusted Visa Services for Worldwide Travel',
                        year_of_experience: '5',
                        image: matchedDest.image || 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80',
                        steps: [
                            {
                                title: 'Experienced Visa Experts',
                                description: 'Professional support with accurate and reliable visa processing.'
                            },
                            {
                                title: 'Affordable Service Fees',
                                description: 'Simple and transparent pricing with lower service charges.'
                            },
                            {
                                title: 'Fast Visa Processing',
                                description: 'Quick application handling with timely updates.'
                            }
                        ],
                        btn_text: 'Get started',
                        btn_link: '#',
                        phone_number: '9515813111'
                    },
                    testimonial: {
                        heading: 'Testimonials',
                        subheading: 'What our clients says',
                        testimonials: [
                            {
                                description: "I wholeheartedly recommend Explore Overseas to anyone in need of visa services. Your team\\\\'s dedication to excellence has made my travel plans smoother and more enjoyable.",
                                image: 'https://thispersondoesnotexist.com',
                                name: 'Rajashekar',
                                designation: 'Business'
                            },
                            {
                                description: "When I need an expert opinion or approval, I know I can rely on your agency. Thank you for all your help-I will be recommending you to everyone.",
                                image: 'https://thispersondoesnotexist.com',
                                name: 'Shalom Raj',
                                designation: 'Software Engineer'
                            },
                            {
                                description: "Good and reliable service, got my Visa in just 3 days. Thank you Explore Overseas!",
                                image: 'https://thispersondoesnotexist.com',
                                name: 'Bishaka',
                                designation: 'Software Engineer'
                            }
                        ]
                    }
                };
            },
            `;

const finalS = before + dynamicCountryProp + after;
fs.writeFileSync('js/mock-inertia.ts', finalS, 'utf8');
console.log('Successfully injected robust dynamic country getter');
