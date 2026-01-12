// app/contact/page.tsx
'use client';

import {
    Phone, Mail, MapPin, Clock, MessageSquare,
    Sparkles, ChevronRight, Plane, Shield,
    Building, CheckCircle, Headphones,
    Coffee, Wifi, Briefcase, ShieldCheck,
    Star, Users as UsersIcon, PhoneCall,
    Mailbox, Building2
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const contactMethods = [
    {
        title: 'Phone Reservations',
        description: 'Speak directly with our lounge concierge team',
        icon: Phone,
        details: [
            { label: 'Reservations Desk', value: '+263 (0) 00 000 0000', note: '24/7' },
            { label: 'Corporate Bookings', value: '+263 (0) 00 000 0001', note: 'Mon-Fri, 8AM-6PM' },
            { label: 'VIP Assistance', value: '+263 (0) 00 000 0002', note: '24/7 Priority Line' }
        ],
        color: 'from-emerald-700 to-emerald-900',
        action: 'Call Now'
    },
    {
        title: 'Email Inquiries',
        description: 'Send us detailed inquiries and requests',
        icon: Mail,
        details: [
            { label: 'General Inquiries', value: 'info@theexecutivelounge.co.zw', note: 'Within 24 hours' },
            { label: 'Reservations', value: 'reservations@theexecutivelounge.co.zw', note: 'Within 2 hours' },
            { label: 'VIP Concierge', value: 'concierge@theexecutivelounge.co.zw', note: 'Immediate Priority' }
        ],
        color: 'from-amber-600 to-yellow-500',
        action: 'Send Email'
    },
    {
        title: 'Visit Our Lounge',
        description: 'Experience our premium facilities firsthand',
        icon: MapPin,
        details: [
            { label: 'Terminal', value: 'Terminal 3', note: 'International Departures' },
            { label: 'Location', value: 'Concourse A, Level 2', note: 'Near Gates A15-A20' },
            { label: 'Airport', value: 'Zimbabwe International Airport', note: 'Harare' }
        ],
        color: 'from-emerald-800 to-emerald-950',
        action: 'Get Directions'
    }
];

const teamMembers = [
    {
        name: 'Sarah Chen',
        position: 'Head Concierge',
        expertise: 'VIP Services & Reservations',
        contact: 'sarah.chen@executivelounge.co.zw',
        Icon: UsersIcon // Changed to capital I for component
    },
    {
        name: 'David Okafor',
        position: 'Operations Manager',
        expertise: 'Facility & Event Management',
        contact: 'david.okafor@executivelounge.co.zw',
        Icon: ShieldCheck
    },
    {
        name: 'Amara Singh',
        position: 'Guest Relations',
        expertise: 'Membership & Special Requests',
        contact: 'amara.singh@executivelounge.co.zw',
        Icon: Star
    }
];

const quickServices = [
    {
        title: 'Instant Reservations',
        description: 'Book your lounge access in minutes',
        icon: PhoneCall,
        contact: '+263 (0) 00 000 0000'
    },
    {
        title: 'Email Support',
        description: 'Get detailed information via email',
        icon: Mailbox,
        contact: 'help@executivelounge.co.zw'
    },
    {
        title: 'On-site Assistance',
        description: 'Visit our reception for immediate help',
        icon: Building2,
        contact: 'Terminal 3, Concourse A'
    }
];

const operationalHours = [
    { day: 'Monday - Thursday', hours: '5:00 AM - 11:00 PM', status: 'Fully Operational' },
    { day: 'Friday', hours: '5:00 AM - 12:00 AM', status: 'Extended Hours' },
    { day: 'Saturday', hours: '6:00 AM - 11:00 PM', status: 'Fully Operational' },
    { day: 'Sunday', hours: '6:00 AM - 10:00 PM', status: 'Fully Operational' },
    { day: 'Public Holidays', hours: '7:00 AM - 9:00 PM', status: 'Limited Services' }
];

export default function ContactPage() {
    const handleContactAction = (method: typeof contactMethods[0]) => {
        if (method.title === 'Phone Reservations') {
            window.location.href = 'tel:+263000000000';
        } else if (method.title === 'Email Inquiries') {
            window.location.href = 'mailto:info@theexecutivelounge.co.zw';
        } else if (method.title === 'Visit Our Lounge') {
            // For demo purposes, you could integrate with Google Maps
            alert('Opening directions to Zimbabwe International Airport, Terminal 3');
        }
    };

    const handleQuickService = (service: typeof quickServices[0]) => {
        if (service.title === 'Instant Reservations') {
            window.location.href = 'tel:+263000000000';
        } else if (service.title === 'Email Support') {
            window.location.href = 'mailto:help@executivelounge.co.zw';
        } else if (service.title === 'On-site Assistance') {
            alert('Our lounge is located at Terminal 3, Concourse A, Level 2 near gates A15-A20');
        }
    };

    return (
        <div className="min-h-screen bg-white overflow-x-hidden" style={{ fontSize: '0.95rem' }}>
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-4 bg-gradient-to-br from-emerald-50 to-amber-50">
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>
                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-600 to-emerald-800 text-yellow-100 rounded-full mb-8">
                            <MessageSquare className="w-4 h-4 mr-2" />
                            <span className="text-sm font-semibold">CONTACT EXECUTIVE LOUNGE</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Get in <span className="text-emerald-800">Touch</span>
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Our dedicated team is ready to assist you with premium service and personalized attention
                        </p>
                    </div>
                </div>
            </section>

            {/* Quick Contact Section */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Quick <span className="text-emerald-800">Contact Options</span>
                        </h2>
                        <p className="text-base text-gray-600 max-w-2xl mx-auto">
                            Choose the most convenient way to reach our executive team
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 mb-20">
                        {quickServices.map((service, idx) => (
                            <div key={idx} className="group p-8 bg-gradient-to-br from-emerald-50 to-amber-50 rounded-xl border border-emerald-200 hover:border-emerald-300 transition-all duration-300 text-center">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center mx-auto mb-6">
                                    <service.icon className="w-8 h-8 text-yellow-100" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                                <p className="text-gray-600 mb-6">{service.description}</p>
                                <div className="text-xl font-bold text-emerald-800 mb-4">{service.contact}</div>
                            </div>
                        ))}
                    </div>

                    {/* Detailed Contact Methods */}
                    <div className="space-y-12">
                        {contactMethods.map((method, idx) => (
                            <div key={idx} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-lg">
                                <div className={`p-8 bg-gradient-to-r ${method.color} text-white`}>
                                    <div className="flex items-center">
                                        <method.icon className="w-10 h-10 mr-4" />
                                        <div>
                                            <h3 className="text-2xl font-bold">{method.title}</h3>
                                            <p className="text-emerald-100">{method.description}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8">
                                    <div className="grid md:grid-cols-3 gap-8">
                                        {method.details.map((detail, dIdx) => (
                                            <div key={dIdx} className="text-center">
                                                <div className="text-sm text-gray-500 mb-2">{detail.label}</div>
                                                <div className="text-lg font-bold text-gray-900 mb-2">{detail.value}</div>
                                                {detail.note && (
                                                    <div className="text-sm text-emerald-600">
                                                        {detail.note}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            {/* <section className="py-20 px-4 bg-gradient-to-br from-emerald-50 to-amber-50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Meet Our <span className="text-emerald-800">Executive Team</span>
                        </h2>
                        <p className="text-base text-gray-600 max-w-2xl mx-auto">
                            Dedicated professionals ready to provide personalized service
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {teamMembers.map((member, idx) => {
                            const Icon = member.Icon;
                            return (
                                <div key={idx} className="bg-white rounded-xl border border-gray-200 p-8 text-center hover:border-emerald-300 transition-all duration-300">
                                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-100 to-amber-100 flex items-center justify-center mx-auto mb-6">
                                        <Icon className="w-10 h-10 text-emerald-700" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                                    <div className="text-emerald-700 font-semibold mb-3">{member.position}</div>
                                    <p className="text-gray-600 mb-6">{member.expertise}</p>
                                    <div className="text-sm text-gray-500">{member.contact}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section> */}

            {/* Hours & Info */}
            <section className="py-20 px-4 bg-white">
                <div className="max-w-4xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Operating Hours */}
                        <div className="bg-gradient-to-br from-emerald-50 to-amber-50 rounded-xl p-8">
                            <div className="flex items-center mb-8">
                                <Clock className="w-8 h-8 text-emerald-700 mr-4" />
                                <h3 className="text-2xl font-bold text-gray-900">Operating Hours</h3>
                            </div>
                            <div className="space-y-4">
                                {operationalHours.map((hour, idx) => (
                                    <div key={idx} className="flex justify-between items-center border-b border-emerald-100 pb-4">
                                        <div>
                                            <div className="font-medium text-gray-900">{hour.day}</div>
                                            <div className="text-sm text-gray-500">{hour.status}</div>
                                        </div>
                                        <div className="font-semibold text-emerald-800">{hour.hours}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Additional Info */}
                        <div className="space-y-8">
                            <div className="bg-white border border-gray-200 rounded-xl p-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">Emergency Contact</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center p-4 bg-red-50 rounded-lg">
                                        <Shield className="w-6 h-6 text-red-600 mr-4" />
                                        <div>
                                            <div className="font-semibold text-gray-900">24/7 Emergency Line</div>
                                            <div className="text-2xl font-bold text-red-700">+263 (0) 00 000 9999</div>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600">
                                        For urgent matters requiring immediate attention outside regular hours.
                                    </p>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-emerald-50 to-amber-50 rounded-xl p-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">Visit Our Lounge</h3>
                                <div className="flex items-start">
                                    <Building className="w-6 h-6 text-emerald-700 mr-4 mt-1" />
                                    <div>
                                        <div className="font-semibold text-gray-900 mb-2">Executive Lounge</div>
                                        <div className="text-gray-600">Terminal 3, Concourse A, Level 2</div>
                                        <div className="text-gray-600">Zimbabwe International Airport</div>
                                        <div className="text-gray-600">Near Gates A15-A20</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}