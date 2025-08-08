import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

function SystemSettings() {
  const { t } = useTranslation();
  const [settings, setSettings] = useState({
    general: {
      siteName: 'Adventist University of Central Africa',
      siteDescription: 'Financial Management System',
      contactEmail: 'info@auca.ac.rw',
      contactPhone: '+250 788 123 456',
      address: 'P.O. Box 2461 Kigali, Rwanda'
    },
    appearance: {
      primaryColor: '#1e40af',
      secondaryColor: '#3b82f6',
      logo: '/logo.png',
      favicon: '/favicon.ico',
      theme: 'light'
    },
    localization: {
      defaultLanguage: 'en',
      availableLanguages: ['en', 'fr', 'rw'],
      dateFormat: 'DD/MM/YYYY',
      timeFormat: '24h',
      timezone: 'Africa/Kigali'
    },
    security: {
      sessionTimeout: '30',
      passwordPolicy: 'medium',
      twoFactorAuth: 'disabled',
      loginAttempts: '5'
    },
    notifications: {
      emailNotifications: 'enabled',
      smsNotifications: 'disabled',
      paymentReminders: 'enabled',
      systemUpdates: 'enabled'
    }
  });
  
  const [activeTab, setActiveTab] = useState('general');
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState(null);

  // Fetch settings on component mount
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        // TODO: Replace with actual API call
        // Simulated API delay
        setTimeout(() => {
          // Settings are already initialized in state
          setLoading(false);
        }, 800);
      } catch (err) {
        console.error('Error fetching settings:', err);
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const handleInputChange = (category, setting, value) => {
    setSettings({
      ...settings,
      [category]: {
        ...settings[category],
        [setting]: value
      }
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
      console.error('Error saving settings:', err);
      setSaveStatus('error');
      
      // Reset status after 3 seconds
      setTimeout(() => {
        setSaveStatus(null);
      }, 3000);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>;
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">{t('admin.system_settings', 'System Settings')}</h2>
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
      </div>

      {/* Settings Tabs */}
      <div className="mb-6">
        <ul className="flex border-b">
          <li className="-mb-px mr-1">
            <button 
              className={`inline-block py-2 px-4 font-semibold ${activeTab === 'general' ? 'border-l border-t border-r rounded-t text-blue-700' : 'text-blue-500 hover:text-blue-800'}`}
              onClick={() => setActiveTab('general')}
            >
              {t('admin.general', 'General')}
            </button>
          </li>
          <li className="mr-1">
            <button 
              className={`inline-block py-2 px-4 font-semibold ${activeTab === 'appearance' ? 'border-l border-t border-r rounded-t text-blue-700' : 'text-blue-500 hover:text-blue-800'}`}
              onClick={() => setActiveTab('appearance')}
            >
              {t('admin.appearance', 'Appearance')}
            </button>
          </li>
          <li className="mr-1">
            <button 
              className={`inline-block py-2 px-4 font-semibold ${activeTab === 'localization' ? 'border-l border-t border-r rounded-t text-blue-700' : 'text-blue-500 hover:text-blue-800'}`}
              onClick={() => setActiveTab('localization')}
            >
              {t('admin.localization', 'Localization')}
            </button>
          </li>
          <li className="mr-1">
            <button 
              className={`inline-block py-2 px-4 font-semibold ${activeTab === 'security' ? 'border-l border-t border-r rounded-t text-blue-700' : 'text-blue-500 hover:text-blue-800'}`}
              onClick={() => setActiveTab('security')}
            >
              {t('admin.security', 'Security')}
            </button>
          </li>
          <li className="mr-1">
            <button 
              className={`inline-block py-2 px-4 font-semibold ${activeTab === 'notifications' ? 'border-l border-t border-r rounded-t text-blue-700' : 'text-blue-500 hover:text-blue-800'}`}
              onClick={() => setActiveTab('notifications')}
            >
              {t('admin.notifications', 'Notifications')}
            </button>
          </li>
        </ul>
      </div>

      {/* General Settings */}
      {activeTab === 'general' && (
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="siteName">
              {t('admin.site_name', 'Site Name')}
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="siteName"
              type="text"
              value={settings.general.siteName}
              onChange={(e) => handleInputChange('general', 'siteName', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="siteDescription">
              {t('admin.site_description', 'Site Description')}
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="siteDescription"
              type="text"
              value={settings.general.siteDescription}
              onChange={(e) => handleInputChange('general', 'siteDescription', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="contactEmail">
              {t('admin.contact_email', 'Contact Email')}
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="contactEmail"
              type="email"
              value={settings.general.contactEmail}
              onChange={(e) => handleInputChange('general', 'contactEmail', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="contactPhone">
              {t('admin.contact_phone', 'Contact Phone')}
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="contactPhone"
              type="text"
              value={settings.general.contactPhone}
              onChange={(e) => handleInputChange('general', 'contactPhone', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="address">
              {t('admin.address', 'Address')}
            </label>
            <textarea
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="address"
              rows="3"
              value={settings.general.address}
              onChange={(e) => handleInputChange('general', 'address', e.target.value)}
            ></textarea>
          </div>
        </div>
      )}

      {/* Appearance Settings */}
      {activeTab === 'appearance' && (
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="primaryColor">
              {t('admin.primary_color', 'Primary Color')}
            </label>
            <div className="flex items-center">
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="primaryColor"
                type="text"
                value={settings.appearance.primaryColor}
                onChange={(e) => handleInputChange('appearance', 'primaryColor', e.target.value)}
              />
              <input
                type="color"
                value={settings.appearance.primaryColor}
                onChange={(e) => handleInputChange('appearance', 'primaryColor', e.target.value)}
                className="ml-2 h-10 w-10 border rounded"
              />
            </div>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="secondaryColor">
              {t('admin.secondary_color', 'Secondary Color')}
            </label>
            <div className="flex items-center">
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="secondaryColor"
                type="text"
                value={settings.appearance.secondaryColor}
                onChange={(e) => handleInputChange('appearance', 'secondaryColor', e.target.value)}
              />
              <input
                type="color"
                value={settings.appearance.secondaryColor}
                onChange={(e) => handleInputChange('appearance', 'secondaryColor', e.target.value)}
                className="ml-2 h-10 w-10 border rounded"
              />
            </div>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="logo">
              {t('admin.logo', 'Logo')}
            </label>
            <div className="flex items-center">
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="logo"
                type="text"
                value={settings.appearance.logo}
                onChange={(e) => handleInputChange('appearance', 'logo', e.target.value)}
              />
              <button className="ml-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded">
                {t('admin.upload', 'Upload')}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="favicon">
              {t('admin.favicon', 'Favicon')}
            </label>
            <div className="flex items-center">
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="favicon"
                type="text"
                value={settings.appearance.favicon}
                onChange={(e) => handleInputChange('appearance', 'favicon', e.target.value)}
              />
              <button className="ml-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded">
                {t('admin.upload', 'Upload')}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="theme">
              {t('admin.theme', 'Theme')}
            </label>
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="theme"
              value={settings.appearance.theme}
              onChange={(e) => handleInputChange('appearance', 'theme', e.target.value)}
            >
              <option value="light">{t('admin.theme_light', 'Light')}</option>
              <option value="dark">{t('admin.theme_dark', 'Dark')}</option>
              <option value="system">{t('admin.theme_system', 'System Default')}</option>
            </select>
          </div>
        </div>
      )}

      {/* Localization Settings */}
      {activeTab === 'localization' && (
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="defaultLanguage">
              {t('admin.default_language', 'Default Language')}
            </label>
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="defaultLanguage"
              value={settings.localization.defaultLanguage}
              onChange={(e) => handleInputChange('localization', 'defaultLanguage', e.target.value)}
            >
              <option value="en">{t('admin.language_english', 'English')}</option>
              <option value="fr">{t('admin.language_french', 'French')}</option>
              <option value="rw">{t('admin.language_kinyarwanda', 'Kinyarwanda')}</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">
              {t('admin.available_languages', 'Available Languages')}
            </label>
            <div className="space-y-2">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="lang-en"
                  checked={settings.localization.availableLanguages.includes('en')}
                  onChange={(e) => {
                    const newLangs = e.target.checked 
                      ? [...settings.localization.availableLanguages, 'en'] 
                      : settings.localization.availableLanguages.filter(l => l !== 'en');
                    handleInputChange('localization', 'availableLanguages', newLangs);
                  }}
                  className="mr-2"
                />
                <label htmlFor="lang-en">{t('admin.language_english', 'English')}</label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="lang-fr"
                  checked={settings.localization.availableLanguages.includes('fr')}
                  onChange={(e) => {
                    const newLangs = e.target.checked 
                      ? [...settings.localization.availableLanguages, 'fr'] 
                      : settings.localization.availableLanguages.filter(l => l !== 'fr');
                    handleInputChange('localization', 'availableLanguages', newLangs);
                  }}
                  className="mr-2"
                />
                <label htmlFor="lang-fr">{t('admin.language_french', 'French')}</label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="lang-rw"
                  checked={settings.localization.availableLanguages.includes('rw')}
                  onChange={(e) => {
                    const newLangs = e.target.checked 
                      ? [...settings.localization.availableLanguages, 'rw'] 
                      : settings.localization.availableLanguages.filter(l => l !== 'rw');
                    handleInputChange('localization', 'availableLanguages', newLangs);
                  }}
                  className="mr-2"
                />
                <label htmlFor="lang-rw">{t('admin.language_kinyarwanda', 'Kinyarwanda')}</label>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="dateFormat">
              {t('admin.date_format', 'Date Format')}
            </label>
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="dateFormat"
              value={settings.localization.dateFormat}
              onChange={(e) => handleInputChange('localization', 'dateFormat', e.target.value)}
            >
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="timeFormat">
              {t('admin.time_format', 'Time Format')}
            </label>
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="timeFormat"
              value={settings.localization.timeFormat}
              onChange={(e) => handleInputChange('localization', 'timeFormat', e.target.value)}
            >
              <option value="12h">12-hour (AM/PM)</option>
              <option value="24h">24-hour</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="timezone">
              {t('admin.timezone', 'Timezone')}
            </label>
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="timezone"
              value={settings.localization.timezone}
              onChange={(e) => handleInputChange('localization', 'timezone', e.target.value)}
            >
              <option value="Africa/Kigali">Africa/Kigali (GMT+2)</option>
              <option value="UTC">UTC</option>
              <option value="Europe/London">Europe/London (GMT)</option>
              <option value="America/New_York">America/New_York (GMT-5)</option>
            </select>
          </div>
        </div>
      )}

      {/* Security Settings */}
      {activeTab === 'security' && (
        <div className="space-y-4">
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
              value={settings.security.sessionTimeout}
              onChange={(e) => handleInputChange('security', 'sessionTimeout', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="passwordPolicy">
              {t('admin.password_policy', 'Password Policy')}
            </label>
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="passwordPolicy"
              value={settings.security.passwordPolicy}
              onChange={(e) => handleInputChange('security', 'passwordPolicy', e.target.value)}
            >
              <option value="low">{t('admin.password_policy_low', 'Low - Minimum 6 characters')}</option>
              <option value="medium">{t('admin.password_policy_medium', 'Medium - Minimum 8 characters, including numbers')}</option>
              <option value="high">{t('admin.password_policy_high', 'High - Minimum 10 characters, including uppercase, lowercase, numbers, and symbols')}</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="twoFactorAuth">
              {t('admin.two_factor_auth', 'Two-Factor Authentication')}
            </label>
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="twoFactorAuth"
              value={settings.security.twoFactorAuth}
              onChange={(e) => handleInputChange('security', 'twoFactorAuth', e.target.value)}
            >
              <option value="disabled">{t('admin.disabled', 'Disabled')}</option>
              <option value="optional">{t('admin.optional', 'Optional')}</option>
              <option value="required">{t('admin.required', 'Required')}</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="loginAttempts">
              {t('admin.login_attempts', 'Maximum Login Attempts')}
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="loginAttempts"
              type="number"
              min="3"
              max="10"
              value={settings.security.loginAttempts}
              onChange={(e) => handleInputChange('security', 'loginAttempts', e.target.value)}
            />
          </div>
        </div>
      )}

      {/* Notification Settings */}
      {activeTab === 'notifications' && (
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="emailNotifications">
              {t('admin.email_notifications', 'Email Notifications')}
            </label>
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="emailNotifications"
              value={settings.notifications.emailNotifications}
              onChange={(e) => handleInputChange('notifications', 'emailNotifications', e.target.value)}
            >
              <option value="enabled">{t('admin.enabled', 'Enabled')}</option>
              <option value="disabled">{t('admin.disabled', 'Disabled')}</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="smsNotifications">
              {t('admin.sms_notifications', 'SMS Notifications')}
            </label>
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="smsNotifications"
              value={settings.notifications.smsNotifications}
              onChange={(e) => handleInputChange('notifications', 'smsNotifications', e.target.value)}
            >
              <option value="enabled">{t('admin.enabled', 'Enabled')}</option>
              <option value="disabled">{t('admin.disabled', 'Disabled')}</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="paymentReminders">
              {t('admin.payment_reminders', 'Payment Reminders')}
            </label>
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="paymentReminders"
              value={settings.notifications.paymentReminders}
              onChange={(e) => handleInputChange('notifications', 'paymentReminders', e.target.value)}
            >
              <option value="enabled">{t('admin.enabled', 'Enabled')}</option>
              <option value="disabled">{t('admin.disabled', 'Disabled')}</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="systemUpdates">
              {t('admin.system_updates', 'System Updates')}
            </label>
            <select
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="systemUpdates"
              value={settings.notifications.systemUpdates}
              onChange={(e) => handleInputChange('notifications', 'systemUpdates', e.target.value)}
            >
              <option value="enabled">{t('admin.enabled', 'Enabled')}</option>
              <option value="disabled">{t('admin.disabled', 'Disabled')}</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}

export default SystemSettings;
