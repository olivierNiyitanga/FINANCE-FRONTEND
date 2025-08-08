import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

function PaymentProcessing() {
  const { t } = useTranslation();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [showPaymentMethodModal, setShowPaymentMethodModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'active',
    processingFee: '0'
  });

  // Fetch payments and payment methods on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        // TODO: Replace with actual API calls
        // Simulated API responses
        const mockPayments = [
          { 
            id: 'PAY-2025060401', 
            studentId: '21501',
            studentName: 'John Doe',
            amount: '150000', 
            service: 'Tuition Payment',
            method: 'Bank Transfer',
            status: 'completed',
            date: '2025-06-01 09:15:22',
            reference: 'BT-78945612'
          },
          { 
            id: 'PAY-2025060402', 
            studentId: '21502',
            studentName: 'Jane Smith',
            amount: '150000', 
            service: 'Tuition Payment',
            method: 'Mobile Money',
            status: 'pending',
            date: '2025-06-02 14:30:45',
            reference: 'MM-45678912'
          },
          { 
            id: 'PAY-2025060403', 
            studentId: '21503',
            studentName: 'Robert Johnson',
            amount: '5000', 
            service: 'Transcript Request',
            method: 'Cash',
            status: 'completed',
            date: '2025-06-03 11:22:18',
            reference: 'CASH-12345'
          },
          { 
            id: 'PAY-2025060404', 
            studentId: '21504',
            studentName: 'Sarah Williams',
            amount: '2500', 
            service: 'Library Fine',
            method: 'Mobile Money',
            status: 'failed',
            date: '2025-06-04 10:45:10',
            reference: 'MM-78912345'
          },
        ];

        const mockPaymentMethods = [
          {
            id: 1,
            name: 'Mobile Money',
            description: 'Pay using MTN Mobile Money or Airtel Money',
            status: 'active',
            processingFee: '2%'
          },
          {
            id: 2,
            name: 'Bank Transfer',
            description: 'Direct bank transfer to university account',
            status: 'active',
            processingFee: '0%'
          },
          {
            id: 3,
            name: 'Cash',
            description: 'Pay in cash at the university finance office',
            status: 'active',
            processingFee: '0%'
          },
          {
            id: 4,
            name: 'Credit Card',
            description: 'Pay using Visa or Mastercard',
            status: 'inactive',
            processingFee: '3.5%'
          }
        ];
        
        setTimeout(() => {
          setPayments(mockPayments);
          setPaymentMethods(mockPaymentMethods);
          setLoading(false);
        }, 800); // Simulate network delay
      } catch (err) {
        console.error('Error fetching payment data:', err);
        setError('Failed to load payment data. Please try again later.');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAddPaymentMethod = (e) => {
    e.preventDefault();
    
    // TODO: Replace with actual API call to create payment method
    const newPaymentMethod = {
      id: paymentMethods.length + 1,
      ...formData
    };
    
    setPaymentMethods([...paymentMethods, newPaymentMethod]);
    setShowPaymentMethodModal(false);
    setFormData({
      name: '',
      description: '',
      status: 'active',
      processingFee: '0'
    });
  };

  const handleViewPaymentDetails = (payment) => {
    setSelectedPayment(payment);
  };

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'completed':
        return 'bg-green-200 text-green-800';
      case 'pending':
        return 'bg-yellow-200 text-yellow-800';
      case 'failed':
        return 'bg-red-200 text-red-800';
      default:
        return 'bg-gray-200 text-gray-800';
    }
  };

  // Calculate payment statistics
  const totalPayments = payments.length;
  const completedPayments = payments.filter(p => p.status === 'completed').length;
  const pendingPayments = payments.filter(p => p.status === 'pending').length;
  const failedPayments = payments.filter(p => p.status === 'failed').length;
  
  const totalAmount = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, payment) => sum + parseInt(payment.amount), 0);

  if (loading) {
    return <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>;
  }

  if (error) {
    return <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
      {error}
    </div>;
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">{t('admin.payment_processing', 'Payment Processing')}</h2>
      </div>

      {/* Payment Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-blue-500">{t('admin.total_payments', 'Total Payments')}</h3>
          <p className="text-2xl font-bold">{totalPayments}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-green-500">{t('admin.completed_payments', 'Completed')}</h3>
          <p className="text-2xl font-bold">{completedPayments}</p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-yellow-500">{t('admin.pending_payments', 'Pending')}</h3>
          <p className="text-2xl font-bold">{pendingPayments}</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-purple-500">{t('admin.total_amount', 'Total Amount')}</h3>
          <p className="text-2xl font-bold">{totalAmount.toLocaleString()} RWF</p>
        </div>
      </div>

      {/* Tabs for Payments and Payment Methods */}
      <div className="mb-6">
        <ul className="flex border-b">
          <li className="-mb-px mr-1">
            <a className="bg-white inline-block border-l border-t border-r rounded-t py-2 px-4 text-blue-700 font-semibold" href="#payments">
              {t('admin.payments', 'Payments')}
            </a>
          </li>
          <li className="mr-1">
            <a className="bg-white inline-block py-2 px-4 text-blue-500 hover:text-blue-800 font-semibold" href="#payment-methods">
              {t('admin.payment_methods', 'Payment Methods')}
            </a>
          </li>
        </ul>
      </div>

      {/* Payments Table */}
      <div id="payments" className="overflow-x-auto mb-8">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">ID</th>
              <th className="py-3 px-6 text-left">Student</th>
              <th className="py-3 px-6 text-left">Amount</th>
              <th className="py-3 px-6 text-left">Service</th>
              <th className="py-3 px-6 text-left">Method</th>
              <th className="py-3 px-6 text-left">Status</th>
              <th className="py-3 px-6 text-left">Date</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm">
            {payments.map(payment => (
              <tr key={payment.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-6 text-left">{payment.id}</td>
                <td className="py-3 px-6 text-left">{payment.studentName} ({payment.studentId})</td>
                <td className="py-3 px-6 text-left">{parseInt(payment.amount).toLocaleString()} RWF</td>
                <td className="py-3 px-6 text-left">{payment.service}</td>
                <td className="py-3 px-6 text-left">{payment.method}</td>
                <td className="py-3 px-6 text-left">
                  <span className={`py-1 px-3 rounded-full text-xs ${getStatusBadgeClass(payment.status)}`}>
                    {payment.status}
                  </span>
                </td>
                <td className="py-3 px-6 text-left">{payment.date}</td>
                <td className="py-3 px-6 text-center">
                  <button 
                    onClick={() => handleViewPaymentDetails(payment)}
                    className="transform hover:text-blue-500 hover:scale-110"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Payment Methods Section */}
      <div id="payment-methods" className="mt-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">{t('admin.payment_methods', 'Payment Methods')}</h3>
          <button 
            onClick={() => setShowPaymentMethodModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            {t('admin.add_payment_method', 'Add Payment Method')}
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {paymentMethods.map(method => (
            <div key={method.id} className={`border rounded-lg p-4 ${method.status === 'active' ? 'border-green-200' : 'border-red-200'}`}>
              <div className="flex justify-between items-start">
                <h4 className="font-semibold">{method.name}</h4>
                <span className={`py-1 px-3 rounded-full text-xs ${
                  method.status === 'active' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
                }`}>
                  {method.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-2">{method.description}</p>
              <p className="text-sm mt-2">
                <span className="font-medium">{t('admin.processing_fee', 'Processing Fee')}:</span> {method.processingFee}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Add Payment Method Modal */}
      {showPaymentMethodModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h3 className="text-xl font-semibold mb-4">{t('admin.add_payment_method', 'Add Payment Method')}</h3>
            <form onSubmit={handleAddPaymentMethod}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                  {t('admin.method_name', 'Method Name')}
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">
                  {t('admin.description', 'Description')}
                </label>
                <textarea
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="description"
                  name="description"
                  rows="3"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="processingFee">
                  {t('admin.processing_fee', 'Processing Fee')}
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="processingFee"
                  type="text"
                  name="processingFee"
                  placeholder="e.g., 2% or 500 RWF"
                  value={formData.processingFee}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="status">
                  {t('admin.status', 'Status')}
                </label>
                <select
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="active">{t('admin.status_active', 'Active')}</option>
                  <option value="inactive">{t('admin.status_inactive', 'Inactive')}</option>
                </select>
              </div>
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setShowPaymentMethodModal(false)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mr-2"
                >
                  {t('admin.cancel', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                  {t('admin.save', 'Save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payment Details Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">{t('admin.payment_details', 'Payment Details')}</h3>
              <button 
                onClick={() => setSelectedPayment(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <dl>
                <div className="bg-gray-50 px-4 py-2 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-sm font-medium text-gray-500">{t('admin.payment_id', 'Payment ID')}</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{selectedPayment.id}</dd>
                </div>
                <div className="bg-white px-4 py-2 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-sm font-medium text-gray-500">{t('admin.student', 'Student')}</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{selectedPayment.studentName} ({selectedPayment.studentId})</dd>
                </div>
                <div className="bg-gray-50 px-4 py-2 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-sm font-medium text-gray-500">{t('admin.amount', 'Amount')}</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{parseInt(selectedPayment.amount).toLocaleString()} RWF</dd>
                </div>
                <div className="bg-white px-4 py-2 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-sm font-medium text-gray-500">{t('admin.service', 'Service')}</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{selectedPayment.service}</dd>
                </div>
                <div className="bg-gray-50 px-4 py-2 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-sm font-medium text-gray-500">{t('admin.payment_method', 'Payment Method')}</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{selectedPayment.method}</dd>
                </div>
                <div className="bg-white px-4 py-2 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-sm font-medium text-gray-500">{t('admin.reference', 'Reference')}</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{selectedPayment.reference}</dd>
                </div>
                <div className="bg-gray-50 px-4 py-2 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-sm font-medium text-gray-500">{t('admin.status', 'Status')}</dt>
                  <dd className="mt-1 sm:mt-0 sm:col-span-2">
                    <span className={`py-1 px-3 rounded-full text-xs ${getStatusBadgeClass(selectedPayment.status)}`}>
                      {selectedPayment.status}
                    </span>
                  </dd>
                </div>
                <div className="bg-white px-4 py-2 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="text-sm font-medium text-gray-500">{t('admin.date', 'Date')}</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{selectedPayment.date}</dd>
                </div>
              </dl>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedPayment(null)}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                {t('admin.close', 'Close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PaymentProcessing;
