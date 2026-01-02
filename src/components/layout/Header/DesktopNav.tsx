
import React, { useState } from 'react';
import { ChevronDown, Globe, CreditCard, Link, Building2, FileText, DollarSign, Home, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock data for the menu
const paymentSolutionsCategories = [
    {
        title: "Incoming Payments",
        description: "Solutions for processing premium payments and policy purchases",
        items: [
            {
                title: 'Incoming Payments Summary',
                description: 'Overview of our incoming payment solutions',
                icon: DollarSign,
                href: '/incoming-payments',
                divider: true,
                isSummary: true
            },
            {
                title: 'Premium Pay - Agent',
                description: 'Process premium payments for insurance agents',
                icon: CreditCard,
                href: '/premium-pay-agent',
            },
            {
                title: 'Premium Pay - Client',
                description: 'Pay your insurance premium securely and conveniently',
                icon: CreditCard,
                href: '/premium-pay-client',
            },
            {
                title: 'Policy Hub',
                description: 'Access and manage your policy details and documents',
                icon: FileText,
                href: '/policy-hub',
            }
        ]
    },
    {
        title: "Outgoing Payments",
        description: "Solutions for processing claims and beneficiary payments",
        items: [
            {
                title: 'Outgoing Payments Summary',
                description: 'Overview of our outgoing payment solutions',
                icon: DollarSign,
                href: '/outgoing-payments',
                divider: true,
                isSummary: true
            },
            {
                title: 'Pay Link',
                description: 'Create a one-time payment link with customizable options',
                icon: Link,
                href: '/pay-link',
            },
            {
                title: 'Pay Partners',
                description: 'Process payments to partners, agents, and service providers',
                icon: Building2,
                href: '/pay-partners',
            },
            {
                title: 'Pay Claims',
                description: 'Pay claims instantly with flexible payment methods',
                icon: CreditCard,
                href: '/claim-payment-lander',
            }
        ]
    },
    {
        title: "Domestic & International",
        description: "Solutions for processing payments domestically and globally",
        items: [
            {
                title: 'Domestic Payments Summary',
                description: 'Payment solutions for the United States',
                icon: Home,
                href: '/domestic-payments',
                isSummary: true
            },
            {
                title: 'International Payments Summary',
                description: 'Global payment solutions for cross-border transactions',
                icon: Globe,
                href: '/international-payments',
                divider: true,
                isSummary: true
            },
            {
                title: 'Virtual Claims Card',
                description: 'Issue instant virtual cards for claims payments',
                icon: CreditCard,
                href: '/virtual-claims-card',
            },
            {
                title: 'Claims Wallet Solutions',
                description: 'Digital wallet solutions for managing claim funds',
                icon: Wallet,
                href: '/claims-wallet',
            }
        ]
    }
];

export function DesktopNav() {
    const [isPaymentSolutionsOpen, setIsPaymentSolutionsOpen] = useState(false);

    return (
        <nav className="hidden md:flex items-center justify-center flex-grow gap-8">
            <div className="flex items-center gap-8">
                {/* Payment Solutions Mega Menu */}
                <div className="relative">
                    <button
                        onClick={() => setIsPaymentSolutionsOpen(!isPaymentSolutionsOpen)}
                        onBlur={() => setTimeout(() => setIsPaymentSolutionsOpen(false), 200)}
                        className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50 flex items-center gap-1 outline-none"
                    >
                        PAYMENT SOLUTIONS
                        <ChevronDown className="h-4 w-4" />
                    </button>

                    {isPaymentSolutionsOpen && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[900px] max-w-[90vw] bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-800 p-6 max-h-[80vh] overflow-y-auto z-50">
                            <div className="grid grid-cols-3 gap-8">
                                {paymentSolutionsCategories.map((category, idx) => (
                                    <div key={idx} className="space-y-4">
                                        <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
                                            <h3 className="font-semibold text-gray-900 dark:text-white">{category.title}</h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">{category.description}</p>
                                        </div>
                                        <div className="grid gap-3">
                                            {category.items.map((item, itemIdx) => {
                                                const Icon = item.icon;
                                                return (
                                                    <React.Fragment key={itemIdx}>
                                                        <a
                                                            href={item.href}
                                                            className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                                        >
                                                            <div className="flex-none">
                                                                <div className={cn("p-2 rounded-lg",
                                                                    item.isSummary
                                                                        ? 'bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400'
                                                                        : 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400'
                                                                )}>
                                                                    <Icon className="h-5 w-5" />
                                                                </div>
                                                            </div>
                                                            <div>
                                                                <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                                                                    {item.title}
                                                                </h4>
                                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                                    {item.description}
                                                                </p>
                                                            </div>
                                                        </a>
                                                        {item.divider && (
                                                            <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
                                                        )}
                                                    </React.Fragment>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* FAQs Link */}
                <div className="relative">
                    <a
                        href="/rfp"
                        className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50"
                    >
                        FAQs
                    </a>
                </div>
            </div>
        </nav>
    );
}
