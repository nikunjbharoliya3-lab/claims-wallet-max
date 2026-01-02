"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/features/HeroSection';
import { ClaimsWalletCardPlus } from '@/components/features/ClaimsWalletCardPlus';
import { VirtualCard } from '@/components/features/VirtualCard';
import { PaymentOptions } from '@/components/features/PaymentOptions';
import { RecentTransaction } from '@/components/features/RecentTransaction';
import { AdditionalFeatures } from '@/components/features/AdditionalFeatures';
import { OTPVerificationModal } from '@/components/features/OTPVerificationModal';
import { PaymentTransferModal } from '@/components/features/PaymentTransferModal';
import { useOTP } from '@/hooks/useOTP';
import { useTransfer } from '@/hooks/useTransfer';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';

import { ChatBubble } from '@/components/features/ChatBubble';
import { HelpSidebar } from '@/components/features/HelpSidebar';
import { PageHelpButton } from '@/components/ui/PageHelpButton';
import { claimsWalletPlusHelp } from '@/data/pageHelpContent';

export default function ClaimsWalletMaxPage() {
  const [showCardDetails, setShowCardDetails] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Hooks
  const {
    showOTPModal,
    setShowOTPModal,
    otp,
    otpError,
    acceptedTerms,
    setAcceptedTerms,
    verifyOTP,
    handleOtpChange
  } = useOTP();

  const {
    showTransferModal,
    setShowTransferModal,
    transferAmount,
    setTransferAmount,
    transferInProgress,
    transferSuccess,
    modalPaymentMethod,
    setModalPaymentMethod,
    handleTransfer
  } = useTransfer(4750.00);

  // Debug field state
  const [debugValue, setDebugValue] = useState('');

  const toggleHelpSidebar = () => {
    setIsHelpOpen(!isHelpOpen);
  };

  const handleSelectPaymentMethod = (methodId: string) => {
    if (methodId === 'virtual-card') {
      if (!showCardDetails) {
        setShowOTPModal(true);
      } else {
        setShowCardDetails(false);
      }
    } else {
      const methodNames: Record<string, string> = {
        'direct-card': 'Direct to Visa/Mastercard',
        'ach': 'ACH to Bank',
        'check': 'eCheck'
      };
      setModalPaymentMethod(methodNames[methodId] || methodId);
      setShowTransferModal(true);
    }
  };

  const onVerifyOtpSuccess = () => {
    if (verifyOTP()) {
      setShowCardDetails(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FF] dark:bg-gray-950">
      <Header />

      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 py-12">
          {/* Debug Field - Non-Production */}
          <div className="max-w-4xl mx-auto mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg dark:bg-yellow-900/10 dark:border-yellow-900/30">
            <Label className="text-yellow-800 dark:text-yellow-500 font-bold mb-2 block">
              DEBUG / TEST FIELD (NON-PRODUCTION)
            </Label>
            <div className="flex gap-4">
              <Input
                placeholder="Test input for validation..."
                value={debugValue}
                onChange={(e) => setDebugValue(e.target.value)}
                className="bg-white dark:bg-gray-800"
              />
              <div className="text-sm text-gray-500 self-center">
                Value: {debugValue}
              </div>
            </div>
          </div>

          <HeroSection />

          {/* Wallet Display */}
          <div className="max-w-5xl mx-auto mb-10">
            <ClaimsWalletCardPlus
              balance={4750.00}
              onRefresh={() => setShowTransferModal(true)} // Mock refresh action
            />
          </div>

          {/* Payment Method Options Section */}
          <motion.div
            className="max-w-5xl mx-auto mb-16"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { staggerChildren: 0.1, delayChildren: 0.3 }
              }
            }}
          >
            <h2 className="text-2xl font-bold mb-8 text-center text-gray-900 dark:text-gray-100">Select Payment Method</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <VirtualCard onSelect={() => handleSelectPaymentMethod('virtual-card')} />
              <PaymentOptions onSelect={handleSelectPaymentMethod} />
            </div>
          </motion.div>

          <RecentTransaction />

          <AdditionalFeatures />
        </div>
      </main>

      {/* Fixed position help button */}
      <div className="fixed top-20 right-4 z-40">
        <PageHelpButton
          onClick={toggleHelpSidebar}
          isOpen={isHelpOpen}
        />
      </div>

      {/* Page-specific help sidebar */}
      <HelpSidebar
        isOpen={isHelpOpen}
        onClose={toggleHelpSidebar}
        content={claimsWalletPlusHelp}
      />

      <ChatBubble />

      <Footer />

      {/* Modals */}
      <OTPVerificationModal
        isOpen={showOTPModal}
        onClose={() => setShowOTPModal(false)}
        otp={otp}
        otpError={otpError}
        acceptedTerms={acceptedTerms}
        onOtpChange={handleOtpChange}
        onVerify={onVerifyOtpSuccess}
        onTermsChange={setAcceptedTerms}
      />

      <PaymentTransferModal
        isOpen={showTransferModal}
        onClose={() => setShowTransferModal(false)}
        methodName={modalPaymentMethod}
        balance={4750.00}
        amount={transferAmount}
        onAmountChange={setTransferAmount}
        onTransfer={handleTransfer}
        inProgress={transferInProgress}
        success={transferSuccess}
      />
    </div>
  );
}
