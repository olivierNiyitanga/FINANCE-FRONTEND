import React from 'react';
import { useTranslation } from 'react-i18next';
import StepByStepPayment from '../components/payment/StepByStepPayment';

// Make Payment Page Component
const MakePayment = () => {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-screen bg-gray-100">
      <StepByStepPayment />
    </div>
  );
};

export default MakePayment;
