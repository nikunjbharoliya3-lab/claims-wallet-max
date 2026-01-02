import React from 'react';
import { Label } from '@/components/ui/Label';

export function HeroSection() {
    return (
        <div className="max-w-4xl mx-auto text-center mb-14">
            <div className="mb-8 flex justify-center">
                {/* Placeholder for Logo if image is missing */}
                <div className="h-16 flex items-center justify-center">
                    <h1 className="text-4xl font-bold text-blue-600">Juice</h1>
                </div>
            </div>
            <Label as="h1" variant="heading" size="5xl" className="mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                Claims Wallet Max
            </Label>
            <Label as="p" variant="subheading" size="xl" className="max-w-3xl mx-auto">
                Access your funds instantly and choose how you want to receive your payment. Enhanced features with maximum flexibility.
            </Label>
        </div>
    );
}
