import { useState } from 'react';

export function useOTP() {
    const [showOTPModal, setShowOTPModal] = useState(false);
    const [otp, setOtp] = useState('');
    const [otpError, setOtpError] = useState('');
    const [acceptedTerms, setAcceptedTerms] = useState(false);

    const verifyOTP = () => {
        if (otp.length !== 6) {
            setOtpError('Please enter a 6-digit code');
            return false;
        }

        // Mock verification
        if (otp === '123456') {
            setShowOTPModal(false);
            setOtp('');
            setOtpError('');
            return true;
        } else {
            setOtpError('Invalid verification code');
            return false;
        }
    };

    const handleOtpChange = (value: string) => {
        const cleanValue = value.replace(/\D/g, '').slice(0, 6);
        setOtp(cleanValue);
        setOtpError('');
    };

    return {
        showOTPModal,
        setShowOTPModal,
        otp,
        otpError,
        acceptedTerms,
        setAcceptedTerms,
        verifyOTP,
        handleOtpChange
    };
}
