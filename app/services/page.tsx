// app/services/page.tsx
'use client';

import {
    Shield, Wine, Briefcase, Wind, Wifi, Users,
    Clock, Star, Coffee, Luggage, Headphones,
    Sparkles, Phone, Mail, MapPin, Building,
    CheckCircle, ChevronRight, Plane, Globe,
    BookOpen, Wine as WineIcon, Monitor,
    ShieldCheck, Users as UsersIcon, BriefcaseBusiness,
    Coffee as CoffeeIcon, Utensils, Tv, GamepadIcon
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { useState } from 'react';

const serviceCategories = [
    {
        id: 'wellness',
        title: 'Wellness & Relaxation',
        description: 'Rejuvenate your mind and body during your travel',
        icon: Wind,
        color: 'from-emerald-600 to-emerald-800',
        services: [
            {
                name: 'Spa Treatments',
                description: 'Professional massage therapy and spa treatments',
                features: ['Swedish massage', 'Aromatherapy', 'Reflexology', 'Hot stone therapy'],
                duration: '30-90 mins',
                icon: Headphones
            },
            {
                name: 'Shower Suites',
                description: 'Private shower facilities with luxury amenities',
                features: ['Rainfall showers', 'Luxury toiletries', 'Fresh towels', 'Hair dryers'],
                duration: 'Unlimited',
                icon: Coffee
            },
            {
                name: 'Quiet Zones',
                description: 'Peaceful areas for meditation and relaxation',
                features: ['Soundproof pods', 'Ambient lighting', 'Comfort seating', 'White noise'],
                duration: 'Unlimited',
                icon: Shield
            }
        ]
    },
    {
        id: 'business',
        title: 'Business Facilities',
        description: 'Productive workspaces for business travelers',
        icon: Briefcase,
        color: 'from-emerald-800 to-emerald-950',
        services: [
            {
                name: 'Meeting Rooms',
                description: 'Private meeting rooms with advanced technology',
                features: ['Video conferencing', 'Presentation screens', 'Whiteboards', 'Catering'],
                duration: 'Hourly rates',
                icon: Monitor
            },
            {
                name: 'Private Offices',
                description: 'Individual offices for focused work',
                features: ['Soundproof', 'Ergonomic chairs', 'Multiple monitors', 'Phone booths'],
                duration: 'Hourly rates',
                icon: BriefcaseBusiness
            },
            {
                name: 'Print & Copy Center',
                description: 'Complete document services',
                features: ['High-speed printing', 'Scanning', 'Binding', 'Laminating'],
                duration: 'Per page',
                icon: BookOpen
            }
        ]
    },
    {
        id: 'dining',
        title: 'Dining Experience',
        description: 'Culinary delights and premium beverages',
        icon: Wine,
        color: 'from-amber-600 to-yellow-500',
        services: [
            {
                name: 'Gourmet Restaurant',
                description: 'À la carte dining with international cuisine',
                features: ['Seasonal menus', 'Chef\'s specials', 'Wine pairing', 'Private tables'],
                duration: 'All day',
                icon: Utensils
            },
            {
                name: 'Premium Bar',
                description: 'Curated selection of spirits and cocktails',
                features: ['Signature cocktails', 'Fine wines', 'Champagne', 'Sommelier service'],
                duration: 'All day',
                icon: WineIcon
            },
            {
                name: 'Coffee Lounge',
                description: 'Specialty coffee and light snacks',
                features: ['Single origin coffee', 'Pastries', 'Tea selection', 'Juice bar'],
                duration: 'All day',
                icon: CoffeeIcon
            }
        ]
    }
];

const exclusiveFeatures = [
    {
        icon: Globe,
        title: 'Global Access',
        description: 'Access to our partner lounges worldwide',
        stats: '200+ Locations'
    },
    {
        icon: ShieldCheck,
        title: 'Priority Security',
        description: 'Fast-track security and immigration clearance',
        stats: '15 Min Average'
    },
    {
        icon: UsersIcon,
        title: 'Personal Concierge',
        description: 'Dedicated assistant for all your needs',
        stats: '24/7 Service'
    },
    {
        icon: Clock,
        title: 'Flexible Hours',
        description: 'Early access and late departure options',
        stats: 'Extended Hours'
    }
];

const entertainmentOptions = [
    {
        icon: Tv,
        title: 'Entertainment Lounge',
        description: 'Latest movies, sports channels, and news',
        features: ['4K Screens', 'Noise-cancelling headphones', 'Private viewing pods']
    },
    {
        icon: GamepadIcon,
        title: 'Gaming Zone',
        description: 'Latest gaming consoles and virtual reality',
        features: ['PS5 & Xbox Series X', 'VR stations', 'Tournament setups']
    },
    {
        icon: BookOpen,
        title: 'Library & Reading',
        description: 'Curated collection of books and magazines',
        features: ['International publications', 'Digital library', 'Quiet reading areas']
    }
];

export default function ServicesPage() {
    const [activeCategory, setActiveCategory] = useState('wellness');

    return (
        <div className="min-h-screen bg-white overflow-x-hidden" style={{ fontSize: '0.95rem' }}>
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-4 bg-gradient-to-br from-emerald-50 to-amber-50">
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>
                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-600 to-emerald-800 text-yellow-100 rounded-full mb-8">
                            <Sparkles className="w-4 h-4 mr-2" />
                            <span className="text-sm font-semibold">PREMIUM AMENITIES</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Our <span className="text-emerald-800">Premium Services</span>
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
                            Experience a curated selection of premium services designed to transform your airport journey into a luxurious retreat
                        </p>

                        {/* Category Navigation */}
                        <div className="flex flex-wrap justify-center gap-3 mb-12">
                            {serviceCategories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setActiveCategory(category.id)}
                                    className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${activeCategory === category.id
                                            ? 'bg-emerald-800 text-yellow-100 shadow-lg'
                                            : 'bg-white text-gray-700 hover:bg-emerald-50 border border-emerald-200'
                                        }`}
                                >
                                    {category.title}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Services */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    {serviceCategories.map((category) => (
                        activeCategory === category.id && (
                            <div key={category.id} className="animate-fadeIn">
                                <div className="flex items-center justify-center mb-12">
                                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mr-4`}>
                                        <category.icon className="w-8 h-8 text-white" />
                                    </div>
                                    <div className="text-center">
                                        <h2 className="text-3xl font-bold text-gray-900 mb-2">{category.title}</h2>
                                        <p className="text-gray-600">{category.description}</p>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-3 gap-8">
                                    {category.services.map((service, idx) => (
                                        <div
                                            key={idx}
                                            className="group bg-white rounded-xl border border-gray-200 hover:border-emerald-300 shadow-lg hover:shadow-xl transition-all duration-500 p-8"
                                        >
                                            <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-6`}>
                                                <service.icon className="w-7 h-7 text-white" />
                                            </div>

                                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.name}</h3>
                                            <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                                            <div className="space-y-3 mb-6">
                                                {service.features.map((feature, fIdx) => (
                                                    <div key={fIdx} className="flex items-center">
                                                        <CheckCircle className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0" />
                                                        <span className="text-gray-700">{feature}</span>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="flex justify-between items-center pt-6 border-t border-gray-100">
                                                <span className="text-sm text-gray-500">Duration: {service.duration}</span>
                                                <Link
                                                    href="/contact"
                                                    className="text-emerald-700 font-semibold hover:text-emerald-800 transition-colors flex items-center"
                                                >
                                                    Book Service
                                                    <ChevronRight className="w-4 h-4 ml-1" />
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )
                    ))}
                </div>
            </section>

            {/* Exclusive Features */}
            <section className="py-20 px-4 bg-gradient-to-br from-emerald-50 to-amber-50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Exclusive <span className="text-emerald-800">Member Benefits</span>
                        </h2>
                        <p className="text-base text-gray-600 max-w-2xl mx-auto">
                            Additional perks that come with our premium lounge access
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {exclusiveFeatures.map((feature, idx) => (
                            <div
                                key={idx}
                                className="group bg-white rounded-xl border border-gray-200 hover:border-emerald-300 transition-all duration-300 p-8 text-center"
                            >
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-100 to-amber-100 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
                                    <feature.icon className="w-8 h-8 text-emerald-700" />
                                </div>
                                <div className="text-2xl font-bold text-emerald-800 mb-2">{feature.stats}</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Entertainment Section */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Entertainment & <span className="text-emerald-800">Leisure</span>
                        </h2>
                        <p className="text-base text-gray-600 max-w-2xl mx-auto">
                            Stay entertained and relaxed during your wait
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {entertainmentOptions.map((option, idx) => (
                            <div
                                key={idx}
                                className="group bg-white rounded-xl border border-gray-200 hover:border-emerald-300 shadow-lg hover:shadow-xl transition-all duration-500 p-8"
                            >
                                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-amber-100 to-yellow-100 flex items-center justify-center mb-6">
                                    <option.icon className="w-7 h-7 text-amber-600" />
                                </div>

                                <h3 className="text-2xl font-bold text-gray-900 mb-3">{option.title}</h3>
                                <p className="text-gray-600 mb-6 leading-relaxed">{option.description}</p>

                                <div className="space-y-3">
                                    {option.features.map((feature, fIdx) => (
                                        <div key={fIdx} className="flex items-center bg-amber-50/50 rounded-lg px-4 py-3">
                                            <div className="w-2 h-2 rounded-full bg-amber-500 mr-3"></div>
                                            <span className="text-gray-700">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-emerald-900/5 to-amber-900/5">
                <div className="max-w-3xl mx-auto">
                    <div className="relative bg-gradient-to-br from-white to-emerald-50 rounded-xl border border-emerald-200 shadow-lg overflow-hidden">
                        <div className="p-12 text-center">
                            <div className="w-20 h-20 rounded-lg bg-gradient-to-r from-emerald-800 to-emerald-900 flex items-center justify-center mx-auto mb-8">
                                <Plane className="w-10 h-10 text-amber-300 transform -rotate-45" />
                            </div>

                            <h2 className="text-3xl font-bold text-gray-900 mb-6">
                                Elevate Your <span className="text-emerald-800">Travel Experience</span>
                            </h2>

                            <p className="text-base text-gray-600 mb-10 max-w-md mx-auto leading-relaxed">
                                Experience the difference with our premium services. Book your access today and transform your airport journey.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/contact"
                                    className="group px-12 py-4 bg-gradient-to-r from-emerald-800 to-emerald-900 text-yellow-100 text-base font-semibold rounded-full hover:shadow-lg hover:shadow-emerald-600/30 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center"
                                >
                                    <span className="mr-2">Book Now</span>
                                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link
                                    href="/contact"
                                    className="px-12 py-4 border-2 border-emerald-300 text-emerald-800 text-base font-semibold rounded-full hover:bg-emerald-50 transition-all duration-300"
                                >
                                    Contact Concierge
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />

            <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
        </div>
    );
}