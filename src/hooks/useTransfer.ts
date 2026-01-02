import { useState } from 'react';

export function useTransfer(initialBalance: number) {
    const [showTransferModal, setShowTransferModal] = useState(false);
    const [transferAmount, setTransferAmount] = useState('');
    const [transferInProgress, setTransferInProgress] = useState(false);
    const [transferSuccess, setTransferSuccess] = useState(false);
    const [modalPaymentMethod, setModalPaymentMethod] = useState('');

    const handleTransfer = () => {
        const amount = parseFloat(transferAmount);
        if (isNaN(amount) || amount <= 0 || amount > initialBalance) {
            return;
        }

        setTransferInProgress(true);

        // Simulate transfer process
        setTimeout(() => {
            setTransferInProgress(false);
            setTransferSuccess(true);

            // Reset after showing success
            setTimeout(() => {
                setShowTransferModal(false);
                setTransferSuccess(false);
                setTransferAmount('');
            }, 2000);
        }, 1500);
    };

    return {
        showTransferModal,
        setShowTransferModal,
        transferAmount,
        setTransferAmount,
        transferInProgress,
        transferSuccess,
        modalPaymentMethod,
        setModalPaymentMethod,
        handleTransfer
    };
}
