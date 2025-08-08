import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

function Security() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [securityLogs, setSecurityLogs] = useState([]);
  const [securitySettings, setSecuritySettings] = useState({
    loginAttempts: 5,
    passwordExpiry: 90,
    sessionTimeout: 30,
    twoFactorAuth: false,
    ipRestriction: false,
    allowedIPs: []
  });
  const [activeTab, setActiveTab] = useState('logs');
  const [saveStatus, setSaveStatus] = useState(null);

  // Fetch security logs and settings on component mount
  useEffect(() => {
    const fetchSecurityData = async () => {
      try {
        // TODO: Replace with actual API calls
        // Simulated API responses
        const mockLogs = [
          { 
            id: 1, 
            type: 'login',
            status: 'success',
            user: 'admin@auca.ac.rw',
            ipAddress: '192.168.1.100',
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            timestamp: '2025-06-04 09:15:22'
          },
          { 
            id: 2, 
            type: 'login',
            status: 'failed',
            user: 'unknown@example.com',
            ipAddress: '192.168.1.101',
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            timestamp: '2025-06-04 09:20:45'
          },
          { 
            id: 3, 
            type: 'password_reset',
            status: 'success',
            user: 'student@auca.ac.rw',
            ipAddress: '192.168.1.102',
            userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15',
            timestamp: '2025-06-04 10:05:18'
          },
          { 
            id: 4, 
            type: 'permission_change',
            status: 'success',
            user: 'admin@auca.ac.rw',
            ipAddress: '192.168.1.100',
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            timestamp: '2025-06-04 11:30:10'
          },
          { 
            id: 5, 
            type: 'login',
            status: 'failed',
            user: 'admin@auca.ac.rw',
            ipAddress: '192.168.1.200',
            userAgent: 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36',
            timestamp: '2025-06-04 12:45:33'
          },
        ];
        
        setTimeout(() => {
          setSecurityLogs(mockLogs);
          setLoading(false);
        }, 800); // Simulate network delay
      } catch (err) {
        console.error('Error fetching security data:', err);
        setError('Failed to load security data. Please try again later.');
        setLoading(false);
      }
    };

    fetchSecurityData();
  }, []);

  const handleSettingChange = (setting, value) => {
    setSecuritySettings({
      ...securitySettings,
      [setting]: value
    });
  };

  const handleSaveSettings = async () => {
    setSaveStatus('saving');
    
    try {
      // TODO: Replace with actual API call to save settings
      // Simulate API call
      setTimeout(() => {
        setSaveStatus('success');
        
        // Reset status after 3 seconds
        setTimeout(() => {
          setSaveStatus(null);
        }, 3000);
      }, 1000);
    } catch (err) {
      console.error('Error saving security settings:', err);
      setSaveStatus('error');
      
      // Reset status after 3 seconds
      setTimeout(() => {
        setSaveStatus(null);
      }, 3000);
    }
  };

  const handleAddIP = (e) => {
    e.preventDefault();
    const ipInput = document.getElementById('new-ip');
    const newIP = ipInput.value.trim();
    
    if (newIP && !securitySettings.allowedIPs.includes(newIP)) {
      setSecuritySettings({
        ...securitySettings,
        allowedIPs: [...securitySettings.allowedIPs, newIP]
      });
      ipInput.value = '';
    }
  };

  const handleRemoveIP = (ip) => {
    setSecuritySettings({
      ...securitySettings,
      allowedIPs: securitySettings.allowedIPs.filter(item => item !== ip)
    });
  };

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'success':
        return 'bg-green-200 text-green-800';
      case 'failed':
        return 'bg-red-200 text-red-800';
      case 'warning':
        return 'bg-yellow-200 text-yellow-800';
      default:
        return 'bg-gray-200 text-gray-800';
    }
  };

  const getTypeIconClass = (type) => {
    switch(type) {
      case 'login':
        return 'text-blue-500';
      case 'logout':
        return 'text-purple-500';
      case 'password_reset':
        return 'text-yellow-500';
      case 'permission_change':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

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
        <h2 className="text-xl font-semibold">{t('admin.security', 'Security')}</h2>
        
        {activeTab === 'settings' && (
          <div className="flex items-center">
            {saveStatus === 'saving' && (
              <span className="text-blue-500 mr-3 flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {t('admin.saving', 'Saving...')}
              </span>
            )}
            {saveStatus === 'success' && (
              <span className="text-green-500 mr-3 flex items-center">
                <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                {t('admin.saved', 'Saved!')}
              </span>
            )}
            {saveStatus === 'error' && (
              <span className="text-red-500 mr-3 flex items-center">
                <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
                {t('admin.error', 'Error!')}
              </span>
            )}
            <button 
              onClick={handleSaveSettings}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
              disabled={saveStatus === 'saving'}
            >
              {t('admin.save_settings', 'Save Settings')}
            </button>
          </div>
        )}
      </div>

      {/* Security Tabs */}
      <div className="mb-6">
        <ul className="flex border-b">
          <li className="-mb-px mr-1">
            <button 
              className={`inline-block py-2 px-4 font-semibold ${activeTab === 'logs' ? 'border-l border-t border-r rounded-t text-blue-700' : 'text-blue-500 hover:text-blue-800'}`}
              onClick={() => setActiveTab('logs')}
            >
              {t('admin.security_logs', 'Security Logs')}
            </button>
          </li>
          <li className="mr-1">
            <button 
              className={`inline-block py-2 px-4 font-semibold ${activeTab === 'settings' ? 'border-l border-t border-r rounded-t text-blue-700' : 'text-blue-500 hover:text-blue-800'}`}
              onClick={() => setActiveTab('settings')}
            >
              {t('admin.security_settings', 'Security Settings')}
            </button>
          </li>
          <li className="mr-1">
            <button 
              className={`inline-block py-2 px-4 font-semibold ${activeTab === 'threats' ? 'border-l border-t border-r rounded-t text-blue-700' : 'text-blue-500 hover:text-blue-800'}`}
              onClick={() => setActiveTab('threats')}
            >
              {t('admin.threat_monitoring', 'Threat Monitoring')}
            </button>
          </li>
        </ul>
      </div>

      {/* Security Logs */}
      {activeTab === 'logs' && (
        <div>
          <div className="mb-4 flex justify-between items-center">
            <h3 className="text-lg font-semibold">{t('admin.recent_security_events', 'Recent Security Events')}</h3>
            <div className="flex space-x-2">
              <select className="shadow border rounded py-1 px-2 text-gray-700 leading-tight focus:outline-none focus:shadow-outline">
                <option value="all">{t('admin.all_events', 'All Events')}</option>
                <option value="login">{t('admin.login_events', 'Login Events')}</option>
                <option value="failed">{t('admin.failed_attempts', 'Failed Attempts')}</option>
                <option value="password">{t('admin.password_changes', 'Password Changes')}</option>
                <option value="permission">{t('admin.permission_changes', 'Permission Changes')}</option>
              </select>
              <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-1 px-3 rounded flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                {t('admin.export', 'Export')}
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
              <thead>
                <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                  <th className="py-3 px-6 text-left">ID</th>
                  <th className="py-3 px-6 text-left">Type</th>
                  <th className="py-3 px-6 text-left">Status</th>
                  <th className="py-3 px-6 text-left">User</th>
                  <th className="py-3 px-6 text-left">IP Address</th>
                  <th className="py-3 px-6 text-left">Timestamp</th>
                  <th className="py-3 px-6 text-center">Details</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {securityLogs.map(log => (
                  <tr key={log.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-6 text-left">{log.id}</td>
                    <td className="py-3 px-6 text-left">
                      <div className="flex items-center">
                        <span className={`mr-2 ${getTypeIconClass(log.type)}`}>
                          {log.type === 'login' && (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                            </svg>
                          )}
                          {log.type === 'logout' && (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                          )}
                          {log.type === 'password_reset' && (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                            </svg>
                          )}
                          {log.type === 'permission_change' && (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                          )}
                        </span>
                        <span className="capitalize">{log.type.replace('_', ' ')}</span>
                      </div>
                    </td>
                    <td className="py-3 px-6 text-left">
                      <span className={`py-1 px-3 rounded-full text-xs ${getStatusBadgeClass(log.status)}`}>
                        {log.status}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-left">{log.user}</td>
                    <td className="py-3 px-6 text-left">{log.ipAddress}</td>
                    <td className="py-3 px-6 text-left">{log.timestamp}</td>
                    <td className="py-3 px-6 text-center">
                      <button className="transform hover:text-blue-500 hover:scale-110">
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
        </div>
      )}

      {/* Security Settings */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="bg-white border rounded-lg p-4">
            <h3 className="font-medium mb-4">{t('admin.authentication_settings', 'Authentication Settings')}</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="loginAttempts">
                  {t('admin.max_login_attempts', 'Maximum Login Attempts')}
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="loginAttempts"
                  type="number"
                  min="1"
                  max="10"
                  value={securitySettings.loginAttempts}
                  onChange={(e) => handleSettingChange('loginAttempts', parseInt(e.target.value))}
                />
                <p className="text-xs text-gray-500 mt-1">
                  {t('admin.login_attempts_description', 'Number of failed login attempts before account is temporarily locked.')}
                </p>
              </div>
              
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="passwordExpiry">
                  {t('admin.password_expiry', 'Password Expiry (days)')}
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="passwordExpiry"
                  type="number"
                  min="0"
                  max="365"
                  value={securitySettings.passwordExpiry}
                  onChange={(e) => handleSettingChange('passwordExpiry', parseInt(e.target.value))}
                />
                <p className="text-xs text-gray-500 mt-1">
                  {t('admin.password_expiry_description', 'Number of days before passwords expire. Set to 0 to disable expiry.')}
                </p>
              </div>
              
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="sessionTimeout">
                  {t('admin.session_timeout', 'Session Timeout (minutes)')}
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="sessionTimeout"
                  type="number"
                  min="5"
                  max="120"
                  value={securitySettings.sessionTimeout}
                  onChange={(e) => handleSettingChange('sessionTimeout', parseInt(e.target.value))}
                />
                <p className="text-xs text-gray-500 mt-1">
                  {t('admin.session_timeout_description', 'Time of inactivity before user is automatically logged out.')}
                </p>
              </div>
              
              <div className="flex items-center">
                <input
                  id="twoFactorAuth"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  checked={securitySettings.twoFactorAuth}
                  onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
                />
                <label htmlFor="twoFactorAuth" className="ml-2 block text-sm text-gray-900">
                  {t('admin.enable_two_factor', 'Enable Two-Factor Authentication')}
                </label>
              </div>
            </div>
          </div>
          
          <div className="bg-white border rounded-lg p-4">
            <h3 className="font-medium mb-4">{t('admin.ip_restriction', 'IP Restriction')}</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  id="ipRestriction"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  checked={securitySettings.ipRestriction}
                  onChange={(e) => handleSettingChange('ipRestriction', e.target.checked)}
                />
                <label htmlFor="ipRestriction" className="ml-2 block text-sm text-gray-900">
                  {t('admin.enable_ip_restriction', 'Enable IP Restriction')}
                </label>
              </div>
              
              {securitySettings.ipRestriction && (
                <div>
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    {t('admin.allowed_ips', 'Allowed IP Addresses')}
                  </label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {securitySettings.allowedIPs.map((ip, index) => (
                      <div key={index} className="bg-gray-100 px-3 py-1 rounded-full flex items-center">
                        <span className="text-sm">{ip}</span>
                        <button 
                          onClick={() => handleRemoveIP(ip)}
                          className="ml-2 text-red-500 hover:text-red-700"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                  <form onSubmit={handleAddIP} className="flex">
                    <input
                      id="new-ip"
                      type="text"
                      placeholder="192.168.1.1"
                      className="shadow appearance-none border rounded-l w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    />
                    <button
                      type="submit"
                      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-r"
                    >
                      {t('admin.add', 'Add')}
                    </button>
                  </form>
                  <p className="text-xs text-gray-500 mt-1">
                    {t('admin.ip_restriction_description', 'Only users from these IP addresses will be able to access the admin dashboard.')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Threat Monitoring */}
      {activeTab === 'threats' && (
        <div>
          <div className="mb-4">
            <h3 className="text-lg font-semibold">{t('admin.threat_monitoring', 'Threat Monitoring')}</h3>
            <p className="text-sm text-gray-600">
              {t('admin.threat_monitoring_description', 'Monitor and analyze potential security threats to the system.')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-white border rounded-lg p-4">
              <h4 className="font-medium mb-3">{t('admin.failed_login_attempts', 'Failed Login Attempts')}</h4>
              <div className="h-48 flex items-center justify-center bg-gray-50 border rounded">
                <div className="text-center">
                  <p className="text-gray-500 mb-2">{t('admin.chart_placeholder', 'Chart Visualization')}</p>
                  <p className="text-sm text-gray-400">
                    {t('admin.failed_login_chart_description', 'This would display a chart showing failed login attempts over time.')}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white border rounded-lg p-4">
              <h4 className="font-medium mb-3">{t('admin.suspicious_activities', 'Suspicious Activities')}</h4>
              <div className="space-y-2">
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span className="font-medium text-red-800">Multiple failed login attempts from IP 192.168.1.200</span>
                  </div>
                  <p className="text-sm text-red-700 mt-1 ml-7">5 attempts in the last hour</p>
                </div>
                
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span className="font-medium text-yellow-800">Unusual login time for user admin@auca.ac.rw</span>
                  </div>
                  <p className="text-sm text-yellow-700 mt-1 ml-7">Login at 02:15 AM from IP 192.168.1.100</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white border rounded-lg p-4">
            <h4 className="font-medium mb-3">{t('admin.security_recommendations', 'Security Recommendations')}</h4>
            <ul className="space-y-2">
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="font-medium">{t('admin.enable_two_factor_auth', 'Enable Two-Factor Authentication')}</p>
                  <p className="text-sm text-gray-600">{t('admin.two_factor_recommendation', 'Enhance security by requiring a second verification step during login.')}</p>
                </div>
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="font-medium">{t('admin.update_password_policy', 'Update Password Policy')}</p>
                  <p className="text-sm text-gray-600">{t('admin.password_policy_recommendation', 'Require stronger passwords with a minimum of 10 characters including uppercase, lowercase, numbers, and symbols.')}</p>
                </div>
              </li>
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="font-medium">{t('admin.regular_security_audits', 'Conduct Regular Security Audits')}</p>
                  <p className="text-sm text-gray-600">{t('admin.security_audit_recommendation', 'Schedule regular security audits to identify and address potential vulnerabilities.')}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default Security;
