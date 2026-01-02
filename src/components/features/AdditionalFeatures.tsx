import React from 'react';
import { Shield, Globe, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';

export function AdditionalFeatures() {
    return (
        <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
                <Card className="border-none shadow-none bg-white dark:bg-gray-800">
                    <CardContent className="p-6">
                        <div className="inline-flex p-3 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
                            <Shield className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Secure Access</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Bank-grade security protecting your virtual card details
                        </p>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-none bg-white dark:bg-gray-800">
                    <CardContent className="p-6">
                        <div className="inline-flex p-3 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
                            <Globe className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Global Acceptance</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Use your virtual card anywhere Mastercard is accepted
                        </p>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-none bg-white dark:bg-gray-800">
                    <CardContent className="p-6">
                        <div className="inline-flex p-3 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
                            <Clock className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Real-time Updates</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Track transactions and balance updates instantly
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
