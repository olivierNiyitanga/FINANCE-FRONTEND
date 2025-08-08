import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

// Admin Dashboard Components
import UserManagement from '../components/dashboard/UserManagement';
import ServiceManagement from '../components/dashboard/ServiceManagement';
import PaymentProcessing from '../components/dashboard/PaymentProcessing';
import SystemSettings from '../components/dashboard/SystemSettings';
import Analytics from '../components/dashboard/Analytics';
import ContentManagement from '../components/dashboard/ContentManagement';
import Security from '../components/dashboard/Security';
import ExamPermitGenerator from '../components/dashboard/ExamPermitGenerator';


function AdminDashboard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('users');
  const [adminData, setAdminData] = useState({
    name: 'Admin User',
    role: 'Super Admin',
    lastLogin: new Date().toLocaleString(),
  });

  // Authentication check removed - dashboard now accessible without login
  useEffect(() => {
    // TODO: Fetch admin data from backend API
    // This would be replaced with an actual API call
    console.log('Admin dashboard loaded - no authentication required');
  }, []);

  const handleLogout = () => {
    // Clear authentication data (keeping for future use)
    localStorage.removeItem('adminAuthToken');
    navigate('/admin-login');
  };

  // Render the active tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case 'users':
        return <UserManagement />;
      case 'services':
        return <ServiceManagement />;
      case 'payments':
        return <PaymentProcessing />;
      case 'settings':
        return <SystemSettings />;
      case 'analytics':
        return <Analytics />;
      case 'content':
        return <ContentManagement />;
      case 'security':
        return <Security />;
       case 'exam-permits':
        return <ExamPermitGenerator />;

      default:
        return <UserManagement />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-blue-800 text-white">
        <div className="p-4 border-b border-blue-700">
          <h2 className="text-xl font-bold">AUCAFMS Admin</h2>
        </div>
        <div className="p-4 border-b border-blue-700">
          <p className="text-sm">{adminData.name}</p>
          <p className="text-xs text-blue-300">{adminData.role}</p>
        </div>
        <nav className="mt-4">
          <ul>
            <li>
              <button
                onClick={() => setActiveTab('users')}
                className={`w-full text-left p-3 ${activeTab === 'users' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
              >
                {t('admin.user_management', 'User Management')}
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('services')}
                className={`w-full text-left p-3 ${activeTab === 'services' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
              >
                {t('admin.service_management', 'Service Management')}
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('payments')}
                className={`w-full text-left p-3 ${activeTab === 'payments' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
              >
                {t('admin.payment_processing', 'Payment Processing')}
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full text-left p-3 ${activeTab === 'settings' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
              >
                {t('admin.system_settings', 'System Settings')}
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`w-full text-left p-3 ${activeTab === 'analytics' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
              >
                {t('admin.analytics', 'Analytics & Reporting')}
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('content')}
                className={`w-full text-left p-3 ${activeTab === 'content' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
              >
                {t('admin.content', 'Content Management')}
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('security')}
                className={`w-full text-left p-3 ${activeTab === 'security' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
              >
                {t('admin.security', 'Security')}
              </button>
            </li>
            <li>
                <button
                  onClick={() => setActiveTab('exam-permits')}
                  className={`w-full text-left p-3 ${activeTab === 'exam-permits' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
                >
                  Exam Permit Generator
                </button>
              </li>

            <li className="mt-8">
              <button
                onClick={handleLogout}
                className="w-full text-left p-3 text-red-300 hover:bg-blue-700"
              >
                {t('admin.logout', 'Logout')}
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <header className="bg-white shadow-sm">
          <div className="px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">
              {activeTab === 'users' && t('admin.user_management', 'User Management')}
              {activeTab === 'services' && t('admin.service_management', 'Service Management')}
              {activeTab === 'payments' && t('admin.payment_processing', 'Payment Processing')}
              {activeTab === 'settings' && t('admin.system_settings', 'System Settings')}
              {activeTab === 'analytics' && t('admin.analytics', 'Analytics & Reporting')}
              {activeTab === 'content' && t('admin.content', 'Content Management')}
              {activeTab === 'security' && t('admin.security', 'Security')}
            </h1>
            <div className="text-sm text-gray-600">
              {t('admin.last_login', 'Last login')}: {adminData.lastLogin}
            </div>
          </div>
        </header>

        <main className="p-6">
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;