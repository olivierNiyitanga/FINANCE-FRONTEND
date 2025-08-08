import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Receipt, 
  Download, 
  Printer,
  Check,
  AlertCircle
} from 'lucide-react';

// Receipt Component for printing payment receipts
const PrintReceipt = () => {
  const { t } = useTranslation();
  
  // Mock data for student information
  const studentInfo = {
    studentNumber: '21501',
    name: 'John Doe',
    registrationNumber: '175001',
    academicYear: '2024-2025'
  };
  
  // Mock data for payment history
  const paymentHistory = [
    { 
      id: 'PAY-2025060401', 
      date: '31/10/2024 14:23', 
      description: 'Tuition Payment', 
      amount: '341,000 RWF', 
      method: 'Mobile Money',
      reference: 'MM-78945612',
      status: 'paid' 
    },
    { 
      id: 'PAY-2025060402', 
      date: '15/09/2024 09:12', 
      description: 'Registration Fee', 
      amount: '35,000 RWF', 
      method: 'Bank Transfer',
      reference: 'BT-45678912',
      status: 'paid' 
    },
    { 
      id: 'PAY-2025060403', 
      date: '05/09/2024 11:45', 
      description: 'Library Fee', 
      amount: '15,000 RWF', 
      method: 'Cash',
      reference: 'CASH-12345',
      status: 'paid' 
    }
  ];
  
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showReceipt, setShowReceipt] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleViewReceipt = (payment) => {
    setLoading(true);
    setError(null);
    
    // Simulate API call to fetch receipt details
    setTimeout(() => {
      setSelectedPayment(payment);
      setShowReceipt(true);
      setLoading(false);
    }, 800);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  const handleDownloadReceipt = () => {
    // This would be replaced with actual download functionality
    alert('Receipt download functionality would be implemented here');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">{t('Payment Receipts')}</h1>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6 flex items-center">
            <AlertCircle size={20} className="mr-2" />
            <span>{error}</span>
          </div>
        )}
        
        {/* Payment History Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold">{t('Payment History')}</h2>
          </div>
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('Date')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('Description')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('Amount')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('Status')}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {t('Action')}
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paymentHistory.map((payment, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {payment.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {payment.description}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {payment.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      payment.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {payment.status === 'paid' ? t('Paid') : t('Pending')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button 
                      onClick={() => handleViewReceipt(payment)}
                      className="bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700"
                      disabled={loading}
                    >
                      {loading ? t('Loading...') : t('View Receipt')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Receipt Display */}
        {showReceipt && selectedPayment && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8 print:shadow-none" id="payment-receipt">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                  <span className="text-2xl font-bold">AU</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold">Adventist University of Central Africa</h2>
                  <p className="text-sm text-gray-600">P.O. Box 2461 Kigali, Rwanda | www.auca.ac.rw | info@auca.ac.rw</p>
                </div>
              </div>
              <div className="flex space-x-2 print:hidden">
                <button 
                  onClick={handlePrintReceipt}
                  className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm font-medium rounded shadow-sm text-gray-700 bg-white hover:bg-gray-50"
                >
                  <Printer size={16} className="mr-1" />
                  {t('Print')}
                </button>
                <button 
                  onClick={handleDownloadReceipt}
                  className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm font-medium rounded shadow-sm text-gray-700 bg-white hover:bg-gray-50"
                >
                  <Download size={16} className="mr-1" />
                  {t('Download')}
                </button>
              </div>
            </div>
            
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold uppercase">{t('Payment Receipt')}</h2>
              <p className="text-sm text-gray-600">{t('Receipt')} #{selectedPayment.id}</p>
            </div>
            
            <div className="border-b border-gray-200 pb-4 mb-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm"><span className="font-semibold">STUDENT NUMBER:</span> {studentInfo.studentNumber}</p>
                  <p className="text-sm"><span className="font-semibold">NAME:</span> {studentInfo.name}</p>
                  <p className="text-sm"><span className="font-semibold">REGISTERED:</span> {studentInfo.registrationNumber}</p>
                </div>
                <div>
                  <p className="text-sm"><span className="font-semibold">ACADEMIC YEAR:</span> {studentInfo.academicYear}</p>
                  <p className="text-sm"><span className="font-semibold">DATE:</span> {selectedPayment.date}</p>
                  <p className="text-sm"><span className="font-semibold">REFERENCE:</span> {selectedPayment.reference}</p>
                </div>
              </div>
            </div>
            
            <div className="mb-6">
              <table className="min-w-full border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="py-2 px-4 border-b border-r text-left">{t('Description')}</th>
                    <th className="py-2 px-4 border-b border-r text-left">{t('Payment Method')}</th>
                    <th className="py-2 px-4 border-b text-right">{t('Amount')}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-2 px-4 border-b border-r">{selectedPayment.description}</td>
                    <td className="py-2 px-4 border-b border-r">{selectedPayment.method}</td>
                    <td className="py-2 px-4 border-b text-right">{selectedPayment.amount}</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="py-2 px-4 border-b border-r font-bold text-right" colSpan="2">{t('Total')}</td>
                    <td className="py-2 px-4 border-b text-right font-bold">{selectedPayment.amount}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-sm font-semibold mb-1">{t('Received by')}:</p>
                <div className="w-32 h-10 border-b border-gray-400"></div>
              </div>
              <div className="flex items-center">
                <div className="w-20 h-20 border border-gray-300 rounded-full flex items-center justify-center mr-4 relative">
                  <div className="absolute inset-0 rounded-full border-4 border-blue-500 opacity-20"></div>
                  <span className="text-blue-800 text-xs text-center">UNIVERSITY OF CENTRAL AFRICA<br/>FINANCE<br/>RWANDA</span>
                </div>
              </div>
            </div>
            
            <div className="text-sm text-gray-600 mt-8 text-center">
              <p>{t('This is an electronically generated receipt and does not require a physical signature.')}</p>
              <p>{t('Thank you for your payment.')}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PrintReceipt;
