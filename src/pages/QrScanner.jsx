import React, { useState, useEffect } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { 
  QrCode, 
  X, 
  CheckCircle, 
  XCircle, 
  ArrowLeft,
  User,
  Download,
  Share2,
  Home
} from 'lucide-react';

// QR Code Generator Component
const QrGenerator = ({ onBack }) => {
  const [studentId, setStudentId] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateQRCode = () => {
    if (!studentId.trim()) return;

    setLoading(true);
    
    // Mock API call to get student data
    setTimeout(() => {
      const isPaid = studentId.startsWith('PAID') || studentId === '24707';
      const outstandingBalance = isPaid ? 0 : 441388;
      
      const mockStudentData = {
        id: studentId.trim(),
        name: studentId === '24707' ? "MUTABARUKA RUTAGI BYRON" : "Student Name",
        semester: "Semester II: 2024/2025 | Final Exam",
        issuedDate: new Date().toLocaleDateString(),
        outstandingBalance: outstandingBalance,
        isPaid: isPaid
      };

      setStudentData(mockStudentData);
      
      // Generate QR code using a public API
      const qrData = JSON.stringify({
        studentId: studentId.trim(),
        timestamp: Date.now()
      });
      
      const encodedData = encodeURIComponent(qrData);
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodedData}`;
      setQrCodeUrl(qrUrl);
      setLoading(false);
    }, 1000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    generateQRCode();
  };

  const downloadQRCode = () => {
    const link = document.createElement('a');
    link.href = qrCodeUrl;
    link.download = `student-${studentId}-qr-code.png`;
    link.click();
  };

  const shareQRCode = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `QR Code for Student ${studentId}`,
          text: `Payment verification QR code for student ID: ${studentId}`,
          url: qrCodeUrl
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(qrCodeUrl);
      alert('QR code URL copied to clipboard!');
    }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-xl w-full max-w-md">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">🎫 Generate QR Code</h1>
        <button onClick={onBack} className="text-gray-500 hover:text-gray-700">
          <ArrowLeft size={24} />
        </button>
      </div>

      {!qrCodeUrl ? (
        <div className="space-y-4">
          <div>
            <label htmlFor="studentId" className="block text-sm font-medium text-gray-700 mb-1">
              Enter Your Student ID
            </label>
            <input
              type="text"
              id="studentId"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="e.g., 24707 or PAID123"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              onKeyPress={(e) => e.key === 'Enter' && generateQRCode()}
            />
          </div>
          <button
            onClick={generateQRCode}
            disabled={loading || !studentId.trim()}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold disabled:opacity-50"
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Generating QR Code...
              </div>
            ) : (
              '🔄 Generate QR Code'
            )}
          </button>
        </div>
      ) : (
        <div className="text-center">
          {/* Student Info */}
          {studentData && (
            <div className={`p-4 rounded-lg border mb-6 ${
              studentData.isPaid 
                ? 'bg-green-50 border-green-200' 
                : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex items-center mb-3">
                <User className={`mr-2 ${studentData.isPaid ? 'text-green-600' : 'text-red-600'}`} size={20} />
                <span className={`font-semibold ${studentData.isPaid ? 'text-green-800' : 'text-red-800'}`}>
                  Your Information
                </span>
              </div>
              
              <div className="space-y-2 text-sm text-left">
                <div className="flex justify-between">
                  <span className="text-gray-600">Student ID:</span>
                  <span className={`font-medium ${studentData.isPaid ? 'text-green-800' : 'text-red-800'}`}>
                    {studentData.id}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Name:</span>
                  <span className={`font-medium ${studentData.isPaid ? 'text-green-800' : 'text-red-800'}`}>
                    {studentData.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`font-bold ${studentData.isPaid ? 'text-green-600' : 'text-red-600'}`}>
                    {studentData.isPaid ? '✅ PAID' : '❌ UNPAID'}
                  </span>
                </div>
                {!studentData.isPaid && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Outstanding:</span>
                    <span className="font-bold text-red-600">
                      RWF {studentData.outstandingBalance.toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* QR Code */}
          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <img 
              src={qrCodeUrl} 
              alt="Student QR Code" 
              className="mx-auto border-2 border-gray-200 rounded-lg"
            />
            <p className="text-sm text-gray-600 mt-3">
              📱 Share this QR code for payment verification
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <div className="flex gap-3">
              <button
                onClick={downloadQRCode}
                className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center"
              >
                <Download size={18} className="mr-2" />
                Download
              </button>
              <button
                onClick={shareQRCode}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center"
              >
                <Share2 size={18} className="mr-2" />
                Share
              </button>
            </div>
            
            <button
              onClick={() => {
                setQrCodeUrl('');
                setStudentData(null);
                setStudentId('');
              }}
              className="w-full bg-gray-600 text-white py-2 px-4 rounded-lg hover:bg-gray-700 transition-colors font-semibold"
            >
              🔄 Generate Another QR Code
            </button>
          </div>
        </div>
      )}

      {/* Testing Instructions */}
      <div className="mt-6 border-t pt-4 text-xs text-gray-500">
        <p className="font-medium mb-1">📋 For testing:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Use ID <code className="bg-gray-100 px-1 rounded">"PAID123"</code> or <code className="bg-gray-100 px-1 rounded">"24707"</code> for ✅ paid status</li>
          <li>Use any other ID to see ❌ unpaid status</li>
        </ul>
      </div>
    </div>
  );
};

// QR Scanner Component (your existing code with minor updates)
const QrScanner = ({ onBack }) => {
  const [scanResult, setScanResult] = useState(null);
  const [scanError, setScanError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [studentData, setStudentData] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [manualId, setManualId] = useState('');
  const [showManualEntry, setShowManualEntry] = useState(false);
  const scannerRef = React.useRef(null);

  useEffect(() => {
    if (!scannerRef.current && !showManualEntry) {
      const scanner = new Html5QrcodeScanner(
        'qr-reader',
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
          rememberLastUsedCamera: true,
          supportedScanTypes: [0]
        },
        false
      );

      const onScanSuccess = (decodedText, decodedResult) => {
        scanner.clear().catch(error => console.error('Failed to clear scanner.', error));
        scannerRef.current = null;
        console.log(`Scan result: ${decodedText}`, decodedResult);
        
        // Try to parse JSON data from QR code
        let studentId = decodedText;
        try {
          const qrData = JSON.parse(decodedText);
          if (qrData.studentId) {
            studentId = qrData.studentId;
          }
        } catch (e) {
          // If not JSON, use raw text as student ID
        }
        
        setScanResult(studentId);
        setScanError(null);
        setProcessing(true);
        processStudentId(studentId);
      };

      const onScanFailure = (error) => {
        if (!error.includes('No QR code found')) {
          console.warn(`Scan error: ${error}`);
        }
      };

      scanner.render(onScanSuccess, onScanFailure);
      scannerRef.current = scanner;
    }

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(error => console.error('Failed to clear scanner on unmount.', error));
        scannerRef.current = null;
      }
    };
  }, [showManualEntry]);

  const processStudentId = (studentId) => {
    setProcessing(true);
    setScanResult(studentId);
    
    setTimeout(() => {
      const mockCheckPaymentStatus = (id) => {
        console.log(`Checking payment status for student ID: ${id}`);
        const isPaid = id.startsWith('PAID') || id === '24707';
        const outstandingBalance = isPaid ? 0 : 441388;
        
        return {
          isPaid,
          outstandingBalance,
          studentData: {
            id: id,
            name: id === '24707' ? "MUTABARUKA RUTAGI BYRON" : "Student Name",
            semester: "Semester II: 2024/2025 | Final Exam",
            issuedDate: new Date().toLocaleDateString(),
            outstandingBalance: outstandingBalance
          }
        };
      };
      
      const result = mockCheckPaymentStatus(studentId);
      setPaymentStatus(result.isPaid);
      setStudentData(result.studentData);
      setProcessing(false);
    }, 1500);
  };

  const handleManualSubmit = () => {
    if (manualId.trim()) {
      processStudentId(manualId.trim());
    }
  };

  const toggleEntryMethod = () => {
    setScanResult(null);
    setScanError(null);
    setProcessing(false);
    setStudentData(null);
    setPaymentStatus(null);
    setManualId('');
    setShowManualEntry(!showManualEntry);
    
    if (scannerRef.current) {
      scannerRef.current.clear().catch(error => console.error('Failed to clear scanner.', error));
      scannerRef.current = null;
    }
  };

  const handleReset = () => {
    setScanResult(null);
    setScanError(null);
    setProcessing(false);
    setStudentData(null);
    setPaymentStatus(null);
    setManualId('');
    
    if (!showManualEntry && scannerRef.current === null) {
      setShowManualEntry(false);
    }
  };

  const renderPaymentSuccess = () => {
    if (!studentData) return null;
    
    return (
      <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 text-green-600 mb-6">
            <CheckCircle size={48} strokeWidth={2} />
          </div>
          
          <h2 className="text-2xl font-bold text-green-600 mb-2">✅ PAYMENT VERIFIED</h2>
          <p className="text-lg text-green-700 font-semibold mb-4">
            🎉 All School Fees Paid Successfully!
          </p>
          <p className="text-gray-600">
            Student is authorized to proceed with examination.
          </p>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg border border-green-200 mb-6">
          <div className="flex items-center mb-3">
            <User className="text-green-600 mr-2" size={20} />
            <span className="font-semibold text-green-800">Student Information</span>
          </div>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Student ID:</span>
              <span className="font-medium text-green-800">{studentData.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Name:</span>
              <span className="font-medium text-green-800">{studentData.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Semester:</span>
              <span className="font-medium text-green-800">{studentData.semester}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className="font-bold text-green-600">✅ APPROVED</span>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <button 
            onClick={handleReset} 
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 text-lg font-semibold flex items-center justify-center mx-auto"
          >
            <ArrowLeft size={20} className="mr-2" /> Scan Another QR Code
          </button>
        </div>
      </div>
    );
  };

  const renderPaymentRequired = () => {
    if (!studentData) return null;
    
    return (
      <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-red-100 text-red-600 mb-6">
            <XCircle size={48} strokeWidth={2} />
          </div>
          
          <h2 className="text-2xl font-bold text-red-600 mb-2">❌ PAYMENT REQUIRED</h2>
          <p className="text-lg text-red-700 font-semibold mb-4">
            🚫 Outstanding School Fees Detected!
          </p>
          <p className="text-gray-600">
            Student must complete payment before examination.
          </p>
        </div>
        
        <div className="bg-red-50 p-4 rounded-lg border border-red-200 mb-6">
          <div className="flex items-center mb-3">
            <User className="text-red-600 mr-2" size={20} />
            <span className="font-semibold text-red-800">Student Information</span>
          </div>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Student ID:</span>
              <span className="font-medium text-red-800">{studentData.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Name:</span>
              <span className="font-medium text-red-800">{studentData.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Semester:</span>
              <span className="font-medium text-red-800">{studentData.semester}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Outstanding Balance:</span>
              <span className="font-bold text-red-600">RWF {studentData.outstandingBalance.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className="font-bold text-red-600">❌ DENIED</span>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <button 
            onClick={handleReset} 
            className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 text-lg font-semibold flex items-center justify-center mx-auto"
          >
            <ArrowLeft size={20} className="mr-2" /> Scan Another QR Code
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      {scanResult && !processing && paymentStatus !== null ? (
        <div>
          {paymentStatus ? renderPaymentSuccess() : renderPaymentRequired()}
        </div>
      ) : (
        <div className="bg-white p-6 md:p-8 rounded-lg shadow-xl w-full max-w-md">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">📱 Scan QR Code</h1>
            <button onClick={onBack} className="text-gray-500 hover:text-gray-700">
              <ArrowLeft size={24} />
            </button>
          </div>

          {showManualEntry ? (
            <div className="mb-6">
              <div className="space-y-4">
                <div>
                  <label htmlFor="studentId" className="block text-sm font-medium text-gray-700 mb-1">
                    Enter Student ID
                  </label>
                  <input
                    type="text"
                    id="studentId"
                    value={manualId}
                    onChange={(e) => setManualId(e.target.value)}
                    placeholder="e.g., 24707 or PAID123"
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                    onKeyPress={(e) => e.key === 'Enter' && handleManualSubmit()}
                  />
                </div>
                <button
                  onClick={handleManualSubmit}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  🔍 Check Payment Status
                </button>
              </div>
              
              <div className="mt-4 text-center">
                <button 
                  onClick={toggleEntryMethod}
                  className="text-blue-600 hover:text-blue-800 text-sm flex items-center justify-center mx-auto"
                >
                  <QrCode size={16} className="mr-1" />
                  Switch to QR Scanner
                </button>
              </div>
            </div>
          ) : (
            <>
              <div id="qr-reader" className="w-full border-2 border-dashed border-gray-300 rounded-lg overflow-hidden mb-4"> 
              </div>
              
              <div className="text-center h-12">
                {processing && (
                  <div className="text-blue-600 animate-pulse">
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mr-2"></div>
                      <span className="font-semibold">🔍 Checking Payment Status...</span>
                    </div>
                  </div>
                )}
                {scanResult && !processing && !scanError && (
                  <p className="text-green-600 flex items-center justify-center font-semibold">
                    <CheckCircle size={18} className="mr-1" /> ✅ QR Code Scanned Successfully!
                  </p>
                )}
                {scanError && (
                  <p className="text-red-600 flex items-center justify-center font-semibold">
                    <XCircle size={18} className="mr-1" /> ❌ {scanError}
                  </p>
                )}
                {!scanResult && !scanError && !processing && (
                  <p className="text-gray-500 text-sm">📷 Position QR code within the scanning frame</p>
                )}
              </div>
              
              <div className="mt-6 text-center">
                <button 
                  onClick={toggleEntryMethod}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  ⌨️ Or enter Student ID manually
                </button>
              </div>
            </>
          )}
          
          <div className="mt-8 border-t pt-4 text-xs text-gray-500">
            <p className="font-medium mb-1">📋 For testing:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Use ID <code className="bg-gray-100 px-1 rounded">"PAID123"</code> or <code className="bg-gray-100 px-1 rounded">"24707"</code> for ✅ paid status</li>
              <li>Use any other ID to see ❌ payment required message</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

// Main App Component
const PaymentQRSystem = () => {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'generate', 'scan'

  const renderHomeScreen = () => (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md text-center">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">🎓 Student Payment System</h1>
          <p className="text-gray-600">Generate or scan QR codes for payment verification</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => setCurrentView('generate')}
            className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg flex items-center justify-center"
          >
            <QrCode size={24} className="mr-3" />
            🎫 Generate My QR Code
          </button>

          <button
            onClick={() => setCurrentView('scan')}
            className="w-full bg-green-600 text-white py-4 px-6 rounded-lg hover:bg-green-700 transition-colors font-semibold text-lg flex items-center justify-center"
          >
            📱 Scan QR Code
          </button>
        </div>

        <div className="mt-8 border-t pt-6 text-xs text-gray-500">
          <p className="font-medium mb-2">📋 How it works:</p>
          <div className="text-left space-y-1">
            <p>1️⃣ <strong>Students:</strong> Generate QR code with your ID</p>
            <p>2️⃣ <strong>Staff:</strong> Scan QR code to verify payment status</p>
            <p>3️⃣ <strong>System:</strong> Shows payment status instantly</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {currentView === 'home' && renderHomeScreen()}
      {currentView === 'generate' && (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
          <QrGenerator onBack={() => setCurrentView('home')} />
        </div>
      )}
      {currentView === 'scan' && (
        <QrScanner onBack={() => setCurrentView('home')} />
      )}
    </div>
  );
};

export default PaymentQRSystem;