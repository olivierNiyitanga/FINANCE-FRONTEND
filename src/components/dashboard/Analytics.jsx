import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

function Analytics() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [dateRange, setDateRange] = useState('month');
  const [customStartDate, setCustomStartDate] = useState('');
  const [customEndDate, setCustomEndDate] = useState('');

  // Fetch analytics data on component mount and when date range changes
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      setLoading(true);
      try {
        // TODO: Replace with actual API call
        // Simulated API response
        const mockData = {
          payments: {
            total: 4250000,
            count: 85,
            byService: [
              { name: 'Tuition', amount: 3750000, count: 25 },
              { name: 'Registration', amount: 250000, count: 25 },
              { name: 'Library Fines', amount: 50000, count: 20 },
              { name: 'Transcript', amount: 200000, count: 15 }
            ],
            byMethod: [
              { name: 'Mobile Money', amount: 2500000, count: 50 },
              { name: 'Bank Transfer', amount: 1500000, count: 20 },
              { name: 'Cash', amount: 250000, count: 15 }
            ],
            byStatus: [
              { status: 'completed', count: 70 },
              { status: 'pending', count: 10 },
              { status: 'failed', count: 5 }
            ],
            trend: [
              { date: '2025-05-01', amount: 500000 },
              { date: '2025-05-08', amount: 750000 },
              { date: '2025-05-15', amount: 1000000 },
              { date: '2025-05-22', amount: 1250000 },
              { date: '2025-05-29', amount: 750000 }
            ]
          },
          users: {
            total: 1250,
            active: 1050,
            inactive: 200,
            byRole: [
              { role: 'student', count: 1150 },
              { role: 'staff', count: 80 },
              { role: 'admin', count: 20 }
            ],
            newUsers: [
              { date: '2025-05-01', count: 15 },
              { date: '2025-05-08', count: 22 },
              { date: '2025-05-15', count: 18 },
              { date: '2025-05-22', count: 25 },
              { date: '2025-05-29', count: 10 }
            ]
          },
          services: {
            total: 12,
            active: 10,
            inactive: 2,
            mostUsed: [
              { name: 'Tuition Payment', count: 25 },
              { name: 'Registration', count: 25 },
              { name: 'Library Services', count: 20 },
              { name: 'Transcript Request', count: 15 },
              { name: 'ID Card Replacement', count: 10 }
            ]
          }
        };
        
        setTimeout(() => {
          setAnalyticsData(mockData);
          setLoading(false);
        }, 800); // Simulate network delay
      } catch (err) {
        console.error('Error fetching analytics data:', err);
        setError('Failed to load analytics data. Please try again later.');
        setLoading(false);
      }
    };

    fetchAnalyticsData();
  }, [dateRange, customStartDate, customEndDate]);

  const handleDateRangeChange = (e) => {
    setDateRange(e.target.value);
  };

  const handleCustomDateChange = (e) => {
    const { name, value } = e.target;
    if (name === 'startDate') {
      setCustomStartDate(value);
    } else if (name === 'endDate') {
      setCustomEndDate(value);
    }
  };

  const handleApplyCustomDates = () => {
    // This would trigger the useEffect to fetch data with custom date range
    console.log('Applying custom date range:', customStartDate, 'to', customEndDate);
    // The useEffect will handle the data fetching
  };

  // Helper function to format currency
  const formatCurrency = (amount) => {
    return amount.toLocaleString() + ' RWF';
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
        <h2 className="text-xl font-semibold">{t('admin.analytics_reporting', 'Analytics & Reporting')}</h2>
        
        {/* Date Range Selector */}
        <div className="flex items-center space-x-4">
          <select
            className="shadow border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={dateRange}
            onChange={handleDateRangeChange}
          >
            <option value="today">{t('admin.today', 'Today')}</option>
            <option value="week">{t('admin.this_week', 'This Week')}</option>
            <option value="month">{t('admin.this_month', 'This Month')}</option>
            <option value="quarter">{t('admin.this_quarter', 'This Quarter')}</option>
            <option value="year">{t('admin.this_year', 'This Year')}</option>
            <option value="custom">{t('admin.custom_range', 'Custom Range')}</option>
          </select>
          
          {dateRange === 'custom' && (
            <div className="flex items-center space-x-2">
              <input
                type="date"
                name="startDate"
                value={customStartDate}
                onChange={handleCustomDateChange}
                className="shadow border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
              <span>-</span>
              <input
                type="date"
                name="endDate"
                value={customEndDate}
                onChange={handleCustomDateChange}
                className="shadow border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              />
              <button
                onClick={handleApplyCustomDates}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                {t('admin.apply', 'Apply')}
              </button>
            </div>
          )}
          
          <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            {t('admin.export', 'Export')}
          </button>
        </div>
      </div>

      {/* Dashboard Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-blue-500">{t('admin.total_payments', 'Total Payments')}</h3>
          <p className="text-2xl font-bold">{formatCurrency(analyticsData.payments.total)}</p>
          <p className="text-sm text-gray-500">{analyticsData.payments.count} transactions</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-green-500">{t('admin.active_users', 'Active Users')}</h3>
          <p className="text-2xl font-bold">{analyticsData.users.active}</p>
          <p className="text-sm text-gray-500">out of {analyticsData.users.total} total users</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg shadow-sm">
          <h3 className="text-sm font-medium text-purple-500">{t('admin.active_services', 'Active Services')}</h3>
          <p className="text-2xl font-bold">{analyticsData.services.active}</p>
          <p className="text-sm text-gray-500">out of {analyticsData.services.total} total services</p>
        </div>
      </div>

      {/* Payment Analytics */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">{t('admin.payment_analytics', 'Payment Analytics')}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Payment by Service */}
          <div className="bg-white border rounded-lg p-4">
            <h4 className="font-medium mb-3">{t('admin.payments_by_service', 'Payments by Service')}</h4>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 text-sm leading-normal">
                    <th className="py-2 px-4 text-left">{t('admin.service', 'Service')}</th>
                    <th className="py-2 px-4 text-right">{t('admin.amount', 'Amount')}</th>
                    <th className="py-2 px-4 text-right">{t('admin.count', 'Count')}</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 text-sm">
                  {analyticsData.payments.byService.map((service, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="py-2 px-4 text-left">{service.name}</td>
                      <td className="py-2 px-4 text-right">{formatCurrency(service.amount)}</td>
                      <td className="py-2 px-4 text-right">{service.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Payment by Method */}
          <div className="bg-white border rounded-lg p-4">
            <h4 className="font-medium mb-3">{t('admin.payments_by_method', 'Payments by Method')}</h4>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 text-sm leading-normal">
                    <th className="py-2 px-4 text-left">{t('admin.method', 'Method')}</th>
                    <th className="py-2 px-4 text-right">{t('admin.amount', 'Amount')}</th>
                    <th className="py-2 px-4 text-right">{t('admin.count', 'Count')}</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 text-sm">
                  {analyticsData.payments.byMethod.map((method, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="py-2 px-4 text-left">{method.name}</td>
                      <td className="py-2 px-4 text-right">{formatCurrency(method.amount)}</td>
                      <td className="py-2 px-4 text-right">{method.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        {/* Payment Trend Chart (Placeholder) */}
        <div className="mt-6 bg-white border rounded-lg p-4">
          <h4 className="font-medium mb-3">{t('admin.payment_trends', 'Payment Trends')}</h4>
          <div className="h-64 flex items-center justify-center bg-gray-50 border rounded">
            <div className="text-center">
              <p className="text-gray-500 mb-2">{t('admin.chart_placeholder', 'Chart Visualization')}</p>
              <p className="text-sm text-gray-400">
                {t('admin.chart_description', 'This would display a line chart showing payment trends over time.')}
              </p>
              {/* In a real implementation, this would be a chart component */}
              <div className="mt-4 flex justify-center">
                <div className="flex items-end space-x-2 h-32">
                  {analyticsData.payments.trend.map((item, index) => (
                    <div key={index} className="flex flex-col items-center">
                      <div 
                        className="w-10 bg-blue-500 rounded-t" 
                        style={{ height: `${(item.amount / 1250000) * 100}px` }}
                      ></div>
                      <span className="text-xs mt-1">{item.date.split('-')[2]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Analytics */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">{t('admin.user_analytics', 'User Analytics')}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Users by Role */}
          <div className="bg-white border rounded-lg p-4">
            <h4 className="font-medium mb-3">{t('admin.users_by_role', 'Users by Role')}</h4>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white">
                <thead>
                  <tr className="bg-gray-100 text-gray-600 text-sm leading-normal">
                    <th className="py-2 px-4 text-left">{t('admin.role', 'Role')}</th>
                    <th className="py-2 px-4 text-right">{t('admin.count', 'Count')}</th>
                    <th className="py-2 px-4 text-right">{t('admin.percentage', 'Percentage')}</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 text-sm">
                  {analyticsData.users.byRole.map((role, index) => (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="py-2 px-4 text-left capitalize">{role.role}</td>
                      <td className="py-2 px-4 text-right">{role.count}</td>
                      <td className="py-2 px-4 text-right">
                        {((role.count / analyticsData.users.total) * 100).toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* New Users Chart (Placeholder) */}
          <div className="bg-white border rounded-lg p-4">
            <h4 className="font-medium mb-3">{t('admin.new_users', 'New Users')}</h4>
            <div className="h-48 flex items-center justify-center bg-gray-50 border rounded">
              <div className="text-center">
                <p className="text-gray-500 mb-2">{t('admin.chart_placeholder', 'Chart Visualization')}</p>
                <p className="text-sm text-gray-400">
                  {t('admin.new_users_description', 'This would display a bar chart showing new user registrations over time.')}
                </p>
                {/* In a real implementation, this would be a chart component */}
                <div className="mt-4 flex justify-center">
                  <div className="flex items-end space-x-2 h-24">
                    {analyticsData.users.newUsers.map((item, index) => (
                      <div key={index} className="flex flex-col items-center">
                        <div 
                          className="w-10 bg-green-500 rounded-t" 
                          style={{ height: `${(item.count / 25) * 100}px` }}
                        ></div>
                        <span className="text-xs mt-1">{item.date.split('-')[2]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Analytics */}
      <div>
        <h3 className="text-lg font-semibold mb-4">{t('admin.service_analytics', 'Service Analytics')}</h3>
        
        <div className="bg-white border rounded-lg p-4">
          <h4 className="font-medium mb-3">{t('admin.most_used_services', 'Most Used Services')}</h4>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
              <thead>
                <tr className="bg-gray-100 text-gray-600 text-sm leading-normal">
                  <th className="py-2 px-4 text-left">{t('admin.service', 'Service')}</th>
                  <th className="py-2 px-4 text-right">{t('admin.usage_count', 'Usage Count')}</th>
                  <th className="py-2 px-4 text-right">{t('admin.percentage', 'Percentage')}</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm">
                {analyticsData.services.mostUsed.map((service, index) => {
                  const totalUsage = analyticsData.services.mostUsed.reduce((sum, s) => sum + s.count, 0);
                  return (
                    <tr key={index} className="border-b border-gray-200">
                      <td className="py-2 px-4 text-left">{service.name}</td>
                      <td className="py-2 px-4 text-right">{service.count}</td>
                      <td className="py-2 px-4 text-right">
                        {((service.count / totalUsage) * 100).toFixed(1)}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Export Reports Section */}
      <div className="mt-8 p-4 border rounded-lg bg-gray-50">
        <h3 className="text-lg font-semibold mb-4">{t('admin.export_reports', 'Export Reports')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border rounded shadow flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {t('admin.payment_report', 'Payment Report')}
          </button>
          <button className="bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border rounded shadow flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            {t('admin.user_report', 'User Report')}
          </button>
          <button className="bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border rounded shadow flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            {t('admin.service_report', 'Service Report')}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
