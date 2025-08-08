import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  CreditCard, 
  DollarSign, 
  Check, 
  AlertCircle,
  User,
  FileText,
  ArrowRight,
  CheckCircle2,
  Receipt,
  Loader2
} from 'lucide-react';

// Step-by-Step Payment Component with Animations
const StepByStepPayment = () => {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  
  // Form data for all steps
  const [formData, setFormData] = useState({
    // Step 1: Student Information
    studentId: '',
    studentName: '',
    program: '',
    
    // Step 2: Payment Details
    amount: '',
    paymentPurpose: 'Tuition',
    semester: 'Spring 2025',
    
    // Step 3: Payment Method
    paymentMethod: 'Mobile Money/airtel',
    phoneNumber: '',
    transactionId: '',
    
    // Step 4: Confirmation
    agreeToTerms: false
  });

  // Payment summary data (would come from API in real implementation)
  const [paymentSummary, setPaymentSummary] = useState(null);

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Fetch student information when ID is entered (simulated)
  useEffect(() => {
    if (formData.studentId.length >= 5) {
      // Simulate API call to fetch student data
      setTimeout(() => {
        setFormData(prev => ({
          ...prev,
          studentName: 'John Doe',
          program: 'Computer Science'
        }));
      }, 500);
    }
  }, [formData.studentId]);

  // Calculate payment summary when amount changes
  useEffect(() => {
    if (formData.amount) {
      const amount = parseFloat(formData.amount);
      setPaymentSummary({
        subtotal: amount,
        processingFee: amount * 0.02, // 2% processing fee
        total: amount * 1.02,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()
      });
    }
  }, [formData.amount]);

  // Validate current step
  const validateStep = () => {
    switch (currentStep) {
      case 1:
        return formData.studentId && formData.studentName && formData.program;
      case 2:
        return formData.amount && formData.paymentPurpose && formData.semester;
      case 3:
        return formData.paymentMethod && 
              (formData.paymentMethod !== 'Mobile Money/airtel' || formData.phoneNumber) && 
              formData.transactionId;
      case 4:
        return formData.agreeToTerms;
      default:
        return false;
    }
  };

  // Handle next step
  const handleNextStep = () => {
    if (validateStep()) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentStep(prev => prev + 1);
        setIsAnimating(false);
      }, 500);
    }
  };

  // Handle previous step
  const handlePrevStep = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentStep(prev => prev - 1);
      setIsAnimating(false);
    }, 500);
  };

  // Handle final submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate API call
    setTimeout(() => {
      console.log('Payment submission data:', formData);
      setSubmitStatus('success');
      setIsSubmitting(false);
      setCurrentStep(5); // Move to success step
    }, 2000);
  };

  // Render progress bar
  const renderProgressBar = () => {
    return (
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {[1, 2, 3, 4].map(step => (
            <div 
              key={step} 
              className={`flex flex-col items-center ${step <= currentStep ? 'text-blue-600' : 'text-gray-400'}`}
            >
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all duration-500
                  ${step < currentStep ? 'bg-blue-600 text-white' : 
                    step === currentStep ? 'bg-white border-2 border-blue-600 text-blue-600' : 
                    'bg-gray-200 text-gray-400'}`}
              >
                {step < currentStep ? <Check size={20} /> : step}
              </div>
              <div className="text-xs text-center">
                {step === 1 && t('Student')}
                {step === 2 && t('Details')}
                {step === 3 && t('Method')}
                {step === 4 && t('Confirm')}
              </div>
            </div>
          ))}
        </div>
        <div className="relative h-2 bg-gray-200 rounded-full">
          <div 
            className="absolute top-0 left-0 h-2 bg-blue-600 rounded-full transition-all duration-700 ease-in-out"
            style={{ width: `${(currentStep - 1) * 33.33}%` }}
          ></div>
        </div>
      </div>
    );
  };

  // Render step 1: Student Information
  const renderStep1 = () => {
    return (
      <div className={`transition-all duration-500 ${isAnimating ? 'opacity-0 transform translate-x-10' : 'opacity-100'}`}>
        <h2 className="text-xl font-semibold mb-6">{t('Student Information')}</h2>
        
        <div className="mb-6">
          <label htmlFor="studentId" className="block text-gray-700 mb-2">
            <User size={16} className="inline mr-2" />
            {t('Student ID')}
          </label>
          <input
            type="text"
            id="studentId"
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            placeholder="Enter your student ID"
          />
        </div>
        
        <div className="mb-6">
          <label htmlFor="studentName" className="block text-gray-700 mb-2">{t('Student Name')}</label>
          <input
            type="text"
            id="studentName"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
            readOnly
            placeholder="Will be auto-filled"
          />
        </div>
        
        <div className="mb-8">
          <label htmlFor="program" className="block text-gray-700 mb-2">{t('Program')}</label>
          <input
            type="text"
            id="program"
            name="program"
            value={formData.program}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
            readOnly
            placeholder="Will be auto-filled"
          />
        </div>
        
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleNextStep}
            disabled={!validateStep()}
            className={`flex items-center bg-blue-600 text-white px-6 py-2 rounded-md font-medium transition-all
              ${validateStep() ? 'hover:bg-blue-700' : 'opacity-50 cursor-not-allowed'}`}
          >
            {t('Next')}
            <ArrowRight size={16} className="ml-2" />
          </button>
        </div>
      </div>
    );
  };

  // Render step 2: Payment Details
  const renderStep2 = () => {
    return (
      <div className={`transition-all duration-500 ${isAnimating ? 'opacity-0 transform translate-x-10' : 'opacity-100'}`}>
        <h2 className="text-xl font-semibold mb-6">{t('Payment Details')}</h2>
        
        <div className="mb-6">
          <label htmlFor="amount" className="block text-gray-700 mb-2">
            <DollarSign size={16} className="inline mr-2" />
            {t('Amount (RWF)')}
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            placeholder="Enter payment amount"
          />
        </div>
        
        <div className="mb-6">
          <label htmlFor="paymentPurpose" className="block text-gray-700 mb-2">{t('Payment Purpose')}</label>
          <select
            id="paymentPurpose"
            name="paymentPurpose"
            value={formData.paymentPurpose}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="Tuition">{t('Tuition')}</option>
            <option value="Registration">{t('Registration Fee')}</option>
            <option value="Library">{t('Library Fee')}</option>
            <option value="Accommodation">{t('Accommodation')}</option>
            <option value="Other">{t('Other')}</option>
          </select>
        </div>
        
        <div className="mb-8">
          <label htmlFor="semester" className="block text-gray-700 mb-2">{t('Semester')}</label>
          <select
            id="semester"
            name="semester"
            value={formData.semester}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="Spring 2025">{t('Spring 2025')}</option>
            <option value="Fall 2024">{t('Fall 2024')}</option>
            <option value="Summer 2024">{t('Summer 2024')}</option>
          </select>
        </div>
        
        {paymentSummary && (
          <div className="mb-8 p-4 bg-gray-50 rounded-md border border-gray-200">
            <h3 className="font-medium mb-3">{t('Payment Summary')}</h3>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">{t('Subtotal')}:</span>
              <span>RWF {paymentSummary.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-gray-600">{t('Processing Fee')}:</span>
              <span>RWF {paymentSummary.processingFee.toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>{t('Total')}:</span>
              <span>RWF {paymentSummary.total.toLocaleString()}</span>
            </div>
          </div>
        )}
        
        <div className="flex justify-between">
          <button
            type="button"
            onClick={handlePrevStep}
            className="flex items-center bg-gray-200 text-gray-700 px-6 py-2 rounded-md font-medium hover:bg-gray-300 transition-all"
          >
            {t('Back')}
          </button>
          <button
            type="button"
            onClick={handleNextStep}
            disabled={!validateStep()}
            className={`flex items-center bg-blue-600 text-white px-6 py-2 rounded-md font-medium transition-all
              ${validateStep() ? 'hover:bg-blue-700' : 'opacity-50 cursor-not-allowed'}`}
          >
            {t('Next')}
            <ArrowRight size={16} className="ml-2" />
          </button>
        </div>
      </div>
    );
  };

  // Render step 3: Payment Method
  const renderStep3 = () => {
    return (
      <div className={`transition-all duration-500 ${isAnimating ? 'opacity-0 transform translate-x-10' : 'opacity-100'}`}>
        <h2 className="text-xl font-semibold mb-6">{t('Payment Method')}</h2>
        
        <div className="mb-6">
          <label htmlFor="paymentMethod" className="block text-gray-700 mb-2">
            <CreditCard size={16} className="inline mr-2" />
            {t('Select Payment Method')}
          </label>
          <select
            id="paymentMethod"
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="Mobile Money/airtel">{t('Mobile Money/Airtel')}</option>
            <option value="Bank Transfer">{t('Bank Transfer')}</option>
            <option value="Credit Card">{t('Credit Card')}</option>
          </select>
        </div>
        
        {formData.paymentMethod === 'Mobile Money/airtel' && (
          <div className="mb-6">
            <label htmlFor="phoneNumber" className="block text-gray-700 mb-2">{t('Phone Number')}</label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              placeholder="Enter your phone number"
            />
          </div>
        )}
        
        <div className="mb-8">
          <label htmlFor="transactionId" className="block text-gray-700 mb-2">{t('Transaction Reference')}</label>
          <input
            type="text"
            id="transactionId"
            name="transactionId"
            value={formData.transactionId}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            placeholder="Enter transaction reference"
          />
          <p className="text-xs text-gray-500 mt-1">
            {formData.paymentMethod === 'Mobile Money/airtel' 
              ? t('Enter the transaction code received from your mobile money provider')
              : formData.paymentMethod === 'Bank Transfer'
                ? t('Enter the bank transfer reference number')
                : t('Enter the transaction reference from your credit card statement')}
          </p>
        </div>
        
        <div className="flex justify-between">
          <button
            type="button"
            onClick={handlePrevStep}
            className="flex items-center bg-gray-200 text-gray-700 px-6 py-2 rounded-md font-medium hover:bg-gray-300 transition-all"
          >
            {t('Back')}
          </button>
          <button
            type="button"
            onClick={handleNextStep}
            disabled={!validateStep()}
            className={`flex items-center bg-blue-600 text-white px-6 py-2 rounded-md font-medium transition-all
              ${validateStep() ? 'hover:bg-blue-700' : 'opacity-50 cursor-not-allowed'}`}
          >
            {t('Next')}
            <ArrowRight size={16} className="ml-2" />
          </button>
        </div>
      </div>
    );
  };

  // Render step 4: Confirmation
  const renderStep4 = () => {
    return (
      <div className={`transition-all duration-500 ${isAnimating ? 'opacity-0 transform translate-x-10' : 'opacity-100'}`}>
        <h2 className="text-xl font-semibold mb-6">{t('Confirm Payment')}</h2>
        
        <div className="mb-6 p-4 bg-gray-50 rounded-md border border-gray-200">
          <h3 className="font-medium mb-3">{t('Payment Summary')}</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-500">{t('Student ID')}</p>
              <p className="font-medium">{formData.studentId}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t('Student Name')}</p>
              <p className="font-medium">{formData.studentName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t('Program')}</p>
              <p className="font-medium">{formData.program}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t('Semester')}</p>
              <p className="font-medium">{formData.semester}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t('Payment Purpose')}</p>
              <p className="font-medium">{formData.paymentPurpose}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t('Payment Method')}</p>
              <p className="font-medium">{formData.paymentMethod}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">{t('Transaction Reference')}</p>
              <p className="font-medium">{formData.transactionId}</p>
            </div>
          </div>
          
          {paymentSummary && (
            <div className="border-t pt-4 mt-4">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">{t('Subtotal')}:</span>
                <span>RWF {paymentSummary.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">{t('Processing Fee')}:</span>
                <span>RWF {paymentSummary.processingFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>{t('Total')}:</span>
                <span>RWF {paymentSummary.total.toLocaleString()}</span>
              </div>
            </div>
          )}
        </div>
        
        <div className="mb-8">
          <label className="flex items-start">
            <input
              type="checkbox"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
              className="mt-1 mr-3"
            />
            <span className="text-sm text-gray-700">
              {t('I confirm that the information provided is correct and I authorize this payment. I understand that this transaction is subject to the university\'s financial policies.')}
            </span>
          </label>
        </div>
        
        <div className="flex justify-between">
          <button
            type="button"
            onClick={handlePrevStep}
            className="flex items-center bg-gray-200 text-gray-700 px-6 py-2 rounded-md font-medium hover:bg-gray-300 transition-all"
          >
            {t('Back')}
          </button>
          <button
            type="submit"
            onClick={handleSubmit}
            disabled={!validateStep() || isSubmitting}
            className={`flex items-center bg-blue-600 text-white px-6 py-2 rounded-md font-medium transition-all
              ${validateStep() && !isSubmitting ? 'hover:bg-blue-700' : 'opacity-50 cursor-not-allowed'}`}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="mr-2 animate-spin" />
                {t('Processing...')}
              </>
            ) : (
              <>
                {t('Confirm Payment')}
                <CheckCircle2 size={16} className="ml-2" />
              </>
            )}
          </button>
        </div>
      </div>
    );
  };

  // Render step 5: Success
  const renderStep5 = () => {
    return (
      <div className="text-center animate-fadeIn">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
          <Check size={48} className="text-green-600" />
        </div>
        
        <h2 className="text-2xl font-bold mb-4">{t('Payment Successful!')}</h2>
        <p className="text-gray-600 mb-8">
          {t('Your payment has been processed successfully. A receipt has been sent to your email.')}
        </p>
        
        <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">{t('Transaction ID')}:</span>
            <span className="font-medium">TXN-{Math.floor(Math.random() * 1000000)}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">{t('Date')}:</span>
            <span className="font-medium">{new Date().toLocaleString()}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">{t('Amount')}:</span>
            <span className="font-medium">RWF {paymentSummary?.total.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">{t('Status')}:</span>
            <span className="text-green-600 font-medium">{t('Completed')}</span>
          </div>
        </div>
        
        <div className="flex justify-center space-x-4">
          <button
            type="button"
            className="flex items-center bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition-all"
          >
            <Receipt size={16} className="mr-2" />
            {t('Download Receipt')}
          </button>
          <button
            type="button"
            className="flex items-center bg-gray-200 text-gray-700 px-6 py-2 rounded-md font-medium hover:bg-gray-300 transition-all"
            onClick={() => window.location.href = '/student-dashboard'}
          >
            {t('Back to Dashboard')}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full p-8">
        <h1 className="text-2xl font-bold text-center mb-6">{t('Make Payment')}</h1>
        
        {currentStep < 5 && renderProgressBar()}
        
        <form onSubmit={(e) => e.preventDefault()}>
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
          {currentStep === 5 && renderStep5()}
        </form>
      </div>
    </div>
  );
};

export default StepByStepPayment;
