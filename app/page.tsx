// app/page.tsx - Single Airport Executive Lounge (Zoomed Out Version)
'use client';

import {
  Plane, Shield, Sparkles, Globe, Wine,
  Users, Clock, Star, CheckCircle, Phone,
  Mail, Menu, X, ChevronRight, Cloud,
  MapPin, Coffee, Briefcase, Wind, Navigation,
  Luggage, Headphones, Coffee as CoffeeIcon,
  Wifi, BookOpen, Wine as WineIcon,
  Building
} from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import Logo from '@/public/exec.png'
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Air Travel Icons for Mosaic - Green and Gold colors
const airTravelIcons = [
  { icon: Plane, color: 'text-emerald-500', size: 'w-7 h-7' },
  { icon: Luggage, color: 'text-emerald-500', size: 'w-6 h-6' },
  { icon: Headphones, color: 'text-amber-500', size: 'w-6 h-6' },
  { icon: CoffeeIcon, color: 'text-yellow-500', size: 'w-6 h-6' },
  { icon: Wifi, color: 'text-emerald-500', size: 'w-6 h-6' },
  { icon: BookOpen, color: 'text-emerald-600', size: 'w-6 h-6' },
  { icon: WineIcon, color: 'text-amber-600', size: 'w-6 h-6' },
  { icon: MapPin, color: 'text-emerald-500', size: 'w-6 h-6' },
  { icon: Globe, color: 'text-emerald-400', size: 'w-6 h-6' },
  { icon: Building, color: 'text-emerald-500', size: 'w-6 h-6' },
  { icon: Users, color: 'text-amber-500', size: 'w-6 h-6' },
  { icon: Clock, color: 'text-yellow-500', size: 'w-6 h-6' },
];

// Mosaic Grid Component with green and gold icons
const AirTravelMosaic = () => {
  const [positions] = useState(() =>
    Array.from({ length: 40 }, () => ({
      x: Math.random() * 180,
      y: Math.random() * 180,
      delay: Math.random() * 5,
      speed: 0.5 + Math.random() * 2,
      icon: airTravelIcons[Math.floor(Math.random() * airTravelIcons.length)]
    }))
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {positions.map((pos, idx) => (
        <div
          key={idx}
          className="absolute opacity-15 hover:opacity-30 transition-opacity duration-500"
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            animation: `float ${10 / pos.speed}s ease-in-out infinite`,
            animationDelay: `${pos.delay}s`,
          }}
        >
          <div className={`${pos.icon.size} ${pos.icon.color} transform transition-transform duration-500 hover:scale-110`}>
            <pos.icon.icon className="w-full h-full" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default function ExecutiveLounge() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden" style={{ fontSize: '0.95rem' }}>
      <Navbar />

      {/* Hero Section with Enhanced Mosaic */}
      <section className="relative min-h-[90vh] pt-24 pb-16 px-4 overflow-hidden">
        {/* Enhanced Mosaic Background */}
        <AirTravelMosaic />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-white via-white/90 to-white -z-10"></div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-100 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-amber-100 rounded-full opacity-10 blur-3xl"></div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16">
            {/* Premium Badge */}
            <div className="inline-flex items-center px-4 py-1.5 bg-linear-to-r from-emerald-50 to-amber-50 border border-emerald-200 rounded-full mb-10">
              <Sparkles className="w-3 h-3 text-amber-500 mr-1.5" />
              <span className="text-xs font-bold text-emerald-800 tracking-wider">PREMIUM AIRPORT LOUNGE</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-6xl font-light text-gray-900 mb-8 leading-tight">
              <span className="block mb-2">EXECUTIVE</span>
              <span className="font-bold bg-linear-to-r from-emerald-900 via-emerald-800 to-emerald-700 bg-clip-text text-transparent">
                AIRPORT LOUNGE
              </span>
            </h1>

            {/* Airport Location */}
            <div className="inline-flex items-center px-5 py-2 bg-linear-to-r from-emerald-100 to-amber-100 rounded-lg mb-8">
              <Building className="w-4 h-4 text-emerald-700 mr-2" />
              <div className="text-left">
                <div className="text-xs text-gray-600">International Airport</div>
                <div className="text-base font-bold text-emerald-900">Terminal 3 • Concourse A</div>
              </div>
            </div>

            {/* Subtitle */}
            <div className="max-w-xl mx-auto mb-3">
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                An exclusive sanctuary within the airport where global executives find unparalleled
                service, privacy, and sophistication before their journey.
              </p>

              {/* Decorative Line */}
              <div className="flex items-center justify-center">
                <div className="w-20 h-px bg-linear-to-r from-transparent via-emerald-400 to-transparent"></div>
                <div className="mx-4 text-gray-300 text-lg">✧</div>
                <div className="w-20 h-px bg-linear-to-r from-transparent via-amber-400 to-transparent"></div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group px-12 py-4 bg-linear-to-r from-emerald-800 to-emerald-900 text-yellow-100 text-base font-semibold rounded-full hover:shadow-lg hover:shadow-emerald-600/30 transition-all duration-500 transform hover:-translate-y-0.5 flex items-center justify-center">
                <span className="mr-2">Book Your Visit</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-12 py-4 border-2 border-emerald-300 text-emerald-800 text-base font-semibold rounded-full hover:bg-emerald-50 transition-all duration-300 backdrop-blur-sm">
                Schedule Tour
              </button>
            </div>
          </div>

          {/* Scrolling Indicator */}
          {/* <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
            <div className="flex flex-col items-center">
              <div className="text-xs text-gray-400 mb-1 tracking-widest">DISCOVER MORE</div>
              <div className="w-px h-12 bg-linear-to-b from-emerald-500 via-amber-300 to-transparent animate-pulse"></div>
            </div>
          </div> */}
        </div>
      </section>

      {/* Premium Services Section */}
      <section id="services" className="py-20 px-4 bg-emerald-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Exclusive <span className="text-emerald-800">Services</span>
            </h2>
            <p className="text-base text-gray-600 max-w-xl mx-auto">
              Premium amenities designed exclusively for our executive guests
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid lg:grid-cols-3 gap-6 mb-20">
            {[
              {
                icon: Shield,
                title: 'Priority Access',
                description: 'Private entrance and express security screening for seamless airport transition.',
                features: ['Private screening area', 'Fast-track security', 'Personal assistance'],
                color: 'from-emerald-700 to-emerald-900'
              },
              {
                icon: Wine,
                title: 'Fine Dining',
                description: 'À la carte dining with seasonal menus curated by award-winning chefs.',
                features: ['Gourmet cuisine', 'Sommelier service', 'Private dining rooms'],
                color: 'from-amber-600 to-yellow-500'
              },
              {
                icon: Briefcase,
                title: 'Business Center',
                description: 'Private offices and meeting rooms with cutting-edge technology.',
                features: ['Video conferencing', 'Printing services', 'Dedicated support'],
                color: 'from-emerald-800 to-emerald-950'
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="group relative p-8 bg-white rounded-xl border border-gray-200 hover:border-emerald-300 shadow-md hover:shadow-lg transition-all duration-500"
              >
                {/* Hover Effect */}
                <div className="absolute inset-0 bg-linear-to-br from-emerald-50/0 to-amber-50/0 group-hover:from-emerald-50/50 group-hover:to-amber-50/50 rounded-xl transition-all duration-500"></div>

                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-lg bg-linear-to-br ${service.color} flex items-center justify-center mb-6 transform transition-transform duration-500 group-hover:scale-110`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed text-sm">{service.description}</p>

                  {/* Features */}
                  <div className="space-y-2">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 mr-2"></div>
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Services */}
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Wellness Spa',
                description: 'Private treatment rooms, massage services, and shower facilities for complete rejuvenation.',
                icon: Wind,
                color: 'text-emerald-600'
              },
              {
                title: 'Digital Lounge',
                description: 'Ultra-high-speed connectivity, private workstations, and charging stations.',
                icon: Wifi,
                color: 'text-emerald-700'
              },
            ].map((service, idx) => (
              <div key={idx} className="p-8 border border-gray-200 rounded-xl hover:border-emerald-300 transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className={`w-14 h-14 rounded-lg bg-linear-to-br from-emerald-100 to-amber-50 flex items-center justify-center shrink-0 ${service.color}`}>
                    <service.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Gallery */}
      <section id="experience" className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              The Lounge <span className="text-emerald-800">Experience</span>
            </h2>
            <p className="text-base text-gray-600 max-w-xl mx-auto">
              Immerse yourself in an environment designed for comfort, productivity, and luxury
            </p>
          </div>

          {/* Experience Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'Private Suites',
                description: 'Personalized spaces with runway views',
                icon: '🛋️',
                color: 'from-emerald-600 to-emerald-800'
              },
              {
                title: 'Concierge Desk',
                description: '24/7 personal assistance',
                icon: '🛎️',
                color: 'from-emerald-500 to-emerald-700'
              },
              {
                title: 'Premium Bar',
                description: 'Curated spirits and cocktails',
                icon: '🍸',
                color: 'from-amber-500 to-yellow-500'
              },
              {
                title: 'Board Rooms',
                description: 'Executive meeting facilities',
                icon: '💼',
                color: 'from-emerald-800 to-emerald-950'
              },
              {
                title: 'Spa Services',
                description: 'Massage and wellness treatments',
                icon: '🧖',
                color: 'from-emerald-600 to-emerald-800'
              },
              {
                title: 'Dining Area',
                description: 'Gourmet à la carte dining',
                icon: '🍽️',
                color: 'from-emerald-700 to-emerald-900'
              },
              {
                title: 'Tech Lounge',
                description: 'High-speed connectivity hub',
                icon: '💻',
                color: 'from-emerald-500 to-emerald-700'
              },
              {
                title: 'Library',
                description: 'Curated reading collection',
                icon: '📚',
                color: 'from-amber-600 to-amber-800'
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group p-6 border border-gray-200 rounded-xl hover:border-emerald-300 hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <div className={`text-2xl mb-4 transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-xs">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Access Information */}
      <section id="access" className="py-20 px-4 bg-orange-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Lounge <span className="text-emerald-800">Access</span>
            </h2>
            <p className="text-base text-gray-600 max-w-xl mx-auto">
              Information for accessing our exclusive executive lounge
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: 'Location',
                description: 'Find us within the airport terminal',
                icon: MapPin,
                details: [
                  { label: 'Terminal', value: 'Terminal 3' },
                  { label: 'Concourse', value: 'Concourse A' },
                  { label: 'Level', value: 'Level 2' },
                  { label: 'Near Gate', value: 'A15-A20' }
                ],
                color: 'from-emerald-700 to-emerald-900'
              },
              {
                title: 'Hours',
                description: 'Our lounge operating hours',
                icon: Clock,
                details: [
                  { label: 'Monday - Friday', value: '5:00 AM - 11:00 PM' },
                  { label: 'Saturday', value: '6:00 AM - 10:00 PM' },
                  { label: 'Sunday', value: '6:00 AM - 10:00 PM' },
                  { label: 'Holidays', value: '7:00 AM - 9:00 PM' }
                ],
                color: 'from-emerald-600 to-emerald-800'
              },
              {
                title: 'Entry',
                description: 'Requirements for lounge access',
                icon: Shield,
                details: [
                  { label: 'Priority Pass', value: 'Available' },
                  { label: 'Business Class', value: 'Included' },
                  { label: 'Day Pass', value: '$150' },
                  { label: 'Reservation', value: 'Recommended' }
                ],
                color: 'from-amber-600 to-yellow-500'
              },
            ].map((info, idx) => (
              <div key={idx} className="p-8 bg-white border border-gray-200 rounded-xl hover:border-emerald-300 transition-all duration-300">
                <div className={`w-14 h-14 rounded-lg bg-linear-to-br ${info.color} flex items-center justify-center mb-6`}>
                  <info.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2">{info.title}</h3>
                <p className="text-gray-600 mb-6 text-sm">{info.description}</p>

                <div className="space-y-3">
                  {info.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex justify-between items-center border-b border-gray-100 pb-2">
                      <span className="text-gray-500 text-xs">{detail.label}</span>
                      <span className="font-semibold text-gray-900 text-sm">{detail.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="relative bg-linear-to-br from-white to-emerald-50 rounded-xl border border-emerald-200 shadow-lg overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>

            {/* Floating Elements */}
            <div className="absolute top-4 right-4 animate-float">
              <div className="w-12 h-12 rounded-full bg-linear-to-r from-emerald-100 to-amber-100 flex items-center justify-center">
                <Plane className="w-6 h-6 text-emerald-700 transform -rotate-45" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 animate-float" style={{ animationDelay: '1s' }}>
              <div className="w-12 h-12 rounded-full bg-linear-to-r from-amber-100 to-yellow-100 flex items-center justify-center">
                <Star className="w-6 h-6 text-amber-500" />
              </div>
            </div>

            <div className="relative z-10 p-10 text-center">
              <div className="w-16 h-16 rounded-lg bg-linear-to-r from-emerald-800 to-emerald-900 flex items-center justify-center mx-auto mb-8">
                <Sparkles className="w-8 h-8 text-amber-300" />
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Experience <span className="text-emerald-800">Executive Luxury</span>
              </h2>

              <p className="text-base text-gray-600 mb-10 max-w-md mx-auto leading-relaxed">
                Reserve your access to the most exclusive lounge at the airport.
                Where every journey begins with comfort, privacy, and exceptional service.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="group px-12 py-4 bg-linear-to-r from-emerald-800 to-emerald-900 text-yellow-100 text-base font-semibold rounded-full hover:shadow-lg hover:shadow-emerald-600/30 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center">
                  <span className="mr-2">Book Now</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-12 py-4 border-2 border-emerald-300 text-emerald-800 text-base font-semibold rounded-full hover:bg-emerald-50 transition-all duration-300">
                  Contact Concierge
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Global Animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(5deg);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}