import React, { useState } from 'react';
import { 
  GraduationCap, 
  CreditCard, 
  FileText, 
  Settings, 
  Bell, 
  Search,
  ArrowUp,
  ArrowDown,
  Calendar,
  BookOpen,
  Receipt,
  HelpCircle,
  User,
  LogOut,
  Menu,
  X,
  Home
} from 'lucide-react';

// Mock translation function for demo
const t = (key) => {
  const translations = {
    'Dashboard': 'Dashboard',
    'Payment': 'Payment',
    'Academic records': 'Academic Records',
    'Settings': 'Settings',
    'Make Payment': 'Make Payment',
    'Payment History': 'Payment History',
    'Contract Statement': 'Contract Statement',
    'Print Receipt': 'Print Receipt',
    'Support': 'Support',
    'Student Financial Dashboard': 'Student Financial Dashboard',
    'Overview of your academic financial status': 'Overview of your academic financial status',
    'TOTAL FEES': 'TOTAL FEES',
    'AMOUNT PAID': 'AMOUNT PAID',
    'BALANCE DUE': 'BALANCE DUE',
    'Academic Year': 'Academic Year',
    'Last payment': 'Last payment',
    'Next deadline': 'Next deadline',
    'Student Portal': 'Student Portal',
    'Logout': 'Logout',
    'View Contract': 'View Contract',
    'Get Support': 'Get Support',
    'Recent Payment History': 'Recent Payment History',
    'Your latest payment transactions': 'Your latest payment transactions',
    'Date': 'Date',
    'Transaction ID': 'Transaction ID',
    'Description': 'Description',
    'Amount': 'Amount',
    'Status': 'Status',
    'Action': 'Action',
    'Paid': 'Paid',
    'Pending': 'Pending',
    'View Receipt': 'View Receipt',
    'View All Payment History': 'View All Payment History'
  };
  return translations[key] || key;
};

// Student Dashboard Component
const StudentDashboard = () => {
  // Mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeNavItem, setActiveNavItem] = useState('dashboard');
  
  // Mock data for student dashboard
  const financialSummary = {
    totalFees: 'RWF 782,388',
    amountPaid: 'RWF 341,000',
    balanceDue: 'RWF 441,388',
    academicYear: '2024-2025',
    lastPayment: 'Nov 31, 2024',
    nextDeadline: 'Dec 15, 2024'
  };
  
  const paymentHistoryData = [
    { 
      date: '31/10/2024 14:23', 
      transactionId: 'TXN-284901', 
      description: 'Tuition Payment', 
      amount: 'RWF 341,000', 
      status: 'paid' 
    },
    { 
      date: '15/09/2024 09:12', 
      transactionId: 'TXN-239871', 
      description: 'Registration Fee', 
      amount: 'RWF 35,000', 
      status: 'paid' 
    },
    { 
      date: '05/09/2024 11:45', 
      transactionId: 'TXN-235590', 
      description: 'Library Fee', 
      amount: 'RWF 15,000', 
      status: 'paid' 
    }
  ];

  // Navigation items with their routes
  const navigationItems = [
    {
      key: 'dashboard',
      label: t('Dashboard'),
      icon: Home,
      route: '/student-dashboard',
      description: 'Overview and summary'
    },
    {
      key: 'make-payment',
      label: t('Make Payment'),
      icon: CreditCard,
      route: '/make-payment',
      description: 'Pay your fees'
    },
    {
      key: 'payment-history',
      label: t('Payment History'),
      icon: Calendar,
      route: '/payment-history',
      description: 'View past transactions'
    },
    {
      key: 'contracts',
      label: t('Contract Statement'),
      icon: FileText,
      route: '/contracts',
      description: 'Academic contracts'
    },
    {
      key: 'receipt',
      label: t('Print Receipt'),
      icon: Receipt,
      route: '/print-receipt',
      description: 'Download receipts'
    },
    {
      key: 'academic-records',
      label: t('Academic records'),
      icon: BookOpen,
      route: '/academic-records',
      description: 'Academic information'
    },
    {
      key: 'support',
      label: t('Support'),
      icon: HelpCircle,
      route: '/support',
      description: 'Get help and support'
    }
  ];

  // Handle navigation - In your real app, you would use navigate() from react-router-dom here
  const handleNavigation = (route, key) => {
    setActiveNavItem(key);
    setIsMobileMenuOpen(false);
    // In your real implementation, add: navigate(route);
    console.log(`Navigating to: ${route}`);
  };

  // Handle logout
  const handleLogout = () => {
    // Add your logout logic here
    console.log('Logging out...');
    // In your real implementation, add: navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 transition-colors"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <div className="flex items-center ml-2 md:ml-0">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900">AUCAFMS</h1>
              </div>
            </div>
            
            {/* Header Actions */}
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="hidden md:block relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
              
              {/* Notifications */}
              <button className="p-2 text-gray-400 hover:text-gray-500 relative hover:bg-gray-100 rounded-lg transition-colors">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                  3
                </span>
              </button>
              
              {/* User Menu */}
              <div className="relative">
                <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                    <User size={16} className="text-white" />
                  </div>
                  <div className="hidden md:block text-left">
                    <div className="text-sm font-medium text-gray-900">John Doe</div>
                    <div className="text-xs text-gray-500">Student ID: STU2024001</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex relative">
        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={`
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0 transition-transform duration-300 ease-in-out
          fixed md:static inset-y-0 left-0 z-30
          w-72 bg-white shadow-xl md:shadow-none border-r border-gray-200
          flex flex-col
        `}>
          {/* Sidebar Header */}
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mr-3">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">{t('Student Portal')}</h2>
                <p className="text-sm text-gray-600">Welcome back, John!</p>
              </div>
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navigationItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeNavItem === item.key;
              
              return (
                <button
                  key={item.key}
                  onClick={() => handleNavigation(item.route, item.key)}
                  className={`
                    group flex items-center w-full px-4 py-3 text-left rounded-xl transition-all duration-200
                    ${isActive 
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg transform scale-[1.02]' 
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 hover:scale-[1.01]'
                    }
                  `}
                >
                  <div className={`
                    p-2 rounded-lg mr-3 transition-colors
                    ${isActive 
                      ? 'bg-white bg-opacity-20' 
                      : 'bg-gray-100 group-hover:bg-gray-200'
                    }
                  `}>
                    <IconComponent className="flex-shrink-0" size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium">{item.label}</div>
                    <div className={`text-xs mt-1 ${
                      isActive ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {item.description}
                    </div>
                  </div>
                  {isActive && (
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  )}
                </button>
              );
            })}
          </nav>
          
          {/* Sidebar Footer */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <button
              onClick={() => handleNavigation('/settings', 'settings')}
              className={`
                flex items-center w-full px-4 py-3 text-left rounded-xl transition-all duration-200 mb-2
                ${activeNavItem === 'settings'
                  ? 'bg-gray-200 text-gray-900'
                  : 'text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                }
              `}
            >
              <Settings className="mr-3 flex-shrink-0" size={18} />
              <span className="font-medium">{t('Settings')}</span>
            </button>
            
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-4 py-3 text-left rounded-xl text-red-600 hover:bg-red-50 hover:text-red-700 transition-all duration-200"
            >
              <LogOut className="mr-3 flex-shrink-0" size={18} />
              <span className="font-medium">{t('Logout')}</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 overflow-auto bg-gray-50">
          <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">{t('Student Financial Dashboard')}</h2>
                  <p className="text-gray-600 mt-2">{t('Overview of your academic financial status')}</p>
                </div>
                <div className="hidden md:flex items-center space-x-3">
                  <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    Export Report
                  </button>
                  <button 
                    onClick={() => handleNavigation('/make-payment', 'make-payment')}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Make Payment
                  </button>
                </div>
              </div>
            </div>
            
            {/* Financial Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-all duration-200 hover:scale-[1.02]">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{t('TOTAL FEES')}</h3>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{financialSummary.totalFees}</p>
                    <p className="text-sm text-gray-500 mt-2 flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {t('Academic Year')} {financialSummary.academicYear}
                    </p>
                  </div>
                  <div className="p-4 bg-blue-100 rounded-2xl">
                    <BookOpen className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-all duration-200 hover:scale-[1.02]">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{t('AMOUNT PAID')}</h3>
                    <p className="text-3xl font-bold text-green-600 mt-2">{financialSummary.amountPaid}</p>
                    <p className="text-sm text-gray-500 mt-2">{t('Last payment')}: {financialSummary.lastPayment}</p>
                  </div>
                  <div className="p-4 bg-green-100 rounded-2xl">
                    <CreditCard className="w-8 h-8 text-green-600" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-all duration-200 hover:scale-[1.02]">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{t('BALANCE DUE')}</h3>
                    <p className="text-3xl font-bold text-red-600 mt-2">{financialSummary.balanceDue}</p>
                    <p className="text-sm text-gray-500 mt-2">{t('Next deadline')}: {financialSummary.nextDeadline}</p>
                  </div>
                  <div className="p-4 bg-red-100 rounded-2xl">
                    <Calendar className="w-8 h-8 text-red-600" />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <button 
                onClick={() => handleNavigation('/make-payment', 'make-payment')}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white p-6 rounded-xl transition-all duration-200 flex items-center space-x-3 hover:scale-[1.02] shadow-lg"
              >
                <CreditCard size={24} />
                <span className="font-semibold">{t('Make Payment')}</span>
              </button>
              
              <button 
                onClick={() => handleNavigation('/contracts', 'contracts')}
                className="bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white p-6 rounded-xl transition-all duration-200 flex items-center space-x-3 hover:scale-[1.02] shadow-lg"
              >
                <FileText size={24} />
                <span className="font-semibold">{t('View Contract')}</span>
              </button>
              
              <button 
                onClick={() => handleNavigation('/print-receipt', 'receipt')}
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white p-6 rounded-xl transition-all duration-200 flex items-center space-x-3 hover:scale-[1.02] shadow-lg"
              >
                <Receipt size={24} />
                <span className="font-semibold">{t('Print Receipt')}</span>
              </button>
              
              <button 
                onClick={() => handleNavigation('/support', 'support')}
                className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white p-6 rounded-xl transition-all duration-200 flex items-center space-x-3 hover:scale-[1.02] shadow-lg"
              >
                <HelpCircle size={24} />
                <span className="font-semibold">{t('Get Support')}</span>
              </button>
            </div>
            
            {/* Payment History Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="border-b border-gray-200 p-6 bg-gradient-to-r from-gray-50 to-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{t('Recent Payment History')}</h3>
                    <p className="text-gray-600 text-sm mt-1">{t('Your latest payment transactions')}</p>
                  </div>
                  <button 
                    onClick={() => handleNavigation('/payment-history', 'payment-history')}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                  >
                    View All
                  </button>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        {t('Date')}
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        {t('Transaction ID')}
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        {t('Description')}
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        {t('Amount')}
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        {t('Status')}
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        {t('Action')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {paymentHistoryData.map((payment, index) => (
                      <tr key={index} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                            {payment.date}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900 bg-gray-50 rounded">
                          {payment.transactionId}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                          {payment.description}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                          {payment.amount}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            payment.status === 'paid' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {payment.status === 'paid' ? t('Paid') : t('Pending')}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs transition-colors duration-200 font-medium">
                            {t('View Receipt')}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;