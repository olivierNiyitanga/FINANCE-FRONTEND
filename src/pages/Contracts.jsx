import React, { useState, useEffect } from 'react';
import { 
  Send,
  Check,
  AlertCircle,
  Download,
  Printer,
  Calculator
} from 'lucide-react';

const Contracts = () => {
  // Form state matching the exact physical form with added credit field
  const [formData, setFormData] = useState({
    studentNumber: '',
    name: '',
    registrationPeriod: '',
    firstSem: '',
    secondSem: '',
    others: '',
    academicYear: '',
    totalToBePaid: '',
    paymentMade: '',
    totalCredit: '',
    remainingBalance: '',
    date: '',
    studentSignature: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Auto-calculate remaining balance whenever relevant fields change
  useEffect(() => {
    const total = parseFloat(formData.totalToBePaid) || 0;
    const paid = parseFloat(formData.paymentMade) || 0;
    const credit = parseFloat(formData.totalCredit) || 0;
    
    // Remaining = Total - Payment Made - Total Credits
    const remaining = total - paid - credit;
    
    setFormData(prev => ({
      ...prev,
      remainingBalance: remaining > 0 ? remaining.toFixed(2) : '0.00'
    }));
  }, [formData.totalToBePaid, formData.paymentMade, formData.totalCredit]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // TODO: Replace with actual API call to send to admin
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Contract form submitted to admin:', formData);
      
      setSubmitStatus('success');
      
      // Reset form after successful submission
      setFormData({
        studentNumber: '',
        name: '',
        registrationPeriod: '',
        firstSem: '',
        secondSem: '',
        others: '',
        academicYear: '',
        totalToBePaid: '',
        paymentMade: '',
        totalCredit: '',
        remainingBalance: '',
        date: '',
        studentSignature: ''
      });
      
    } catch (error) {
      setSubmitStatus('error');
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Calculate summary for display
  const total = parseFloat(formData.totalToBePaid) || 0;
  const paid = parseFloat(formData.paymentMade) || 0;
  const credit = parseFloat(formData.totalCredit) || 0;
  const remaining = parseFloat(formData.remainingBalance) || 0;

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Contract Form</h1>
          <p className="text-gray-600">Fill out the contract form and send it to administration</p>
        </div>
        
        {/* Calculation Summary Card */}
        {(total > 0 || paid > 0 || credit > 0) && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6 mb-6 print:hidden">
            <div className="flex items-center mb-4">
              <Calculator size={20} className="text-blue-600 mr-2" />
              <h3 className="text-lg font-semibold text-blue-900">Payment Calculation</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="bg-white rounded-lg p-3 border border-blue-100">
                <p className="text-gray-600 mb-1">Total to Pay</p>
                <p className="text-lg font-bold text-gray-900">{total.toLocaleString()} RWF</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-green-100">
                <p className="text-gray-600 mb-1">Payment Made</p>
                <p className="text-lg font-bold text-green-600">{paid.toLocaleString()} RWF</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-purple-100">
                <p className="text-gray-600 mb-1">Total Credits</p>
                <p className="text-lg font-bold text-purple-600">{credit.toLocaleString()} RWF</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-orange-100">
                <p className="text-gray-600 mb-1">Remaining</p>
                <p className={`text-lg font-bold ${remaining > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                  {remaining.toLocaleString()} RWF
                </p>
              </div>
            </div>
          </div>
        )}
        
        {/* Status Messages */}
        {submitStatus === 'success' && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6 flex items-center">
            <Check size={20} className="mr-3" />
            <div>
              <p className="font-medium">Contract sent successfully!</p>
              <p className="text-sm">Your contract form has been submitted to the administration.</p>
            </div>
          </div>
        )}
        
        {submitStatus === 'error' && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center">
            <AlertCircle size={20} className="mr-3" />
            <p>Failed to send contract. Please try again.</p>
          </div>
        )}

        {/* Digital Contract Form - Enhanced with credit field */}
        <div className="bg-white shadow-lg" id="contract-form">
          <div className="p-8 border-2 border-gray-300">
            {/* University Header */}
            <div className="flex items-start justify-between mb-8">
              <div className="flex items-center">
                <div className="w-16 h-16 rounded-full border-2 border-gray-400 flex items-center justify-center mr-4 bg-gray-50">
                  <div className="text-center text-xs font-bold">
                    <div>AUCA</div>
                  </div>
                </div>
                <div>
                  <h2 className="text-lg font-bold">Adventist University of Central Africa</h2>
                  <p className="text-sm text-gray-600">P.O. Box 2461 Kigali, Rwanda | www.auca.ac.rw | info@auca.ac.rw</p>
                </div>
              </div>
              <div className="flex space-x-2 print:hidden">
                <button 
                  onClick={handlePrint}
                  className="px-3 py-1 border border-gray-300 text-sm rounded hover:bg-gray-50"
                >
                  <Printer size={16} className="inline mr-1" /> Print
                </button>
                <button className="px-3 py-1 border border-gray-300 text-sm rounded hover:bg-gray-50">
                  <Download size={16} className="inline mr-1" /> Download
                </button>
              </div>
            </div>

            {/* Student Information Section */}
            <div className="grid grid-cols-2 gap-8 mb-6">
              <div className="space-y-3">
                <div className="flex items-center">
                  <span className="font-semibold text-sm w-32">STUDENT NUMBER:</span>
                  <input
                    type="text"
                    name="studentNumber"
                    value={formData.studentNumber}
                    onChange={handleInputChange}
                    className="flex-1 border-b-2 border-gray-300 focus:border-blue-500 outline-none px-2 py-1"
                    placeholder="Enter student number"
                  />
                </div>
                
                <div className="flex items-center">
                  <span className="font-semibold text-sm w-32">NAME:</span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="flex-1 border-b-2 border-gray-300 focus:border-blue-500 outline-none px-2 py-1"
                    placeholder="Enter full name"
                  />
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <span className="font-semibold text-sm w-24">REGISTERED:</span>
                  <input
                    type="text"
                    name="registrationPeriod"
                    value={formData.registrationPeriod}
                    onChange={handleInputChange}
                    className="flex-1 border-b-2 border-gray-300 focus:border-blue-500 outline-none px-2 py-1"
                    placeholder="Registration period"
                  />
                </div>
                
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center">
                    <span className="font-semibold mr-2">FIRST SEM:</span>
                    <select
                      name="firstSem"
                      value={formData.firstSem}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="">-</option>
                      <option value="Y">Y</option>
                      <option value="N">N</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center">
                    <span className="font-semibold mr-2">SECOND SEM:</span>
                    <select
                      name="secondSem"
                      value={formData.secondSem}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="">-</option>
                      <option value="Y">Y</option>
                      <option value="N">N</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center">
                    <span className="font-semibold mr-2">OTHERS:</span>
                    <select
                      name="others"
                      value={formData.others}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="">-</option>
                      <option value="Y">Y</option>
                      <option value="N">N</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <span className="font-semibold text-sm w-32">ACADEMIC YEAR:</span>
                  <input
                    type="text"
                    name="academicYear"
                    value={formData.academicYear}
                    onChange={handleInputChange}
                    className="flex-1 border-b-2 border-gray-300 focus:border-blue-500 outline-none px-2 py-1"
                    placeholder="e.g., 2024 to 2025"
                  />
                </div>
              </div>
            </div>

            {/* Enhanced Payment Table with Credit Column */}
            <div className="mb-8">
              <table className="w-full border-2 border-gray-400">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-400 p-3 text-left font-semibold text-sm">
                      Total to be Paid/Amafaranga Yose
                    </th>
                    <th className="border border-gray-400 p-3 text-left font-semibold text-sm">
                      Payment Made/Ayo wishyuye
                    </th>
                    <th className="border border-gray-400 p-3 text-left font-semibold text-sm bg-purple-50">
                      Total Credits/Inguzanyo
                    </th>
                    <th className="border border-gray-400 p-3 text-left font-semibold text-sm">
                      REMAIN/ASIGAYE
                    </th>
                    <th className="border border-gray-400 p-3 text-left font-semibold text-sm">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-400 p-3">
                      <input
                        type="number"
                        name="totalToBePaid"
                        value={formData.totalToBePaid}
                        onChange={handleInputChange}
                        className="w-full outline-none text-center"
                        placeholder="0"
                        min="0"
                        step="0.01"
                      />
                    </td>
                    <td className="border border-gray-400 p-3">
                      <input
                        type="number"
                        name="paymentMade"
                        value={formData.paymentMade}
                        onChange={handleInputChange}
                        className="w-full outline-none text-center"
                        placeholder="0"
                        min="0"
                        step="0.01"
                      />
                    </td>
                    <td className="border border-gray-400 p-3 bg-purple-50">
                      <input
                        type="number"
                        name="totalCredit"
                        value={formData.totalCredit}
                        onChange={handleInputChange}
                        className="w-full outline-none text-center bg-purple-50"
                        placeholder="0"
                        min="0"
                        step="0.01"
                      />
                    </td>
                    <td className="border border-gray-400 p-3">
                      <input
                        type="text"
                        name="remainingBalance"
                        value={formData.remainingBalance}
                        readOnly
                        className={`w-full outline-none bg-gray-50 text-center font-semibold ${
                          remaining > 0 ? 'text-orange-600' : 'text-green-600'
                        }`}
                        placeholder="Auto-calculated"
                      />
                    </td>
                    <td className="border border-gray-400 p-3">
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full outline-none"
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
              
              {/* Credit explanation */}
              <div className="mt-2 text-xs text-gray-600 bg-purple-50 p-2 rounded">
                <strong>Note:</strong> Total Credits include scholarships, financial aid, or any other credits applied to your account.
                The remaining balance is calculated as: Total to Pay - Payment Made - Total Credits
              </div>
            </div>

            {/* Contract Terms */}
            <div className="mb-8 text-sm leading-relaxed">
              <p className="mb-2">
                I promise to pay the total amount of this school fees in installments. The minimum payment at this date is certified above.
              </p>
              <p>
                The balance per month on the amount due must be cleared or delayed payment is not refundable on whatever reason and that the security per month on the amount due must be cleared or delayed payment.
              </p>
            </div>

            {/* Signature Section */}
            <div className="flex justify-between items-end mb-12">
              <div className="flex-1">
                <p className="text-sm font-semibold mb-2">Student signature:</p>
                <input
                  type="text"
                  name="studentSignature"
                  value={formData.studentSignature}
                  onChange={handleInputChange}
                  className="w-64 border-b-2 border-gray-400 outline-none px-2 py-1"
                  placeholder="Type your full name"
                />
              </div>
              
              <div className="flex items-center">
                <div className="w-20 h-20 rounded-full border-2 border-blue-500 flex items-center justify-center mr-6 relative">
                  <div className="text-center text-xs font-bold text-blue-800 leading-tight">
                    <div>ADVENTIST</div>
                    <div>UNIVERSITY OF</div>
                    <div>CENTRAL AFRICA</div>
                    <div>STUDENT</div>
                    <div>RWANDA</div>
                  </div>
                </div>
                <div className="w-40 border-b-2 border-gray-400 h-10"></div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-between text-sm text-gray-600">
              <p>Account's Signature</p>
              <p>Registrar's Office</p>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-8 flex justify-center print:hidden">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
              isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                Sending to Admin...
              </>
            ) : (
              <>
                <Send size={20} className="mr-3" />
                Send Contract to Admin
              </>
            )}
          </button>
        </div>

        {/* Enhanced Instructions */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6 print:hidden">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">How to Use:</h3>
          <ol className="space-y-2 text-sm text-blue-800 list-decimal list-inside">
            <li>Fill in all the required student information</li>
            <li>Enter the <strong>Total to be Paid</strong> amount</li>
            <li>Enter any <strong>Payment Made</strong> so far</li>
            <li>Enter any <strong>Total Credits</strong> (scholarships, financial aid, etc.)</li>
            <li>The <strong>Remaining Balance</strong> will be calculated automatically</li>
            <li>Type your full name in the signature field</li>
            <li>Click "Send Contract to Admin" to submit</li>
            <li>You can also print or download the filled form</li>
          </ol>
          
          <div className="mt-4 p-3 bg-blue-100 rounded border-l-4 border-blue-500">
            <p className="text-sm text-blue-800">
              <strong>Calculation Formula:</strong> Remaining Balance = Total to Pay - Payment Made - Total Credits
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contracts;