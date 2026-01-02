import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, X, DollarSign, ArrowRight, Check, Clock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface PaymentTransferModalProps {
    isOpen: boolean;
    onClose: () => void;
    methodName: string;
    balance: number;
    amount: string;
    onAmountChange: (value: string) => void;
    onTransfer: () => void;
    inProgress: boolean;
    success: boolean;
}

export function PaymentTransferModal({
    isOpen,
    onClose,
    methodName,
    balance,
    amount,
    onAmountChange,
    onTransfer,
    inProgress,
    success
}: PaymentTransferModalProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => {
                        if (!inProgress && !success) {
                            onClose();
                        }
                    }}
                >
                    <motion.div
                        className="bg-white dark:bg-gray-800 rounded-xl p-8 max-w-md w-full mx-4 relative shadow-2xl"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {!success ? (
                            <>
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                        <Wallet className="h-6 w-6 text-blue-600" />
                                        <h3 className="text-xl font-bold">{inProgress ? "Processing..." : `Transfer to ${methodName}`}</h3>
                                    </div>
                                    {!inProgress && (
                                        <button
                                            onClick={onClose}
                                            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                                        >
                                            <X className="h-6 w-6" />
                                        </button>
                                    )}
                                </div>

                                {inProgress ? (
                                    <div className="py-10 flex flex-col items-center justify-center">
                                        <div className="mb-6">
                                            <motion.div
                                                className="h-16 w-16 rounded-full border-4 border-blue-200 border-t-blue-600"
                                                animate={{ rotate: 360 }}
                                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                            />
                                        </div>
                                        <p className="text-center text-gray-600 dark:text-gray-400">
                                            Transferring funds to your {methodName?.toLowerCase()}...
                                        </p>
                                    </div>
                                ) : (
                                    <>
                                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-6 flex items-center">
                                            <DollarSign className="h-10 w-10 text-blue-600 dark:text-blue-400 mr-3" />
                                            <div>
                                                <div className="text-sm text-gray-600 dark:text-gray-400">Available Balance</div>
                                                <div className="text-xl font-bold">${balance.toLocaleString()}</div>
                                            </div>
                                        </div>

                                        <div className="mb-6">
                                            <label className="block text-sm font-medium mb-2">Transfer Amount</label>
                                            <div className="relative">
                                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                                                <Input
                                                    type="number"
                                                    value={amount}
                                                    onChange={(e) => onAmountChange(e.target.value)}
                                                    placeholder="0.00"
                                                    className="w-full pl-8 pr-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 text-xl h-12"
                                                    min={0.01}
                                                    max={balance}
                                                    step={0.01}
                                                />
                                            </div>
                                        </div>

                                        {/* Additional fields based on method would go here */}

                                        <div className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
                                            <div className="flex items-center gap-2">
                                                <Clock className="h-4 w-4" />
                                                <span>Processing time varies by method</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Shield className="h-4 w-4" />
                                                <span>Secure, encrypted transfer</span>
                                            </div>
                                        </div>

                                        <Button
                                            onClick={onTransfer}
                                            disabled={!amount || parseFloat(amount) <= 0 || parseFloat(amount) > balance}
                                            className="w-full flex items-center justify-center gap-2 py-3 h-12 text-lg"
                                        >
                                            <span>Transfer Funds</span>
                                            <ArrowRight className="h-5 w-5" />
                                        </Button>
                                    </>
                                )}
                            </>
                        ) : (
                            <div className="py-6 text-center">
                                <div className="flex justify-center mb-4">
                                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                        <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold mb-2">Transfer Successful!</h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6">
                                    ${parseFloat(amount).toFixed(2)} has been sent to your {methodName?.toLowerCase()}.
                                </p>
                                <Button
                                    onClick={onClose}
                                    variant="outline"
                                    className="px-6 py-2"
                                >
                                    Close
                                </Button>
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
