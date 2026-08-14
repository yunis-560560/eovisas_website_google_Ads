const fs = require('fs');
let s = fs.readFileSync('js/mock-inertia.ts', 'utf8');

const countryPropStr = `
            country: {
                seo_title: 'Dubai Visa',
                name: 'Dubai',
                slug: 'dubai',
                visa_fee: '7499',
                currency: 'INR',
                heading: 'Select visa categories',
                description: '',
                hero: {
                    title: 'Apply, Fly, Dubai.',
                    description: 'Discover the best of Dubai with EXPLORE OVERSEAS. From the towering Burj Khalifa to thrilling desert adventures, we craft your ideal itinerary. Immerse yourself in a world of luxury and culture.',
                    images: ['https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80'],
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
                    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80',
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
                            description: "I'm extremely grateful for the support I received. The process was smooth, communication was clear, and he was very responsive throughout.",
                            image: 'https://thispersondoesnotexist.com',
                            name: 'Sowkya Reddy',
                            designation: 'Software Developer'
                        },
                        {
                            description: "I highly recommend Explore Overseas to anyone looking for reliable and efficient visa consulting services. Thank you to the team for the excellent service!",
                            image: 'https://thispersondoesnotexist.com',
                            name: 'Ellora priyadarshini',
                            designation: 'Software Engineer'
                        },
                        {
                            description: "The visa process was smooth and hassle-free! The team guided me at every step and ensured quick updates. Got my visa on time without any stress. Highly recommended!",
                            image: 'https://thispersondoesnotexist.com',
                            name: 'Anvitha Venne',
                            designation: 'Support'
                        }
                    ]
                }
            },
`;

// Replace existing country object
s = s.replace(/country:\s*\{[\s\S]*?testimonial:\s*\{[^\}]*\}\s*\},/, countryPropStr);
fs.writeFileSync('js/mock-inertia.ts', s, 'utf8');
console.log('Injected precise country data into mock-inertia.ts');
