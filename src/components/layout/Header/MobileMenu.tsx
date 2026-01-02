import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Globe, CreditCard, Link, Building2, FileText, DollarSign, Home, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock data (duplicated for now, ideally shared in a constant file)
const paymentSolutionsCategories = [
    {
        title: "Incoming Payments",
        items: [
            { title: 'Incoming Payments Summary', icon: DollarSign, href: '/incoming-payments', isSummary: true },
            { title: 'Premium Pay - Agent', icon: CreditCard, href: '/premium-pay-agent' },
            { title: 'Premium Pay - Client', icon: CreditCard, href: '/premium-pay-client' },
            { title: 'Policy Hub', icon: FileText, href: '/policy-hub' }
        ]
    },
    {
        title: "Outgoing Payments",
        items: [
            { title: 'Outgoing Payments Summary', icon: DollarSign, href: '/outgoing-payments', isSummary: true },
            { title: 'Pay Link', icon: Link, href: '/pay-link' },
            { title: 'Pay Partners', icon: Building2, href: '/pay-partners' },
            { title: 'Pay Claims', icon: CreditCard, href: '/claim-payment-lander' }
        ]
    },
    {
        title: "Domestic & International",
        items: [
            { title: 'Domestic Payments Summary', icon: Home, href: '/domestic-payments', isSummary: true },
            { title: 'International Payments Summary', icon: Globe, href: '/international-payments', isSummary: true },
            { title: 'Virtual Claims Card', icon: CreditCard, href: '/virtual-claims-card' },
            { title: 'Claims Wallet Solutions', icon: Wallet, href: '/claims-wallet' }
        ]
    }
];

const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
];

export function MobileMenu({ isOpen }: { isOpen: boolean }) {
    const [mobileCategory, setMobileCategory] = useState<string | null>(null);

    const handleMobileCategory = (category: string) => {
        setMobileCategory(mobileCategory === category ? null : category);
    };

    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-[#f9fafb] dark:bg-gray-950 overflow-hidden"
        >
            <div className="p-4 space-y-6">
                <div className="space-y-2">
                    <div className="font-medium text-sm text-gray-600 dark:text-gray-400">
                        PAYMENT SOLUTIONS
                    </div>

                    {paymentSolutionsCategories.map((category, idx) => (
                        <div key={idx} className="mb-3">
                            <button
                                onClick={() => handleMobileCategory(category.title)}
                                className="w-full flex items-center justify-between px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800"
                            >
                                <span className="font-medium">{category.title}</span>
                                <ChevronDown
                                    className={cn("h-4 w-4 transition-transform", mobileCategory === category.title ? 'rotate-180' : '')}
                                />
                            </button>

                            {mobileCategory === category.title && (
                                <div className="mt-2 ml-4 space-y-2">
                                    {category.items.map((item, itemIdx) => {
                                        const Icon = item.icon;
                                        return (
                                            <a
                                                key={itemIdx}
                                                href={item.href}
                                                className="block px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                                            >
                                                <div className="flex items-center gap-2">
                                                    <div className={cn("p-1.5 rounded-md",
                                                        item.isSummary
                                                            ? 'bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400'
                                                            : 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400'
                                                    )}>
                                                        <Icon className="h-4 w-4" />
                                                    </div>
                                                    <div className="font-medium">{item.title}</div>
                                                </div>
                                            </a>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="space-y-2">
                    <a
                        href="/rfp"
                        className="block px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                        <div className="font-medium">FAQs</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                            Frequently Asked Questions
                        </div>
                    </a>
                </div>

                <div className="space-y-2">
                    <div className="font-medium text-sm text-gray-600 dark:text-gray-400">
                        Language
                    </div>
                    {languages.map((lang) => (
                        <button
                            key={lang.code}
                            className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                        >
                            {lang.name}
                        </button>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
