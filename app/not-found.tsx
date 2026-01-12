// app/not-found.tsx
'use client';

import { Plane, Cloud, Navigation, Home, WifiOff, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function NotFound() {
    const [connectionLost, setConnectionLost] = useState(false);
    const [engineTrouble, setEngineTrouble] = useState(false);

    useEffect(() => {
        // Simulate connection issues
        const connectionInterval = setInterval(() => {
            setConnectionLost(prev => !prev);
        }, 3000);

        // Simulate engine trouble
        const engineInterval = setInterval(() => {
            setEngineTrouble(prev => !prev);
        }, 2000);

        return () => {
            clearInterval(connectionInterval);
            clearInterval(engineInterval);
        };
    }, []);

    return (
        <div className="h-screen w-screen bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-700 overflow-hidden relative">
            {/* Animated Clouds */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(8)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute text-emerald-300/20"
                        style={{
                            top: `${20 + i * 10}%`,
                            left: `${i * 15}%`,
                            fontSize: `${80 + i * 20}px`,
                            animation: `cloudFloat ${15 + i * 5}s linear infinite`,
                            animationDelay: `${i * 2}s`,
                        }}
                    >
                        <Cloud />
                    </div>
                ))}
            </div>

            {/* Glitch Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-400/5 to-transparent animate-pulse"></div>

            {/* Main Content - Centered */}
            <div className="relative z-20 h-full flex flex-col items-center justify-center px-4">
                {/* Error Display */}
                <div className="text-center mb-8">
                    {/* Animated Error Code */}
                    <div className="relative inline-block mb-6">
                        <div className="text-[120px] md:text-[140px] font-black text-yellow-100 leading-none">
                            4
                            <span className={`inline-block ${engineTrouble ? 'animate-shake' : ''}`}>
                                0
                            </span>
                            4
                        </div>
                        <div className="absolute -top-2 -right-2">
                            <div className={`w-8 h-8 rounded-full ${connectionLost ? 'bg-red-500' : 'bg-amber-500'} animate-pulse`}></div>
                        </div>
                    </div>

                    {/* Error Message */}
                    <h1 className="text-3xl md:text-4xl font-bold text-yellow-50 mb-4">
                        Flight Path <span className="text-amber-300">Not Found</span>
                    </h1>
                    <p className="text-emerald-100 text-lg mb-8 max-w-md mx-auto">
                        The executive lounge you&apos;re looking for has taken an unexpected detour through the digital clouds.
                    </p>
                </div>

                {/* Plane Animation Container */}
                <div className="relative w-64 h-32 mb-10">
                    {/* Flight Path Line */}
                    <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-300/30 to-transparent"></div>

                    {/* Animated Plane */}
                    <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${engineTrouble ? 'animate-engineTrouble' : 'animate-float'}`}>
                        <div className="relative">
                            <Plane className="w-16 h-16 text-yellow-100 transform -rotate-45" />
                            {/* Engine Trouble Indicator */}
                            {engineTrouble && (
                                <div className="absolute -top-2 -right-2">
                                    <AlertTriangle className="w-6 h-6 text-red-400 animate-pulse" />
                                </div>
                            )}
                            {/* Smoke trails */}
                            <div className="absolute -right-6 top-1/2 transform -translate-y-1/2 flex space-x-1">
                                {[...Array(3)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={`w-1 h-8 bg-gradient-to-t ${engineTrouble ? 'from-red-400/50 to-transparent' : 'from-emerald-300/30 to-transparent'} rounded-full`}
                                        style={{
                                            animation: `smoke ${0.5 + i * 0.1}s infinite alternate`,
                                            animationDelay: `${i * 0.1}s`
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Airport Markers */}
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center">
                            <Home className="w-4 h-4 text-yellow-100" />
                        </div>
                        <div className="text-xs text-yellow-100 mt-1">Home</div>
                    </div>
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center">
                            <div className="text-xs text-yellow-100 font-bold">?</div>
                        </div>
                        <div className="text-xs text-yellow-100 mt-1">404</div>
                    </div>
                </div>

                {/* Status Indicators */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 max-w-2xl">
                    <div className="bg-emerald-800/50 backdrop-blur-sm rounded-xl p-4 border border-emerald-700">
                        <div className="flex items-center justify-between mb-2">
                            <Navigation className="w-5 h-5 text-amber-300" />
                            <div className={`w-3 h-3 rounded-full ${connectionLost ? 'bg-red-500' : 'bg-emerald-400'} animate-pulse`}></div>
                        </div>
                        <div className="text-yellow-100 text-sm">GPS Signal</div>
                        <div className="text-emerald-300 text-xs">{connectionLost ? 'Lost' : 'Acquired'}</div>
                    </div>

                    <div className="bg-emerald-800/50 backdrop-blur-sm rounded-xl p-4 border border-emerald-700">
                        <div className="flex items-center justify-between mb-2">
                            <Plane className="w-5 h-5 text-amber-300" />
                            <div className={`w-3 h-3 rounded-full ${engineTrouble ? 'bg-red-500' : 'bg-emerald-400'} ${engineTrouble ? 'animate-pulse' : ''}`}></div>
                        </div>
                        <div className="text-yellow-100 text-sm">Engine Status</div>
                        <div className="text-emerald-300 text-xs">{engineTrouble ? 'Check Required' : 'Optimal'}</div>
                    </div>

                    <div className="bg-emerald-800/50 backdrop-blur-sm rounded-xl p-4 border border-emerald-700">
                        <div className="flex items-center justify-between mb-2">
                            <WifiOff className="w-5 h-5 text-amber-300" />
                            <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                        </div>
                        <div className="text-yellow-100 text-sm">Connection</div>
                        <div className="text-emerald-300 text-xs">Page Not Found</div>
                    </div>

                    <div className="bg-emerald-800/50 backdrop-blur-sm rounded-xl p-4 border border-emerald-700">
                        <div className="flex items-center justify-between mb-2">
                            <AlertTriangle className="w-5 h-5 text-amber-300" />
                            <div className="w-3 h-3 rounded-full bg-amber-500 animate-pulse"></div>
                        </div>
                        <div className="text-yellow-100 text-sm">Navigation</div>
                        <div className="text-emerald-300 text-xs">Recalibrating</div>
                    </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                        href="/"
                        className="group px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-yellow-50 font-semibold rounded-full hover:shadow-xl hover:shadow-amber-600/30 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center min-w-[200px]"
                    >
                        <Home className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" />
                        Return to Home Base
                    </Link>

                    <div className="flex flex-col sm:flex-row gap-2">
                        <Link
                            href="/services"
                            className="px-6 py-4 bg-emerald-800/50 text-emerald-100 font-medium rounded-full hover:bg-emerald-700/50 border border-emerald-700 transition-all duration-300 backdrop-blur-sm text-center"
                        >
                            Explore Services
                        </Link>
                        <Link
                            href="/contact"
                            className="px-6 py-4 bg-amber-800/50 text-amber-100 font-medium rounded-full hover:bg-amber-700/50 border border-amber-700 transition-all duration-300 backdrop-blur-sm text-center"
                        >
                            Contact Support
                        </Link>
                    </div>
                </div>

                {/* Emergency Message */}
                <div className="mt-8 p-4 bg-gradient-to-r from-emerald-800/30 to-amber-800/30 rounded-xl border border-emerald-700/50 backdrop-blur-sm max-w-md text-center">
                    <div className="text-sm text-yellow-100">
                        <span className="font-semibold">Navigation Assistance:</span> If you believe this page should exist, please contact our technical team.
                    </div>
                </div>
            </div>

            {/* Bottom Gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-emerald-900 to-transparent"></div>

            <style jsx global>{`
        @keyframes cloudFloat {
          0% {
            transform: translateX(-100px) translateY(0px);
          }
          50% {
            transform: translateX(50px) translateY(-10px);
          }
          100% {
            transform: translateX(calc(100vw + 100px)) translateY(0px);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translate(-50%, -50%) translateY(0px) rotate(0deg);
          }
          50% {
            transform: translate(-50%, -50%) translateY(-10px) rotate(2deg);
          }
        }

        @keyframes engineTrouble {
          0%, 100% {
            transform: translate(-50%, -50%) translateY(0px) rotate(0deg);
          }
          25% {
            transform: translate(-50%, -50%) translateY(-5px) rotate(-5deg);
          }
          50% {
            transform: translate(-50%, -50%) translateY(0px) rotate(5deg);
          }
          75% {
            transform: translate(-50%, -50%) translateY(5px) rotate(-3deg);
          }
        }

        @keyframes smoke {
          0% {
            opacity: 0.3;
            height: 8px;
          }
          100% {
            opacity: 0.7;
            height: 16px;
          }
        }

        @keyframes shake {
          0%, 100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-2px);
          }
          75% {
            transform: translateX(2px);
          }
        }

        .animate-shake {
          animation: shake 0.2s infinite;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-engineTrouble {
          animation: engineTrouble 0.8s ease-in-out infinite;
        }
      `}</style>
        </div>
    );
}