import { useState, useEffect } from 'react';
import Image from 'next/image';
import Logo from '@/public/exec.png'
import {
    Plane, Shield, Sparkles, Globe, Wine,
    Users, Clock, Star, CheckCircle, Phone,
    Mail, Menu, X, ChevronRight, Cloud,
    MapPin, Coffee, Briefcase, Wind, Navigation,
    Luggage, Headphones, Coffee as CoffeeIcon,
    Wifi, BookOpen, Wine as WineIcon,
    Building
} from 'lucide-react';
import Link from 'next/link';


export default function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);


    return (
        <nav className={`fixed w-full z-50 transition-all py-1 duration-500 ${scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-emerald-200 shadow-lg'
            : 'bg-transparent'
            }`}>
            <div className="max-w-5xl mx-auto ">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href={'/'}>
                        <div className="flex items-center space-x-2">
                            <Image src={Logo} alt='Logo' height={60} />
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-6">
                        {['Services', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href={`/${item.toLowerCase()}`}
                                className="text-gray-700 hover:text-emerald-700 font-medium text-xs tracking-wider relative group transition-colors duration-300"
                            >
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-emerald-600 to-amber-500 group-hover:w-full transition-all duration-300"></span>
                            </a>
                        ))}
                    </div>

                    {/* CTA Button */}
                    {/* <button className="hidden lg:flex items-center px-6 py-2 bg-linear-to-r from-emerald-800 to-emerald-900 text-yellow-100 text-xs font-semibold rounded-full hover:shadow-lg hover:shadow-emerald-600/20 transition-all duration-300 transform hover:-translate-y-0.5">
                        <Sparkles className="w-3 h-3 mr-1.5 text-amber-300" />
                        Reserve Access
                    </button> */}

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden text-gray-700 hover:text-emerald-700 transition-colors"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="lg:hidden mt-4 pb-3 space-y-3">
                        {['Experience', 'Services', 'Access', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="block text-gray-700 hover:text-emerald-700 font-medium text-sm py-1 transition-colors"
                                onClick={() => setMenuOpen(false)}
                            >
                                {item}
                            </a>
                        ))}
                        <button className="w-full py-2 bg-linear-to-r from-emerald-800 to-emerald-900 text-yellow-100 text-xs font-semibold rounded-full flex items-center justify-center mt-2">
                            <Sparkles className="w-3 h-3 mr-1.5 text-amber-300" />
                            Reserve Access
                        </button>
                    </div>
                )}
            </div>
        </nav>
    )
}
