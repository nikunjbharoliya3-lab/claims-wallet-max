import React from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Landmark, MailCheck, Clock, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

// Payment method details
const paymentMethods = [
    {
        id: 'direct-card',
        name: 'Direct to Visa/Mastercard',
        description: 'Send money to your existing credit or debit card',
        icon: CreditCard,
        timeframe: '10-30 minutes',
        priority: 2,
        color: 'green'
    },
    {
        id: 'ach',
        name: 'ACH to Bank',
        description: 'Transfer directly to your bank account',
        icon: Landmark,
        timeframe: '1-3 business days',
        priority: 3,
        color: 'purple'
    },
    {
        id: 'check',
        name: 'eCheck',
        description: 'Traditional check sent to your mailing address',
        icon: MailCheck,
        timeframe: '5-7 business days',
        priority: 4,
        color: 'amber'
    }
];

interface PaymentOptionsProps {
    onSelect: (methodId: string) => void;
}

export function PaymentOptions({ onSelect }: PaymentOptionsProps) {
    return (
        <>
            {paymentMethods.map((method) => (
                <motion.div
                    key={method.id}
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0 }
                    }}
                >
                    <Button
                        onClick={() => onSelect(method.id)}
                        variant="card"
                        className="w-full h-full p-6 shadow-md hover:shadow-lg flex flex-col text-left gap-4 relative overflow-hidden group"
                    >
                        <div className="flex items-center gap-3 mb-1">
                            <div className={cn("p-2 rounded-full",
                                method.color === 'green' ? "bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400" :
                                    method.color === 'purple' ? "bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400" :
                                        "bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"
                            )}>
                                <method.icon className="h-5 w-5" />
                            </div>
                            <h3 className="font-bold text-base">{method.name}</h3>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            {method.description}
                        </p>
                        <div className="mt-auto flex items-center justify-between w-full">
                            <span className="text-xs text-gray-500 flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {method.timeframe}
                            </span>
                            <span className="text-blue-600 flex items-center text-sm font-medium">
                                <span>Select</span>
                                <ArrowRight className="h-3 w-3 ml-1 transition-transform group-hover:translate-x-1" />
                            </span>
                        </div>

                        {/* Background glow effect on hover */}
                        <div className="absolute inset-0 bg-gray-600/5 dark:bg-gray-600/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    </Button>
                </motion.div>
            ))}
        </>
    );
}
