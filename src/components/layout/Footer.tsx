import React from 'react';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} className="hover:text-blue-600 transition-colors">
        {children}
    </a>
);

export function Footer() {
    return (
        <footer className="bg-[#F2F4F7] text-gray-700 border-t border-gray-200 dark:border-gray-700 mt-auto">
            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col items-center gap-6">
                    <div className="flex items-center gap-4">
                        <LanguageSwitcher />
                    </div>
                    <div className="flex flex-col items-center gap-6">
                        <div className="text-center">
                            <p className="text-sm mb-4 max-w-2xl mx-auto">
                                Juice is not a bank. Banking services are provided by First Century Bank, N.A., Member FDIC, pursuant to a license from Mastercard International.
                            </p>
                            <p className="text-sm mb-4">
                                For customer service please call Juice: (855)-687-2114.
                            </p>
                            <div className="flex items-center justify-center gap-4 text-sm flex-wrap">
                                <FooterLink href="/privacy">Privacy Policy</FooterLink>
                                <span className="text-gray-400">|</span>
                                <FooterLink href="/legal">Terms of Service</FooterLink>
                                <span className="text-gray-400">|</span>
                                <FooterLink href="/cookie-policy">Cookie Policy</FooterLink>
                                <span className="text-gray-400">|</span>
                                <FooterLink href="/sitemap">Sitemap</FooterLink>
                            </div>
                            <p className="text-sm mt-4 text-gray-500">
                                © 2025 Juice Financial. All rights reserved. Juice Insurance v1.3.0
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
