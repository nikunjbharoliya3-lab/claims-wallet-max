
import React, { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { DesktopNav } from './DesktopNav';
import { MobileMenu } from './MobileMenu';
import Link from 'next/link';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 dark:border-gray-800 bg-[#f9fafb]/80 dark:bg-gray-950/80 backdrop-blur-sm">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex-none">
                    <Link href="/" className="block">
                        {/* Using text for logo if image is missing, or placeholder */}
                        <h1 className="text-2xl font-bold text-blue-600">Juice</h1>
                    </Link>
                </div>

                <DesktopNav />

                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    {/* Language Switcher Placeholder */}
                    <div className="relative hidden md:block">
                        <button className="flex items-center gap-1 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50">
                            <Globe className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                        {isMobileMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isMobileMenuOpen && <MobileMenu isOpen={isMobileMenuOpen} />}
            </AnimatePresence>
        </header>
    );
}
