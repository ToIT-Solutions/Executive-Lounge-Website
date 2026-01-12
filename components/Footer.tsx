import React from 'react'
import {
    Plane, Shield, Sparkles, Globe, Wine,
    Users, Clock, Star, CheckCircle, Phone,
    Mail, Menu, X, ChevronRight, Cloud,
    MapPin, Coffee, Briefcase, Wind, Navigation,
    Luggage, Headphones, Coffee as CoffeeIcon,
    Wifi, BookOpen, Wine as WineIcon,
    Building
} from 'lucide-react';


export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-linear-to-b from-emerald-900 to-emerald-950 text-white pt-16 pb-8 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="grid lg:grid-cols-4 gap-10 mb-12">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-8 h-8 bg-linear-to-br from-emerald-700 to-emerald-900 rounded-lg flex items-center justify-center">
                                <Plane className="w-5 h-5 text-amber-200 transform -rotate-45" />
                            </div>
                            <div>
                                <div className="text-lg font-bold">EXECUTIVE</div>
                                <div className="text-xs text-emerald-300 font-medium tracking-widest">LOUNGE</div>
                            </div>
                        </div>
                        <p className="text-emerald-200 text-xs leading-relaxed">
                            An exclusive sanctuary within International Airport.
                            Redefining luxury air travel with unparalleled service and sophistication.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-bold mb-4 text-amber-100">Experience</h4>
                        <div className="space-y-2">
                            {['Services', 'Contact'].map((link) => (
                                <a key={link} href={`/${link.toLowerCase()}`} className="block text-emerald-200 hover:text-amber-300 transition-colors text-xs group">
                                    <span className="flex items-center">
                                        <div className="w-1 h-1 rounded-full bg-amber-500 mr-1.5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        {link}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-sm font-bold mb-4 text-amber-100">Contact</h4>
                        <div className="space-y-3">
                            <div className="flex items-center group">
                                <div className="w-7 h-7 rounded bg-linear-to-r from-emerald-800/50 to-amber-900/50 flex items-center justify-center mr-2">
                                    <Phone className="w-2.5 h-2.5 text-amber-300" />
                                </div>
                                <div>
                                    <div className="text-xs text-emerald-200">Lounge Desk</div>
                                    <div className="font-medium text-amber-100 text-xs">+263 (0) 00 000 0000</div>
                                </div>
                            </div>
                            <div className="flex items-center group">
                                <div className="w-7 h-7 rounded bg-linear-to-r from-emerald-800/50 to-amber-900/50 flex items-center justify-center mr-2">
                                    <Mail className="w-2.5 h-2.5 text-amber-300" />
                                </div>
                                <div>
                                    <div className="text-xs text-emerald-200">Email</div>
                                    <div className="font-medium text-amber-100 text-xs">info@theexecutivelounge.co.zw</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Location */}
                    <div>
                        <h4 className="text-sm font-bold mb-4 text-amber-100">Location</h4>
                        <div className="space-y-2">
                            <div className="flex items-start">
                                <MapPin className="w-3.5 h-3.5 text-amber-300 mr-2 mt-0.5 shrink-0" />
                                <div>
                                    <div className="font-medium text-amber-100 text-xs">The Executive Lounge</div>
                                    <div className="text-emerald-200 text-xs mt-0.5">Departures Terminal (Airside)</div>
                                    <div className="text-emerald-200 text-xs">Zimbabwe International Airport</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-4 border-t border-emerald-800 flex flex-col md:flex-row justify-between items-center">
                    <div className="text-emerald-300 text-xs mb-2 md:mb-0">
                        © {currentYear} The Executive Lounge. All rights reserved.
                    </div>
                    <div className="flex space-x-4">
                        <a href="#" className="text-emerald-300 hover:text-amber-300 transition-colors text-xs">Privacy Policy</a>
                        <a href="#" className="text-emerald-300 hover:text-amber-300 transition-colors text-xs">Terms of Service</a>
                        {/* <a href="#" className="text-emerald-300 hover:text-amber-300 transition-colors text-xs">Accessibility</a> */}
                    </div>
                </div>
            </div>
        </footer>
    )
}
