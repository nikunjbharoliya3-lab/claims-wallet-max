import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export function RecentTransaction() {
    return (
        <div className="max-w-5xl mx-auto mb-16">
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle>Recent Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200 dark:border-gray-700">
                                    <th className="text-left py-4 px-4 font-medium text-gray-500 dark:text-gray-400">Date</th>
                                    <th className="text-left py-4 px-4 font-medium text-gray-500 dark:text-gray-400">Description</th>
                                    <th className="text-left py-4 px-4 font-medium text-gray-500 dark:text-gray-400">Amount</th>
                                    <th className="text-left py-4 px-4 font-medium text-gray-500 dark:text-gray-400">Status</th>
                                    <th className="text-left py-4 px-4 font-medium text-gray-500 dark:text-gray-400">Method</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                    <td className="py-4 px-4">2024-03-15</td>
                                    <td className="py-4 px-4">Home Depot Purchase</td>
                                    <td className="py-4 px-4">$250.00</td>
                                    <td className="py-4 px-4">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                                            Completed
                                        </span>
                                    </td>
                                    <td className="py-4 px-4">Virtual Card</td>
                                </tr>
                                <tr className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                    <td className="py-4 px-4">2024-03-14</td>
                                    <td className="py-4 px-4">Lowes Hardware</td>
                                    <td className="py-4 px-4">$175.50</td>
                                    <td className="py-4 px-4">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                                            Completed
                                        </span>
                                    </td>
                                    <td className="py-4 px-4">Virtual Card</td>
                                </tr>
                                <tr className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                    <td className="py-4 px-4">2024-03-13</td>
                                    <td className="py-4 px-4">Claim Payment</td>
                                    <td className="py-4 px-4">$5,000.00</td>
                                    <td className="py-4 px-4">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                                            Completed
                                        </span>
                                    </td>
                                    <td className="py-4 px-4">Deposit</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
